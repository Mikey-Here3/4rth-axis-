/**
 * Form submission helper for 4RTH AXIS.
 * Submits project inquiries to /api/contact (Neon DB + email alerts).
 * Falls back to NEXT_PUBLIC_FORMS_ENDPOINT when configured; otherwise throws an
 * explicit Error so UI never fakes delivery.
 */
export class FormSubmissionError extends Error {
  status?: number;
  code?: string;
  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function submitForm(form: string, data: Record<string, unknown>) {
  const endpoint = process.env.NEXT_PUBLIC_FORMS_ENDPOINT?.trim();

  if (form === "contact") {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const payload = await res.json().catch(() => ({}));

    if (res.ok) {
      return { ok: true, id: payload.id as string | undefined } as const;
    }

    if (res.status === 503 && endpoint) {
      const extRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ form, ...data, submittedAt: new Date().toISOString() }),
      });
      if (!extRes.ok) {
        throw new FormSubmissionError(
          "External inquiry endpoint rejected the submission.",
          extRes.status,
        );
      }
      return { ok: true } as const;
    }

    throw new FormSubmissionError(
      payload.error || "Unable to submit your inquiry right now.",
      res.status,
      payload.code,
    );
  }

  if (!endpoint) {
    throw new FormSubmissionError(
      "No submission endpoint is configured for this form.",
      503,
      "SERVICE_UNAVAILABLE",
    );
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ form, ...data, submittedAt: new Date().toISOString() }),
  });

  if (!res.ok) {
    throw new FormSubmissionError("Submission failed.", res.status);
  }

  return { ok: true } as const;
}
