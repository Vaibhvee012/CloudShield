
import { Response } from "express";
import prisma from "../lib/prisma";
import {
  AuthRequest,
  requireUserId,
} from "../middleware/auth.middleware";
import { sendEmail } from "../services/emailService";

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
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Temporary recipient for Resend testing.
    // Resend's testing sender only allows delivery to your own email.
    const testRecipient = "vaibhveeprakash25@gmail.com";

    const sent = await sendEmail({
      to: testRecipient,
      subject: "CloudShield - Test Email Notification",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>CloudShield Email Notifications</h2>

          <p>Hello,</p>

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
        message: "Unable to send test email. Check email configuration.",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Test email sent successfully to ${testRecipient}`,
    });
  } catch (error) {
    console.error("Test notification failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send test notification",
    });
  }
};
