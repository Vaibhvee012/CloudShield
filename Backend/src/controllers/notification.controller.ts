
import { Response } from "express";
import prisma from "../lib/prisma";
import {
  AuthRequest,
  requireUserId,
} from "../middleware/auth.middleware";
import { sendEmail } from "../services/emailService";

export const getNotificationPreferences = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = requireUserId(req, res);
    if (!userId) return;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        notificationEmail: true,
        emailNotificationsEnabled: true,
        criticalFindingAlerts: true,
        highFindingAlerts: true,
        scoreRiskAlerts: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      preferences: {
        ...user,
        notificationEmail: user.notificationEmail || user.email,
      },
    });
  } catch (error) {
    console.error("Get notification preferences failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch notification preferences",
    });
  }
};

export const updateNotificationPreferences = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = requireUserId(req, res);
    if (!userId) return;

    const {
      notificationEmail,
      emailNotificationsEnabled,
      criticalFindingAlerts,
      highFindingAlerts,
      scoreRiskAlerts,
    } = req.body ?? {};

    const updateData: {
      notificationEmail?: string | null;
      emailNotificationsEnabled?: boolean;
      criticalFindingAlerts?: boolean;
      highFindingAlerts?: boolean;
      scoreRiskAlerts?: boolean;
    } = {};

    if (notificationEmail !== undefined) {
      if (
        typeof notificationEmail !== "string" ||
        notificationEmail.trim().length === 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid notification email",
        });
      }

      const normalizedEmail = notificationEmail.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(normalizedEmail)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid notification email",
        });
      }

      updateData.notificationEmail = normalizedEmail;
    }

    const booleanFields = {
      emailNotificationsEnabled,
      criticalFindingAlerts,
      highFindingAlerts,
      scoreRiskAlerts,
    };

    for (const [field, value] of Object.entries(booleanFields)) {
      if (value !== undefined && typeof value !== "boolean") {
        return res.status(400).json({
          success: false,
          message: `${field} must be a boolean`,
        });
      }
    }

    if (emailNotificationsEnabled !== undefined) {
      updateData.emailNotificationsEnabled = emailNotificationsEnabled;
    }

    if (criticalFindingAlerts !== undefined) {
      updateData.criticalFindingAlerts = criticalFindingAlerts;
    }

    if (highFindingAlerts !== undefined) {
      updateData.highFindingAlerts = highFindingAlerts;
    }

    if (scoreRiskAlerts !== undefined) {
      updateData.scoreRiskAlerts = scoreRiskAlerts;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No notification preferences provided",
      });
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        email: true,
        notificationEmail: true,
        emailNotificationsEnabled: true,
        criticalFindingAlerts: true,
        highFindingAlerts: true,
        scoreRiskAlerts: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Notification preferences updated successfully",
      preferences: {
        ...user,
        notificationEmail: user.notificationEmail || user.email,
      },
    });
  } catch (error) {
    console.error("Update notification preferences failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update notification preferences",
    });
  }
};

export const getNotificationHistory = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = requireUserId(req, res);
    if (!userId) return;

    const notifications = await prisma.notificationLog.findMany({
      where: { userId },
      select: {
        id: true,
        type: true,
        subject: true,
        message: true,
        recipientEmail: true,
        status: true,
        errorMessage: true,
        sentAt: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 30,
    });

    return res.status(200).json({
      success: true,
      notifications,
    });
  } catch (error) {
    console.error("Get notification history failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch notification history",
    });
  }
};

export const sendTestNotification = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = requireUserId(req, res);
    if (!userId) return;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        email: true,
        notificationEmail: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Prefer the saved notification email.
    // Fall back to the registered account email.
    const recipientEmail =
      user.notificationEmail?.trim() || user.email;

    const sent = await sendEmail({
      to: recipientEmail,
      subject: "CloudShield - Test Email Notification",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>CloudShield Email Notifications</h2>

          <p>Hello ${user.name || "there"},</p>

          <p>
            This is a test email from CloudShield.
            Your email notification integration is working!
          </p>

          <p>
            Log in to your CloudShield dashboard to monitor
            your AWS security posture.
          </p>

          <p>
            Regards,<br />
            CloudShield Security Team
          </p>
        </div>
      `,
    });

    if (!sent) {
      return res.status(502).json({
        success: false,
        message:
          "Unable to send test email. Check your Resend configuration and verified sending domain.",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Test email sent successfully to ${recipientEmail}`,
    });
  } catch (error) {
    console.error("Test notification failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send test notification",
    });
  }
};
