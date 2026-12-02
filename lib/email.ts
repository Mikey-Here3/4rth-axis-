import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { logEmail } from "./db";

export type SendEmailOptions = {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  relatedType?: "enquiry" | "system";
  relatedId?: string;
};

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function emailServiceConfigured(): boolean {
  if (process.env.RESEND_API_KEY) return true;
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    (process.env.SMTP_PASSWORD || process.env.SMTP_PASS)
  ) {
    return true;
  }
  return false;
}

export function getSenderEmail(): string {
  return process.env.EMAIL_FROM || "4RTH AXIS <noreply@4rthaxis.local>";
}

export function getAdminNotifyEmail(): string {
  return process.env.ADMIN_EMAIL || "";
}

function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "";
}

let transporter: Transporter | null = null;

function getSmtpTransporter() {
  if (transporter) return transporter;
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  return transporter;
}

/**
 * Sends an email via Resend API or SMTP (Nodemailer), logging delivery outcomes to email_logs.
 */
export async function sendEmail(options: SendEmailOptions): Promise<{ ok: boolean; error?: string }> {
  const from = getSenderEmail();
  const { to, subject, html, text, replyTo, relatedType = "system", relatedId } = options;
  const plainText = text || html.replace(/<[^>]+>/g, " ");

  if (!to) {
    return { ok: false, error: "Recipient email address not configured." };
  }

  if (!emailServiceConfigured()) {
    const errorMsg = "Email service not configured (neither RESEND_API_KEY nor SMTP credentials set).";
    console.warn(`[EMAIL SKIPPED] To: ${to} | Subject: ${subject} | ${errorMsg}`);

    try {
      await logEmail({
        relatedType,
        relatedId: relatedId || null,
        recipientEmail: to,
        senderEmail: from,
        subject,
        body: plainText,
        status: "failed",
        errorMessage: errorMsg,
      });
    } catch (dbErr) {
      console.error("Failed to log skipped email:", dbErr);
    }

    return { ok: false, error: errorMsg };
  }

  try {
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject,
          html,
          text: plainText,
          reply_to: replyTo,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const errMessage = errorData.message || `Resend API returned status ${res.status}`;
        throw new Error(errMessage);
      }
    } else {
      const mailer = getSmtpTransporter();
      if (!mailer) throw new Error("SMTP transporter could not be initialized");

      await mailer.sendMail({
        from,
        to,
        subject,
        html,
        text: plainText,
        replyTo: replyTo || from,
      });
    }

    try {
      await logEmail({
        relatedType,
        relatedId: relatedId || null,
        recipientEmail: to,
        senderEmail: from,
        subject,
        body: plainText,
        status: "sent",
      });
    } catch (dbErr) {
      console.error("Failed to write email success log to DB:", dbErr);
    }

    return { ok: true };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error(`[EMAIL ERROR] Sending to ${to} failed:`, errorMessage);

    try {
      await logEmail({
        relatedType,
        relatedId: relatedId || null,
        recipientEmail: to,
        senderEmail: from,
        subject,
        body: plainText,
        status: "failed",
        errorMessage,
      });
    } catch (dbErr) {
      console.error("Failed to write email failure log to DB:", dbErr);
    }

    return { ok: false, error: errorMessage };
  }
}

/* ---------------------------------------------------------------------------
 * 4RTH AXIS Project Inquiry Transactional Templates
 * --------------------------------------------------------------------------- */

export async function sendEnquiryAcknowledgement(enquiry: {
  id: string;
  name: string;
  email: string;
  service?: string | null;
}) {
  const subject = `Project Inquiry Received — 4RTH AXIS`;
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #17212B; background: #ffffff;">
      <div style="padding-bottom: 18px; border-bottom: 2px solid #1F6B45;">
        <h2 style="margin: 0; color: #17212B; font-size: 22px; letter-spacing: 0.04em;">4RTH <span style="color: #1F6B45;">AXIS</span></h2>
      </div>
      <div style="padding: 24px 0;">
        <h3 style="font-size: 19px; margin-top: 0; color: #17212B;">Hello ${esc(enquiry.name)},</h3>
        <p style="font-size: 15px; line-height: 1.6; color: #475569;">
          Thank you for contacting 4RTH AXIS. We have received your project inquiry${enquiry.service ? ` regarding <strong>${esc(enquiry.service)}</strong>` : ""}.
        </p>
        <p style="font-size: 15px; line-height: 1.6; color: #475569;">
          Our software engineering and solutions team will review your requirements and follow up via your preferred contact method.
        </p>
        <p style="font-size: 15px; line-height: 1.6; color: #475569;">
          Regards,<br/>
          <strong>4RTH AXIS Team</strong>
        </p>
      </div>
    </div>
  `;

  return sendEmail({
    to: enquiry.email,
    subject,
    html,
    relatedType: "enquiry",
    relatedId: enquiry.id,
  });
}

export async function sendEnquiryAdminAlert(enquiry: {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service?: string | null;
  budget?: string | null;
  message: string;
}) {
  const adminEmail = getAdminNotifyEmail();
  if (!adminEmail) return { ok: false, error: "ADMIN_EMAIL not set" };

  const siteUrl = getSiteUrl();
  const subject = `[4RTH AXIS Project Inquiry] ${enquiry.service || "Project Inquiry"} — ${enquiry.name}`;
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #17212B;">
      <h2 style="color: #17212B; border-bottom: 2px solid #1F6B45; padding-bottom: 8px;">New Project Inquiry</h2>
      <p style="font-size: 15px;"><strong>Name:</strong> ${esc(enquiry.name)} (&lt;${esc(enquiry.email)}&gt;)</p>
      ${enquiry.company ? `<p style="font-size: 15px;"><strong>Company:</strong> ${esc(enquiry.company)}</p>` : ""}
      ${enquiry.phone ? `<p style="font-size: 15px;"><strong>Phone / Handle:</strong> ${esc(enquiry.phone)}</p>` : ""}
      ${enquiry.service ? `<p style="font-size: 15px;"><strong>Scope / Solution:</strong> ${esc(enquiry.service)}</p>` : ""}
      ${enquiry.budget ? `<p style="font-size: 15px;"><strong>Notes:</strong> ${esc(enquiry.budget)}</p>` : ""}
      <div style="background: #F7F8F3; padding: 16px; border-radius: 8px; border: 1px solid #E2E8F0; margin: 20px 0;">
        <h4 style="margin-top: 0; color: #17212B;">Project Description:</h4>
        <p style="white-space: pre-wrap; font-size: 14px; color: #475569; margin-bottom: 0;">${esc(enquiry.message)}</p>
      </div>
      ${
        siteUrl
          ? `<p style="margin-top: 24px;"><a href="${esc(siteUrl)}/admin" style="background: #B7F34A; color: #111A20; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">Open Admin Portal</a></p>`
          : ""
      }
    </div>
  `;

  return sendEmail({
    to: adminEmail,
    subject,
    html,
    replyTo: enquiry.email,
    relatedType: "enquiry",
    relatedId: enquiry.id,
  });
}
