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

    let notificationId: string;
    let deliveryRecipient = recipientEmail;
    let deliverySubject = subject;
    let deliveryMessage = message;

    try {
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

      notificationId = notification.id;
    } catch (error) {
      const isDuplicate =
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2002";

      if (!isDuplicate) {
        throw error;
      }

      const existingNotification =
        await prisma.notificationLog.findUnique({
          where: { eventKey },
        });

      if (
        !existingNotification ||
        existingNotification.status !== "FAILED"
      ) {
        return;
      }

      const retryClaim = await prisma.notificationLog.updateMany({
        where: {
          id: existingNotification.id,
          status: "FAILED",
        },
        data: {
          status: "PENDING",
          errorMessage: null,
        },
      });

      if (retryClaim.count === 0) {
        return;
      }

      notificationId = existingNotification.id;
      deliveryRecipient = existingNotification.recipientEmail;
      deliverySubject = existingNotification.subject;
      deliveryMessage = existingNotification.message;
    }

    const sent = await sendEmail({
      to: deliveryRecipient,
      subject: deliverySubject,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>CloudShield Security Alert</h2>

          <p>${escapeHtml(deliveryMessage)}</p>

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
    // Notification failures must never interrupt AWS scanning.
    console.error("Finding notification failed:", error);
  }
};