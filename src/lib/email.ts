import { Resend } from "resend";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface SendNotificationParams {
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendConciergeNotification({
  subject,
  html,
  replyTo,
}: SendNotificationParams): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.RESERVATION_NOTIFICATION_EMAIL;
  const fromAddress = process.env.RESEND_FROM_EMAIL ?? "reservations@atlassuperclub.com";

  if (!apiKey || !notifyTo) {
    console.info(
      "Email delivery skipped: set RESEND_API_KEY and RESERVATION_NOTIFICATION_EMAIL to enable it.",
    );
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `Atlas Super Club <${fromAddress}>`,
      to: notifyTo,
      replyTo,
      subject,
      html,
    });

    if (error) {
      console.error("Resend delivery failed:", error);
    }
  } catch (error) {
    console.error("Resend request threw an exception:", error);
  }
}
