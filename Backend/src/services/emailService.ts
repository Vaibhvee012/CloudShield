
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.EMAIL_FROM;

const resend = resendApiKey ? new Resend(resendApiKey) : null;

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async ({
  to,
  subject,
  html,
}: SendEmailOptions): Promise<boolean> => {
  if (!resend || !emailFrom) {
    console.warn(
      "Email notification skipped: Resend configuration is missing."
    );
    return false;
  }

  try {
    const { error } = await resend.emails.send({
      from: emailFrom,
      to,
      subject,
      html,
    });

    if (error) {
      console.error("Email delivery failed:", error.message);
      return false;
    }

    console.log(`Email successfully sent to ${to}`);
    return true;
  } catch (error) {
    console.error("Unexpected email error:", error);
    return false;
  }
};
