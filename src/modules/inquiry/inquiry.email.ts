import "server-only";
import { env } from "@/lib/env";
import { logger } from "@/lib/logger";
import type { ParsedInquiryInput } from "./inquiry.schema";

type SavedInquiry = Pick<
  ParsedInquiryInput,
  "locale" | "propertyType" | "location" | "ownerName" | "email" | "phone" | "message"
> & {
  id: string;
  monthlyRent: string | null;
};

function messages(inquiry: SavedInquiry) {
  const dutch = inquiry.locale === "nl";
  const property = inquiry.propertyType.replaceAll("_", " ").toLowerCase();
  const rent = inquiry.monthlyRent ? `\nMonthly rent: €${inquiry.monthlyRent}` : "";
  const phone = inquiry.phone ? `\nPhone: ${inquiry.phone}` : "";
  const note = inquiry.message ? `\nMessage: ${inquiry.message}` : "";
  return {
    ownerSubject: dutch ? "We hebben je aanvraag ontvangen" : "We received your property enquiry",
    ownerText: dutch
      ? `Beste ${inquiry.ownerName},\n\nBedankt voor je bericht over je verhuurde woning. We hebben je gegevens ontvangen en nemen contact met je op na onze eerste beoordeling.\n\nMet vriendelijke groet,\nHuurbaken`
      : `Hello ${inquiry.ownerName},\n\nThank you for telling us about your rented property. We have received your details and will contact you after our initial review.\n\nKind regards,\nHuurbaken`,
    adminSubject: `New Huurbaken property enquiry · ${inquiry.ownerName}`,
    adminText: `Inquiry ${inquiry.id}\nLocale: ${inquiry.locale}\nProperty: ${property}\nLocation: ${inquiry.location}${rent}\nOwner: ${inquiry.ownerName}\nEmail: ${inquiry.email}${phone}${note}`,
  };
}

async function sendMail(to: string, subject: string, text: string, replyTo?: string) {
  const apiKey = env.mailerSendToken;
  const from = env.MAILERSEND_FROM_EMAIL;
  if (!apiKey || !from) return false;
  const response = await fetch("https://api.mailersend.com/v1/email", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: { email: from, name: "Huurbaken" },
      to: [{ email: to }],
      ...(replyTo ? { reply_to: { email: replyTo } } : {}),
      subject,
      text,
    }),
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`MailerSend returned ${response.status}`);
  return true;
}

export async function sendInquiryNotifications(inquiry: SavedInquiry) {
  const notificationEmail = env.LEAD_NOTIFICATION_EMAIL;
  if (!env.mailerSendToken || !env.MAILERSEND_FROM_EMAIL || !notificationEmail) return;
  const content = messages(inquiry);
  const results = await Promise.allSettled([
    sendMail(inquiry.email, content.ownerSubject, content.ownerText),
    sendMail(notificationEmail, content.adminSubject, content.adminText, inquiry.email),
  ]);
  for (const result of results) {
    if (result.status === "rejected")
      logger.warn("MailerSend inquiry notification failed", {
        inquiryId: inquiry.id,
        error: result.reason,
      });
  }
}
