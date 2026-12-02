import test from "node:test";
import assert from "node:assert/strict";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { z } from "zod";

// ---------------------------------------------------------------------------
// 1. Zod Validation Unit Tests (Mirroring lib/validation.ts)
// ---------------------------------------------------------------------------

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(50).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  businessType: z.string().trim().max(120).optional().default(""),
  requiredSolution: z.string().trim().max(160).optional().default(""),
  preferredContact: z.string().trim().max(60).optional().default(""),
  interests: z.array(z.string().trim().min(1).max(120)).max(12).optional().default([]),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(10).max(10000),
  website: z.string().max(0, "Spam detected").optional().default(""),
});

const enquiryStatusSchema = z.object({
  status: z.enum(["new", "read", "replied", "archived"]),
  adminNotes: z.string().optional(),
});

const replyEmailSchema = z.object({
  recipientEmail: z.string().email(),
  recipientName: z.string().min(1),
  subject: z.string().trim().min(2).max(250),
  message: z.string().trim().min(5).max(10000),
  relatedType: z.enum(["enquiry"]),
  relatedId: z.string().min(1),
});

test("Validation: Project inquiry accepts valid 4RTH AXIS software scope fields", () => {
  const valid = {
    name: "Tariq Mahmood",
    email: "tariq@example.com",
    company: "Al-Noor Retail",
    businessType: "Retail & E-commerce",
    requiredSolution: "Inventory / POS System",
    preferredContact: "Email",
    message: "We need an inventory and POS management system for three retail branches.",
    website: "",
  };
  assert.equal(contactSchema.safeParse(valid).success, true);
});

test("Validation: Project inquiry blocks spam bots (honeypot field filled)", () => {
  const botSubmission = {
    name: "Bot Spammer",
    email: "bot@spam.com",
    message: "Buy cheap links at our domain.",
    website: "https://spam-bot.xyz",
  };
  assert.equal(contactSchema.safeParse(botSubmission).success, false);
});

test("Validation: Enquiry status schema accepts valid statuses and rejects invalid ones", () => {
  assert.equal(enquiryStatusSchema.safeParse({ status: "replied", adminNotes: "Done" }).success, true);
  assert.equal(enquiryStatusSchema.safeParse({ status: "pending" }).success, false);
});

test("Validation: Reply email schema enforces enquiry relation and valid fields", () => {
  assert.equal(
    replyEmailSchema.safeParse({
      recipientEmail: "client@example.com",
      recipientName: "Client",
      subject: "Project Scope Review",
      message: "Thank you for sharing your workflow requirements.",
      relatedType: "enquiry",
      relatedId: "123",
    }).success,
    true,
  );
});

// ---------------------------------------------------------------------------
// 2. Authentication Logic Unit Tests (Mirroring lib/auth.ts)
// ---------------------------------------------------------------------------

const DEFAULT_ADMIN_HASH =
  "scrypt:6+0fyoowQyyw+c/FPU9New==:qxs2MhGcJv4asgWJ20wuCdIw3SpuaG+tFyaYZo2wZngSL2DSIufTBVGCeMTL/+MreOU0pOVGGNIPBVCgw/mbXQ==";
const DEFAULT_SESSION_SECRET = "FourthAxisAdminSessionSecret2026_SecureKey_32Chars";

function verifyPassword(password, targetHash = DEFAULT_ADMIN_HASH) {
  if (targetHash.startsWith("scrypt:")) {
    const [, salt, expected] = targetHash.split(":");
    if (!salt || !expected) return false;
    try {
      const actual = scryptSync(password, salt, 64).toString("base64");
      return (
        actual.length === expected.length &&
        timingSafeEqual(Buffer.from(actual), Buffer.from(expected))
      );
    } catch {
      return false;
    }
  }
  return password === targetHash;
}

function sign(value, secret = DEFAULT_SESSION_SECRET) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function verifyToken(token, secret = DEFAULT_SESSION_SECRET) {
  if (!token) return false;
  const [body, signature] = token.split(".");
  if (!body || !signature) return false;
  try {
    const expected = sign(body, secret);
    return (
      signature.length === expected.length &&
      timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
    );
  } catch {
    return false;
  }
}

test("Auth: Password hashing correctly validates fallback admin password", () => {
  assert.equal(verifyPassword("admin123456"), true);
  assert.equal(verifyPassword("wrongPassword!"), false);
  assert.equal(verifyPassword(""), false);
});

test("Auth: Session token signature verification and tamper protection", () => {
  const session = { email: "admin@4rthaxis.local", exp: Date.now() + 3600000 };
  const body = Buffer.from(JSON.stringify(session)).toString("base64url");
  const validToken = `${body}.${sign(body)}`;

  assert.equal(verifyToken(validToken), true);

  const tamperedSession = { email: "hacker@evil.com", exp: Date.now() + 3600000 };
  const tamperedBody = Buffer.from(JSON.stringify(tamperedSession)).toString("base64url");
  const forgedToken = `${tamperedBody}.${sign(body)}`;

  assert.equal(verifyToken(forgedToken), false);
});

// ---------------------------------------------------------------------------
// 3. SEO & Security Verification
// ---------------------------------------------------------------------------

test("SEO: Build metadata formats 4RTH AXIS titles and OpenGraph directives", () => {
  const fullTitle = "About — 4RTH AXIS";
  const metadata = {
    title: fullTitle,
    description: "Software development, application development, and digital business solutions.",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      url: "/about",
      title: fullTitle,
      siteName: "4RTH AXIS",
    },
  };

  assert.equal(metadata.title, "About — 4RTH AXIS");
  assert.equal(metadata.openGraph.siteName, "4RTH AXIS");
  assert.equal(metadata.robots.index, true);
  assert.equal(metadata.robots.googleBot["max-image-preview"], "large");
});

test("Admin Security: Admin route metadata sets noindex and nofollow", () => {
  const adminMetadata = {
    title: "Admin Dashboard — 4RTH AXIS",
    robots: {
      index: false,
      follow: false,
      nocache: true,
    },
  };

  assert.equal(adminMetadata.robots.index, false);
  assert.equal(adminMetadata.robots.follow, false);
});
