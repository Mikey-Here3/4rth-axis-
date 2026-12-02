import { NextResponse } from "next/server";
import { createEnquiry, databaseConfigured } from "@/lib/db";
import { contactSchema } from "@/lib/validation";
import { sendEnquiryAcknowledgement, sendEnquiryAdminAlert } from "@/lib/email";

export async function POST(request: Request) {
  try {
    if (!databaseConfigured()) {
      return NextResponse.json(
        {
          error: "Inquiry database storage is not configured in this environment.",
          code: "SERVICE_UNAVAILABLE",
        },
        { status: 503 },
      );
    }

    const payload = await request.json();

    // Honeypot spam check
    if (payload.website) {
      console.warn("[SPAM BLOCKED] Honeypot field was filled in contact submission.");
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const firstIssue =
        parsed.error.issues[0]?.message || "Please check the highlighted details and try again.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const value = parsed.data;
    const summaryParts = [
      value.requiredSolution || null,
      value.businessType ? `Business: ${value.businessType}` : null,
      value.preferredContact ? `Preferred Contact: ${value.preferredContact}` : null,
      !value.requiredSolution && value.interests.length > 0 ? value.interests.join(", ") : null,
      value.timeline ? `Timeline: ${value.timeline}` : null,
    ].filter(Boolean);

    const serviceLabel = summaryParts.length > 0 ? summaryParts.join(" · ") : "Project Inquiry";

    const enquiry = await createEnquiry({
      name: value.name,
      email: value.email,
      phone: value.phone || null,
      company: value.company || null,
      service: serviceLabel,
      budget: value.budget || null,
      message: value.message,
    });

    // Non-blocking transactional notifications
    Promise.allSettled([
      sendEnquiryAcknowledgement({
        id: enquiry.id,
        name: enquiry.name,
        email: enquiry.email,
        service: enquiry.serviceProjectType,
      }),
      sendEnquiryAdminAlert({
        id: enquiry.id,
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        company: enquiry.company,
        service: enquiry.serviceProjectType,
        budget: enquiry.budget,
        message: enquiry.message,
      }),
    ]).catch((err) => {
      console.error("[EMAIL NOTIFICATION ERROR]", err);
    });

    return NextResponse.json({ ok: true, id: enquiry.id }, { status: 201 });
  } catch (err) {
    console.error("[CONTACT API ERROR]", err);
    return NextResponse.json(
      { error: "Unable to process your project inquiry right now. Please try again shortly." },
      { status: 500 },
    );
  }
}
