import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  phone: z.string().trim().max(50).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  businessType: z.string().trim().max(120).optional().default(""),
  requiredSolution: z.string().trim().max(160).optional().default(""),
  preferredContact: z.string().trim().max(60).optional().default(""),
  interests: z.array(z.string().trim().min(1).max(120)).max(12).optional().default([]),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(10, "Please provide at least 10 characters").max(10000),
  website: z.string().max(0, "Spam detected").optional().default(""), // Honeypot field
});

export const enquiryStatusSchema = z.object({
  status: z.enum(["new", "read", "replied", "archived"]),
  adminNotes: z.string().optional(),
});

export const replyEmailSchema = z.object({
  recipientEmail: z.string().email(),
  recipientName: z.string().min(1),
  subject: z.string().trim().min(2, "Subject is required").max(250),
  message: z.string().trim().min(5, "Message cannot be empty").max(10000),
  relatedType: z.enum(["enquiry"]),
  relatedId: z.string().min(1),
});
