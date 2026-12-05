
import prisma from "../lib/prisma";
import { sendEmail } from "./emailService";
import { ownedFindings, ownedResources } from "../lib/ownership";

type RiskCategory = "CRITICAL" | "HIGH" | "MODERATE" | "LOW";

const validCategories: RiskCategory[] = [
  "CRITICAL",
  "HIGH",
  "MODERATE",
  "LOW",
];

const getRiskCategory = (score: number): RiskCategory => {
  if (score <= 39) return "CRITICAL";
  if (score <= 59) return "HIGH";
  if (score <= 79) return "MODERATE";
  return "LOW";
};

const getRiskRank = (category: RiskCategory): number => {
  const ranks: Record<RiskCategory, number> = {
    CRITICAL: 4,
    HIGH: 3,
    MODERATE: 2,
    LOW: 1,
  };

  return ranks[category];
};

const escapeHtml = (value: string): string => {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
};

// Retry previously failed score-risk notifications.
const retryFailedScoreNotifications = async (
  userId: string
): Promise<void> => {
  const failedNotifications = await prisma.notificationLog.findMany({
    where: {
      userId,
      type: "SCORE_RISK",
      status: "FAILED",
    },
    orderBy: {
      createdAt: "asc",
    },
    take: 5,
  });

  for (const notification of failedNotifications) {
    // Atomically claim the notification to prevent concurrent retries.
    const retryClaim = await prisma.notificationLog.updateMany({
      where: {
        id: notification.id,
        status: "FAILED",
      },
      data: {
        status: "PENDING",
        errorMessage: null,
      },
    });

    if (retryClaim.count === 0) continue;

    try {
      const sent = await sendEmail({
        to: notification.recipientEmail,
        subject: notification.subject,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>CloudShield Security Risk Alert</h2>
            <p>${escapeHtml(notification.message)}</p>
            <p>
              Please log in to CloudShield to review your security
              findings and recommended remediation actions.
            </p>
            <p>CloudShield Security Team</p>
          </div>
        `,
      });

      await prisma.notificationLog.update({
        where: { id: notification.id },
        data: sent
          ? {
              status: "SENT",
              sentAt: new Date(),
              errorMessage: null,
            }
          : {
              status: "FAILED",
              errorMessage:
                "Email delivery failed. Check Resend configuration.",
            },
      });
    } catch (error) {
      console.error("Score notification retry failed:", error);

      await prisma.notificationLog.update({
        where: { id: notification.id },
        data: {
          status: "FAILED",
          errorMessage: "Unexpected error during email retry.",
        },
      });
    }
  }
};

export const checkScoreRiskNotification = async (
  userId: string
): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        notificationEmail: true,
        emailNotificationsEnabled: true,
        scoreRiskAlerts: true,
        lastRiskCategory: true,
        updatedAt: true,
      },
    });

    if (!user) return;

    // Retry previous failures when email alerts are enabled.
    if (user.emailNotificationsEnabled && user.scoreRiskAlerts) {
      await retryFailedScoreNotifications(userId);
    }

    const [connectionCount, findings, resources] = await Promise.all([
      prisma.aWSConnection.count({
        where: { userId },
      }),

      prisma.finding.findMany({
        where: {
          ...ownedFindings(userId),
          status: "OPEN",
        },
        select: {
          severity: true,
        },
      }),

      prisma.resource.findMany({
        where: ownedResources(userId),
        select: {
          id: true,
        },
      }),
    ]);

    // Do not calculate a score without connected AWS data.
    if (connectionCount === 0 || resources.length === 0) {
      return;
    }

    const critical = findings.filter(
      (f) => f.severity.toUpperCase() === "CRITICAL"
    ).length;

    const high = findings.filter(
      (f) => f.severity.toUpperCase() === "HIGH"
    ).length;

    const medium = findings.filter(
      (f) => f.severity.toUpperCase() === "MEDIUM"
    ).length;

    const low = findings.filter(
      (f) => f.severity.toUpperCase() === "LOW"
    ).length;

    const riskPoints =
      critical * 20 +
      high * 10 +
      medium * 5 +
      low * 2;

    const score = Math.max(0, Math.min(100, 100 - riskPoints));

    const currentCategory = getRiskCategory(score);

    const previousCategory = validCategories.includes(
      user.lastRiskCategory as RiskCategory
    )
      ? (user.lastRiskCategory as RiskCategory)
      : null;

    // First scan establishes the baseline without sending an alert.
    if (!previousCategory) {
      await prisma.user.updateMany({
        where: {
          id: userId,
          lastRiskCategory: user.lastRiskCategory,
          updatedAt: user.updatedAt,
        },
        data: {
          lastRiskCategory: currentCategory,
        },
      });

      return;
    }

    // Update the baseline for improvements and unchanged categories.
    if (
      getRiskRank(currentCategory) <=
      getRiskRank(previousCategory)
    ) {
      await prisma.user.updateMany({
        where: {
          id: userId,
          lastRiskCategory: previousCategory,
          updatedAt: user.updatedAt,
        },
        data: {
          lastRiskCategory: currentCategory,
        },
      });

      return;
    }

    // If notifications are disabled, update the baseline without emailing.
    if (
      !user.emailNotificationsEnabled ||
      !user.scoreRiskAlerts
    ) {
      await prisma.user.updateMany({
        where: {
          id: userId,
          lastRiskCategory: previousCategory,
          updatedAt: user.updatedAt,
        },
        data: {
          lastRiskCategory: currentCategory,
        },
      });

      return;
    }

    const recipientEmail = user.notificationEmail || user.email;

    // The same user state produces the same event key.
    // A later transition gets a different updatedAt value.
    const eventKey =
      `score-risk:${userId}:${previousCategory}:${currentCategory}:${user.updatedAt.toISOString()}`;

    const subject =
      `[CloudShield] Security Risk Increased: ${currentCategory}`;

    const message =
      `Your security score is ${score}/100. Risk category changed from ${previousCategory} to ${currentCategory}.`;

    let notificationId: string;

    try {
      const notification = await prisma.notificationLog.create({
        data: {
          userId,
          eventKey,
          type: "SCORE_RISK",
          subject,
          message,
          recipientEmail,
          status: "PENDING",
        },
      });

      notificationId = notification.id;
    } catch (error) {
      const isDuplicate =
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2002";

      if (!isDuplicate) throw error;

      // Another scan already created this transition's notification.
      // Do not send another email.
      await prisma.user.updateMany({
        where: {
          id: userId,
          lastRiskCategory: previousCategory,
          updatedAt: user.updatedAt,
        },
        data: {
          lastRiskCategory: currentCategory,
        },
      });

      return;
    }

    // Atomically advance the baseline so concurrent scans cannot
    // independently process the same transition.
    const baselineUpdate = await prisma.user.updateMany({
      where: {
        id: userId,
        lastRiskCategory: previousCategory,
        updatedAt: user.updatedAt,
      },
      data: {
        lastRiskCategory: currentCategory,
      },
    });

    if (baselineUpdate.count === 0) {
      // Another scan changed the user's risk category first.
      // Do not retry or send a duplicate or stale alert.
      await prisma.notificationLog.update({
        where: { id: notificationId },
        data: {
          status: "CANCELLED",
          errorMessage: "Risk category changed during notification processing.",
        },
      });

      return;
    }

    const sent = await sendEmail({
      to: recipientEmail,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>CloudShield Security Risk Alert</h2>

          <p>Your AWS security posture has worsened.</p>

          <h3>Security Score: ${score}/100</h3>

          <p>Previous risk category: ${previousCategory}</p>
          <p>Current risk category: ${currentCategory}</p>

          <p>
            Please log in to CloudShield to review your security
            findings and recommended remediation actions.
          </p>

          <p>CloudShield Security Team</p>
        </div>
      `,
    });

    await prisma.notificationLog.update({
      where: { id: notificationId },
      data: sent
        ? {
            status: "SENT",
            sentAt: new Date(),
            errorMessage: null,
          }
        : {
            status: "FAILED",
            errorMessage:
              "Email delivery failed. Check Resend configuration.",
          },
    });
  } catch (error) {
    console.error("Score risk notification failed:", error);
  }
};
