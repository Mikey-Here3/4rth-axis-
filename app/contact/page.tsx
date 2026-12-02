import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { GsapStagger } from "@/components/shared/gsap-reveal";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Start a custom software, web application, mobile app, or business management system inquiry with 4RTH AXIS.",
  path: "/contact",
});

const expectations = [
  "Share your business type, required solution, and operational challenges.",
  "Our engineering team reviews your workflow needs before suggesting an architecture.",
  "Receive clear next steps with zero obligation — mutual NDAs available on request.",
];

export default function ContactPage() {
  const { contact } = siteConfig;
  const hasVerifiedDetails = Boolean(contact.email || contact.phone || contact.address);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        eyebrow="Start a Project"
        title={
          <>
            Tell us what your <em>operations</em> need next.
          </>
        }
        subtitle="Share a clear overview of your business workflows, bottlenecks, or software idea. We design digital solutions around real operational requirements."
      />

      <section className="bg-white py-14 lg:py-20">
        <GsapStagger className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div data-gsap-card className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Project Inquiry Process</p>
              <h2 className="text-h2 text-graphite-950 mt-3 font-bold">
                From operational challenge to practical system plan.
              </h2>
              <p className="text-body mt-4 leading-relaxed">
                Whether you are replacing spreadsheets, launching a custom web or mobile platform,
                or unifying internal business systems, every engagement starts with a structured
                understanding of your work.
              </p>

              <ul className="mt-7 grid gap-4">
                {expectations.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-forest-700" aria-hidden />
                    <span className="text-body text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-line bg-surface-alt mt-8 rounded-2xl border p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-graphite-950" aria-hidden />
                  <div>
                    <p className="text-graphite-950 text-sm font-bold">Confidentiality First</p>
                    <p className="text-body mt-1 text-xs leading-relaxed">
                      Project details submitted here are reviewed strictly for project scoping. Let
                      us know if you require a mutual NDA before sharing detailed workflows.
                    </p>
                  </div>
                </div>
              </div>

              {hasVerifiedDetails && (
                <div className="border-line mt-8 grid gap-3 border-t pt-6 text-sm">
                  {contact.email && (
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-body inline-flex items-center gap-3 transition-colors hover:text-forest-700"
                    >
                      <Mail className="size-4 text-forest-700" aria-hidden /> {contact.email}
                    </a>
                  )}
                  {contact.phone && (
                    <a
                      href={contact.phoneHref || `tel:${contact.phone}`}
                      className="text-body inline-flex items-center gap-3 transition-colors hover:text-forest-700"
                    >
                      <Phone className="size-4 text-forest-700" aria-hidden /> {contact.phone}
                    </a>
                  )}
                  {contact.address && (
                    <p className="text-body inline-flex items-start gap-3">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-forest-700" aria-hidden />
                      <span>{contact.address}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div data-gsap-card className="lg:col-span-7">
            <div className="border-line relative rounded-2xl border bg-white p-6 shadow-[var(--shadow-lift)] sm:p-9">
              <div className="border-line border-b pb-5">
                <p className="font-display text-graphite-950 text-xl font-bold tracking-tight">
                  Project Inquiry Form
                </p>
                <p className="text-muted-ink mt-1 text-sm">
                  Fields marked as optional can be left blank if not applicable.
                </p>
              </div>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </GsapStagger>
      </section>
    </>
  );
}
