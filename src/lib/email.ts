import type { Enquiry, Subscriber } from "./types";

interface EmailSendResult {
  sent: boolean;
  reason?: string;
}

async function sendViaResend(payload: {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY is not configured" };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Anurag Verma Author Desk <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      console.warn("Resend delivery returned non-OK:", res.status, errText);
      return { sent: false, reason: `HTTP ${res.status}` };
    }
    return { sent: true };
  } catch (err) {
    console.warn("Resend network error:", err);
    return { sent: false, reason: "network_error" };
  }
}

export async function sendEnquiryNotificationEmail(
  enquiry: Enquiry,
  fallbackAuthorEmail: string
): Promise<EmailSendResult> {
  const recipient =
    process.env.CONTACT_NOTIFICATION_EMAIL?.trim() || fallbackAuthorEmail;
  if (!recipient || !recipient.includes("@")) {
    return { sent: false, reason: "No notification email configured" };
  }

  const escapeHtml = (str: string) =>
    str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");

  const safeName = escapeHtml(enquiry.name);
  const safeEmail = escapeHtml(enquiry.email);
  const safeSubject = escapeHtml(enquiry.subject);
  const safeMessage = escapeHtml(enquiry.message).replaceAll("\n", "<br />");

  return sendViaResend({
    to: [recipient],
    replyTo: enquiry.email,
    subject: `[Author Website · ${enquiry.enquiryType}] ${enquiry.subject}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #FBF7F0; color: #1F1B18; padding: 28px; border: 1px solid #DFD1BE; border-radius: 14px;">
        <p style="font-size: 11px; letter-spacing: 0.2em; color: #C2592B; text-transform: uppercase; margin: 0 0 8px;">New Reader / Media Enquiry</p>
        <h2 style="margin: 0 0 16px; color: #1F1B18;">${safeSubject}</h2>
        <p style="font-size: 14px; color: #4E463F; margin: 4px 0;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
        <p style="font-size: 14px; color: #4E463F; margin: 4px 0 18px;"><strong>Category:</strong> ${escapeHtml(enquiry.enquiryType)}</p>
        <div style="background: #FFFFFF; border: 1px solid #E5DACB; border-radius: 10px; padding: 16px; font-size: 15px; line-height: 1.7; color: #1F1B18;">
          ${safeMessage}
        </div>
      </div>
    `,
    text: `New Enquiry (${enquiry.enquiryType})\nFrom: ${enquiry.name} <${enquiry.email}>\nSubject: ${enquiry.subject}\n\n${enquiry.message}`,
  });
}

export async function sendSubscriberWelcomeEmail(
  subscriber: Subscriber,
  authorName: string
): Promise<EmailSendResult> {
  if (!subscriber.email) return { sent: false, reason: "Missing email" };
  const isHindi = subscriber.preferredLanguage === "hi";
  const subject = isHindi
    ? `${authorName} के पाठक मंडल में आपका स्वागत है`
    : `Welcome to ${authorName}'s Literary Dispatch`;

  const bodyText = isHindi
    ? `नमस्ते${subscriber.name ? ` ${subscriber.name}` : ""},\n\n${authorName} की आधिकारिक वेबसाइट के साहित्यिक पत्र से जुड़ने के लिए धन्यवाद। नई पुस्तकों, विमोचन सूचनाओं और द रीडिंग रूम की चुनिंदा रचनाओं की जानकारी आपको यहीं प्राप्त होगी।`
    : `Dear${subscriber.name ? ` ${subscriber.name}` : " Reader"},\n\nThank you for joining ${authorName}'s Literary Dispatch. You will receive updates on upcoming book releases, new short stories, reflections, and poetry in The Reading Room.`;

  return sendViaResend({
    to: [subscriber.email],
    subject,
    html: `<div style="font-family: Georgia, serif; max-width: 580px; margin: 0 auto; background: #FBF7F0; color: #1F1B18; padding: 28px; border: 1px solid #DFD1BE; border-radius: 14px;"><p style="font-size: 16px; line-height: 1.8; white-space: pre-line;">${bodyText}</p></div>`,
    text: bodyText,
  });
}
