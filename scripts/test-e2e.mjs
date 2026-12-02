import { neon } from "@neondatabase/serverless";
import fs from "node:fs";
import path from "node:path";

function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    console.error(".env.local not found");
    return;
  }
  const lines = fs.readFileSync(envPath, "utf-8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    if (key && rest.length) {
      process.env[key.trim()] = rest.join("=").trim();
    }
  }
}

async function testE2E() {
  loadEnv();
  const sql = neon(process.env.DATABASE_URL);

  console.log("=== RUNNING 4RTH AXIS INQUIRY E2E VERIFICATION ===");

  const tables = await sql`
    SELECT table_name FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name IN ('contact_submissions', 'email_logs')
    ORDER BY table_name;
  `;
  console.log("Active tables:", tables.map((t) => t.table_name));

  const [createdEnquiry] = await sql`
    INSERT INTO contact_submissions (name, email, phone, company, service_project_type, budget, message, status)
    VALUES ('Test Client', 'client.test@example.com', '+1 555 0100', 'Apex Operations', 'Business Management System · Retail · Email', '', 'Looking to unify multi-branch inventory and billing operations.', 'new')
    RETURNING id, name, email, service_project_type, status;
  `;
  console.log("Enquiry created:", createdEnquiry);

  const [logEntry] = await sql`
    INSERT INTO email_logs (related_type, related_id, recipient_email, sender_email, subject, body, status)
    VALUES ('enquiry', ${String(createdEnquiry.id)}, 'client.test@example.com', '4RTH AXIS <noreply@example.com>', 'Project Inquiry Received — 4RTH AXIS', 'Confirmation message', 'sent')
    RETURNING id, recipient_email, status, sent_at;
  `;
  console.log("Email Log recorded:", logEntry);

  await sql`DELETE FROM email_logs WHERE id = ${logEntry.id}`;
  await sql`DELETE FROM contact_submissions WHERE id = ${createdEnquiry.id}`;
  console.log("Clean up completed successfully.");
}

testE2E().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
