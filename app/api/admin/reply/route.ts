import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { replyEmailSchema } from "@/lib/validation";
import { sendEmail } from "@/lib/email";
import { updateEnquiryStatus } from "@/lib/db";

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const parsed = replyEmailSchema.safeParse(payload);
    if (!parsed.success) {
      const issue = parsed.error.issues[0]?.message || "Invalid reply information";
      return NextResponse.json({ error: issue }, { status: 400 });
    }

    const { recipientEmail, recipientName, subject, message, relatedType, relatedId } =
      parsed.data;

    const formattedHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #17212B; background: #ffffff;">
        <div style="padding-bottom: 18px; border-bottom: 2px solid #1F6B45;">
          <h2 style="margin: 0; color: #17212B; font-size: 22px; letter-spacing: 0.04em;">4RTH <span style="color: #1F6B45;">AXIS</span></h2>
        </div>
        <div style="padding: 24px 0;">
          <h3 style="font-size: 18px; margin-top: 0; color: #17212B;">Hello ${esc(recipientName)},</h3>
          <div style="font-size: 15px; line-height: 1.6; color: #475569; white-space: pre-wrap;">
${esc(message)}
          </div>
          <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #E2E8F0;">
            <p style="margin: 0; font-size: 14px; font-weight: bold; color: #17212B;">4RTH AXIS Team</p>
            <p style="margin: 4px 0 0; font-size: 13px; color: #64748B;">
              Software Development · Application Engineering · Business Solutions
            </p>
          </div>
        </div>
      </div>
    `;

    const result = await sendEmail({
      to: recipientEmail,
      subject,
      html: formattedHtml,
      text: message,
      relatedType,
      relatedId,
    });

    if (!result.ok) {
      return NextResponse.json(
        {
          error:
            result.error ||
            "Failed to send email. Check SMTP or Resend credentials in your environment configuration.",
        },
        { status: 502 },
      );
    }

    await updateEnquiryStatus(relatedId, "replied");

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[REPLY API ERROR]", err);
    return NextResponse.json({ error: "Failed to dispatch reply." }, { status: 500 });
  }
}
