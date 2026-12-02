"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Check, Copy, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { submitForm } from "@/lib/forms";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ChoiceChip, Field } from "./field";
import { SuccessState } from "./success-state";

const businessTypes = [
  "Local Shop / Retail Store",
  "Small & Medium Business",
  "School / College / Institute",
  "Healthcare / Clinic",
  "Service-Based Business",
  "Logistics & Operations",
  "Startup / Growing Company",
  "Established Organization",
  "Other",
];

const solutionOptions = [
  "Web Application Development",
  "Mobile Application Development",
  "Business Management System",
  "Custom Software Development",
  "UI/UX & Product Engineering",
  "School / Institute System",
  "Inventory / POS System",
  "ERP / CRM / HR System",
  "Booking / Client Portal",
  "Not Sure Yet — Need Guidance",
];

const contactMethods = ["Email", "Phone Call", "WhatsApp", "Video Meeting"] as const;

const schema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name"),
    email: z.string().trim().email("Please enter a valid email address"),
    company: z.string().trim().optional(),
    businessType: z.string().min(1, "Please select your business type"),
    requiredSolution: z.string().min(1, "Please select the solution you need"),
    preferredContact: z.enum(contactMethods),
    phone: z.string().trim().optional(),
    message: z
      .string()
      .trim()
      .min(20, "Please describe your project requirements (at least 20 characters)"),
    website: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (
      (val.preferredContact === "Phone Call" || val.preferredContact === "WhatsApp") &&
      (!val.phone || val.phone.length < 7)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: "Please provide a valid phone or WhatsApp number for your chosen contact method",
      });
    }
  });

type Values = z.infer<typeof schema>;

/** Accessible 4RTH AXIS Project Inquiry Form with explicit integration-state handling. */
export function ContactForm() {
  const [done, setDone] = useState(false);
  const [unconfiguredError, setUnconfiguredError] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      businessType: "",
      requiredSolution: "",
      preferredContact: "Email",
      phone: "",
      message: "",
      website: "",
    },
  });

  const { errors } = form.formState;
  const v = form.watch();

  const copySummary = async () => {
    const summary = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.company ? `Company: ${v.company}` : null,
      `Business Type: ${v.businessType}`,
      `Required Solution: ${v.requiredSolution}`,
      `Preferred Contact: ${v.preferredContact}${v.phone ? ` (${v.phone})` : ""}`,
      `Project Description:\n${v.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      toast.success("Inquiry details copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Unable to copy automatically — please copy your text manually.");
    }
  };

  const onSubmit = async (values: Values) => {
    setSubmissionError(null);
    setUnconfiguredError(null);

    try {
      const result = await submitForm("contact", {
        name: values.name,
        email: values.email,
        company: values.company,
        phone: values.phone,
        businessType: values.businessType,
        requiredSolution: values.requiredSolution,
        preferredContact: values.preferredContact,
        interests: [values.requiredSolution, values.businessType],
        message: values.message,
        website: values.website,
      });

      if (result.ok) {
        setDone(true);
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to submit your project inquiry right now.";
      const status = (err as Error & { status?: number; code?: string })?.status;
      const code = (err as Error & { code?: string })?.code;

      if (status === 503 || code === "SERVICE_UNAVAILABLE") {
        setUnconfiguredError(msg);
      } else {
        setSubmissionError(msg);
        toast.error(msg);
      }
    }
  };

  if (done) {
    return (
      <SuccessState
        title={`Inquiry received, ${v.name.split(" ")[0] || "thank you"}.`}
        text="Your project inquiry has been recorded. Our engineering team will review your requirements and reach out via your preferred contact method."
      >
        <Button
          variant="outline"
          onClick={() => {
            form.reset();
            setDone(false);
          }}
        >
          Submit another inquiry
        </Button>
      </SuccessState>
    );
  }

  const selectClass =
    "border-line text-graphite-950 h-12 w-full rounded-xl border bg-white px-4 text-[0.9375rem] outline-none focus-visible:border-forest-700 focus-visible:shadow-[0_0_0_4px_rgb(31_107_69/0.14)] aria-[invalid=true]:border-red-500";

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid gap-5">
      {/* Honeypot anti-bot field */}
      <div className="hidden" aria-hidden="true">
        <input type="text" tabIndex={-1} autoComplete="off" {...form.register("website")} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Name" error={errors.name?.message}>
          <Input
            id="c-name"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
            {...form.register("name")}
          />
        </Field>

        <Field id="c-email" label="Email" error={errors.email?.message}>
          <Input
            id="c-email"
            type="email"
            autoComplete="email"
            placeholder="you@organization.com"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="c-company" label="Company name" optional>
          <Input
            id="c-company"
            autoComplete="organization"
            placeholder="Company or institution name"
            {...form.register("company")}
          />
        </Field>

        <Field id="c-business-type" label="Business type" error={errors.businessType?.message}>
          <select
            id="c-business-type"
            aria-invalid={!!errors.businessType}
            className={selectClass}
            {...form.register("businessType")}
          >
            <option value="">Select business type</option>
            {businessTypes.map((bt) => (
              <option key={bt} value={bt}>
                {bt}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id="c-required-solution"
        label="Required solution"
        error={errors.requiredSolution?.message}
      >
        <select
          id="c-required-solution"
          aria-invalid={!!errors.requiredSolution}
          className={selectClass}
          {...form.register("requiredSolution")}
        >
          <option value="">Select the type of software or system needed</option>
          {solutionOptions.map((sol) => (
            <option key={sol} value={sol}>
              {sol}
            </option>
          ))}
        </select>
      </Field>

      <fieldset>
        <legend className="text-ink text-sm font-medium">Preferred contact method</legend>
        <div role="radiogroup" className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {contactMethods.map((method) => (
            <ChoiceChip
              key={method}
              selected={v.preferredContact === method}
              onClick={() => form.setValue("preferredContact", method, { shouldValidate: true })}
            >
              {method}
            </ChoiceChip>
          ))}
        </div>
      </fieldset>

      <Field
        id="c-phone"
        label="Phone / WhatsApp number"
        optional={v.preferredContact !== "Phone Call" && v.preferredContact !== "WhatsApp"}
        error={errors.phone?.message}
      >
        <Input
          id="c-phone"
          type="tel"
          autoComplete="tel"
          placeholder="Include country code if requesting phone or WhatsApp contact"
          aria-invalid={!!errors.phone}
          {...form.register("phone")}
        />
      </Field>

      <Field
        id="c-message"
        label="Project description"
        hint="Describe your current workflow, challenges to solve, and key users or roles."
        error={errors.message?.message}
      >
        <Textarea
          id="c-message"
          rows={5}
          placeholder="What manual processes are you trying to simplify, or what application do you want to build?"
          aria-invalid={!!errors.message}
          {...form.register("message")}
        />
      </Field>

      {unconfiguredError && (
        <div
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden />
            <div className="flex-1">
              <p className="font-semibold">Submission service not active in this environment</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900">
                {unconfiguredError} To avoid pretending an inquiry was delivered when no database or
                form endpoint is connected, we have kept your entry intact below so you can copy it
                or configure <code>DATABASE_URL</code> / <code>NEXT_PUBLIC_FORMS_ENDPOINT</code>.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={copySummary}
                className="mt-3 bg-white"
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? "Copied Inquiry Details" : "Copy Inquiry Details"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {submissionError && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {submissionError}
        </p>
      )}

      <div className="border-line flex flex-col-reverse items-start justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center">
        <span className="text-muted-ink text-xs">
          Protected against automated spam. Mutual NDA available on request.
        </span>
        <Button type="submit" variant="accent" size="lg" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting && <Loader2 className="size-4 animate-spin" />}
          Submit Project Inquiry
        </Button>
      </div>
    </form>
  );
}
