import "server-only";
import { neon } from "@neondatabase/serverless";

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  serviceProjectType: string | null;
  budget: string | null;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type EmailLog = {
  id: string;
  relatedType: "enquiry" | "system";
  relatedId: string | null;
  recipientEmail: string;
  senderEmail: string;
  subject: string;
  body: string;
  status: "sent" | "failed";
  errorMessage: string | null;
  sentAt: string;
};

export const databaseConfigured = () => Boolean(process.env.DATABASE_URL);

function client() {
  if (!process.env.DATABASE_URL) throw new Error("Database unavailable: DATABASE_URL not set");
  return neon(process.env.DATABASE_URL);
}

// ---------------------------------------------------------------------------
// Enquiries (Project inquiry submissions)
// ---------------------------------------------------------------------------

function mapEnquiry(r: Record<string, unknown>): Enquiry {
  return {
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    phone: r.phone ? String(r.phone) : null,
    company: r.company ? String(r.company) : null,
    serviceProjectType: r.service_project_type ? String(r.service_project_type) : null,
    budget: r.budget ? String(r.budget) : null,
    message: String(r.message),
    status: r.status as Enquiry["status"],
    adminNotes: r.admin_notes ? String(r.admin_notes) : null,
    createdAt: new Date(String(r.created_at)).toISOString(),
    updatedAt: new Date(String(r.updated_at || r.created_at)).toISOString(),
  };
}

export async function getEnquiries(): Promise<Enquiry[]> {
  if (!databaseConfigured()) return [];
  const rows = await client().query(
    `SELECT id,name,email,phone,company,service_project_type,budget,message,status,admin_notes,created_at,updated_at FROM contact_submissions ORDER BY created_at DESC`,
  );
  return rows.map(mapEnquiry);
}

export async function createEnquiry(input: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service?: string | null;
  budget?: string | null;
  message: string;
}): Promise<Enquiry> {
  const rows = await client().query(
    `INSERT INTO contact_submissions (name,email,phone,company,service_project_type,budget,message) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id,name,email,phone,company,service_project_type,budget,message,status,admin_notes,created_at,updated_at`,
    [
      input.name,
      input.email,
      input.phone || null,
      input.company || null,
      input.service || null,
      input.budget || null,
      input.message,
    ],
  );
  return mapEnquiry(rows[0]);
}

export async function updateEnquiryStatus(
  id: string,
  status: Enquiry["status"],
  adminNotes?: string,
): Promise<void> {
  if (adminNotes !== undefined) {
    await client().query(
      "UPDATE contact_submissions SET status=$1, admin_notes=$2, updated_at=now() WHERE id=$3",
      [status, adminNotes, id],
    );
  } else {
    await client().query(
      "UPDATE contact_submissions SET status=$1, updated_at=now() WHERE id=$2",
      [status, id],
    );
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  await client().query("DELETE FROM contact_submissions WHERE id=$1", [id]);
}

// ---------------------------------------------------------------------------
// Email Logging
// ---------------------------------------------------------------------------

export async function logEmail(input: {
  relatedType: "enquiry" | "system";
  relatedId?: string | null;
  recipientEmail: string;
  senderEmail: string;
  subject: string;
  body: string;
  status: "sent" | "failed";
  errorMessage?: string | null;
}): Promise<void> {
  if (!databaseConfigured()) return;
  await client().query(
    `INSERT INTO email_logs (related_type, related_id, recipient_email, sender_email, subject, body, status, error_message)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [
      input.relatedType,
      input.relatedId || null,
      input.recipientEmail,
      input.senderEmail,
      input.subject,
      input.body,
      input.status,
      input.errorMessage || null,
    ],
  );
}

export async function getEmailLogs(limit = 50): Promise<EmailLog[]> {
  if (!databaseConfigured()) return [];
  const rows = await client().query(
    `SELECT id, related_type, related_id, recipient_email, sender_email, subject, body, status, error_message, sent_at FROM email_logs ORDER BY sent_at DESC LIMIT $1`,
    [limit],
  );
  return rows.map((r) => ({
    id: String(r.id),
    relatedType: r.related_type as EmailLog["relatedType"],
    relatedId: r.related_id ? String(r.related_id) : null,
    recipientEmail: String(r.recipient_email),
    senderEmail: String(r.sender_email),
    subject: String(r.subject),
    body: String(r.body),
    status: r.status as EmailLog["status"],
    errorMessage: r.error_message ? String(r.error_message) : null,
    sentAt: new Date(String(r.sent_at)).toISOString(),
  }));
}

// ---------------------------------------------------------------------------
// Dashboard Aggregator
// ---------------------------------------------------------------------------

export async function getDashboardData() {
  const enquiries = await getEnquiries();

  return {
    enquiries,
    stats: {
      totalEnquiries: enquiries.length,
      newEnquiries: enquiries.filter((e) => e.status === "new").length,
      repliedEnquiries: enquiries.filter((e) => e.status === "replied").length,
    },
  };
}
