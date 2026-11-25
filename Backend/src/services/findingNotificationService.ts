
import prisma from "../lib/prisma";
import { sendEmail } from "./emailService";

interface FindingNotificationOptions {
  userId: string;
  findingId: string;
  title: string;
  severity: string;
  eventType: "NEW" | "REOPENED";
  eventKey: string;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

export const sendFindingNotification = async ({
  userId,
  findingId,
  title,
  severity,
  eventType,
  eventKey,
}: FindingNotificationOptions): Promise<void> => {
  try {
    const normalizedSeverity = severity.toUpperCase();

    if (!["CRITICAL", "HIGH"].includes(normalizedSeverity)) {
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        notificationEmail: true,
        emailNotificationsEnabled: true,
        criticalFindingAlerts: true,
        highFindingAlerts: true,
      },
    });

    if (!user || !user.emailNotificationsEnabled) {
      return;
    }

    if (
      normalizedSeverity === "CRITICAL" &&
      !user.criticalFindingAlerts
    ) {
      return;
    }

    if (
      normalizedSeverity === "HIGH" &&
      !user.highFindingAlerts
    ) {
      return;
    }

    const recipientEmail = user.notificationEmail || user.email;

    const subject = `[CloudShield] ${normalizedSeverity} Security Finding ${
      eventType === "NEW" ? "Detected" : "Reopened"
    }`;

    const message =
      `${normalizedSeverity} security finding ${eventType.toLowerCase()}: ${title}`;

    // Create history record using the supplied unique event key.
    // A duplicate event key prevents another email from being sent.
    const notification = await prisma.notificationLog.create({
      data: {
        userId,
        eventKey,
        type: `${normalizedSeverity}_FINDING`,
        subject,
        message,
        recipientEmail,
        status: "PENDING",
      },
    });

    const sent = await sendEmail({
      to: recipientEmail,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>CloudShield Security Alert</h2>

          <p>
            A ${normalizedSeverity} security finding was
            ${eventType === "NEW" ? "detected" : "reopened"}.
          </p>

          <h3>${escapeHtml(title)}</h3>

          <p>Finding ID: ${escapeHtml(findingId)}</p>

          <p>
            Please log in to CloudShield to review this finding
            and take the recommended remediation action.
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
            errorMessage: "Email delivery failed. Check Resend configuration.",
          },
    });
  } catch (error) {
    // Notification failures must never interrupt AWS scanning.
    console.error("Finding notification failed:", error);
  }
};
