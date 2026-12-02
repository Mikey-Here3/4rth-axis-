import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info, X } from "lucide-react";
import { getService, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { GsapStagger } from "@/components/shared/gsap-reveal";
import { CTAButton } from "@/components/shared/cta-button";
import { ServiceCard } from "@/components/shared/service-card";
import { BrandIcon } from "@/components/shared/brand-icon";
import { Icon } from "@/components/shared/icon";
import { JsonLd } from "@/components/shared/json-ld";
import { Process } from "@/components/sections/home/process";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.title, description: s.short, path: `/services/${s.slug}` });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.short,
          provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      <PageHero
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
        eyebrow={`Service ${service.code} · ${service.title}`}
        title={service.heroTitle}
        subtitle={service.heroText}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CTAButton href="/contact" magnetic>
            Discuss Your Project
          </CTAButton>
          <CTAButton href="/solutions" variant="secondary" arrow={false}>
            Explore Solutions
          </CTAButton>
        </div>
      </PageHero>

      {/* Operational Purpose & Use Cases */}
      <section className="bg-white py-14 lg:py-16">
        <div className="container-page">
          <div className="border-line bg-surface-alt rounded-2xl border p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="eyebrow">Operational Purpose</p>
                <p className="font-display text-graphite-950 mt-3 text-xl font-bold leading-snug sm:text-2xl">
                  {service.purpose}
                </p>
                <p className="mt-3 text-sm font-semibold text-forest-700">{service.tagline}</p>
              </div>
              <div className="border-line rounded-xl border bg-white p-6 lg:col-span-6">
                <p className="text-muted-ink mb-3 text-xs font-bold tracking-wider uppercase">
                  Example Applications &amp; Systems
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.useCases.map((u) => (
                    <span
                      key={u}
                      className="border-line text-graphite-950 bg-surface-alt inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold"
                    >
                      <Check className="size-3.5 text-forest-700" aria-hidden />
                      {u}
                    </span>
                  ))}
                </div>
                <p className="text-muted-ink mt-4 flex items-start gap-2 text-xs leading-relaxed">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-forest-700" aria-hidden />
                  <span>
                    Listed items illustrate tailored capabilities we engineer around client needs —
                    final architecture depends on project scope.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem -> 4RTH AXIS Solution */}
      <section className="section-y bg-surface-alt border-y border-line">
        <div className="container-page">
          <SectionHeading
            eyebrow="Operational Framing"
            title={
              <>
                Turning operational friction into <em>structured</em> workflows.
              </>
            }
          />
          <GsapStagger className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div data-gsap-card className="h-full">
              <div className="border-line h-full rounded-2xl border bg-white p-8">
                <span className="bg-surface-alt text-muted-ink inline-flex rounded-md px-3 py-1 text-xs font-bold tracking-wider uppercase">
                  Common Challenge
                </span>
                <h2 className="text-h3 text-graphite-950 mt-4 font-bold">{service.problem.title}</h2>
                <ul className="mt-6 grid gap-4">
                  {service.problem.points.map((p) => (
                    <li key={p} className="text-body flex gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-red-50 text-red-600">
                        <X className="size-3.5" aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div data-gsap-card className="h-full">
              <div className="border-white/10 bg-dark-950 h-full rounded-2xl border p-8 text-white shadow-[var(--shadow-float)]">
                <span className="text-dark-950 inline-flex rounded-md bg-lime-400 px-3 py-1 text-xs font-bold tracking-wider uppercase">
                  The 4RTH AXIS Approach
                </span>
                <h2 className="text-h3 mt-4 font-bold !text-white">{service.solution.title}</h2>
                <ul className="mt-6 grid gap-4">
                  {service.solution.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-white/85">
                      <span className="text-dark-950 mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-lime-400">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GsapStagger>
        </div>
      </section>

      {/* Capabilities Breakdown */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Capabilities"
            title="What we design and engineer."
            subtitle="Modular software layers tailored around your users, roles, and processes."
          />
          <GsapStagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, i) => (
              <div key={cap.title} data-gsap-card className="h-full">
                <div className="border-line bg-surface-alt flex h-full flex-col rounded-2xl border p-6 transition-all duration-200 hover:border-forest-700/35 hover:bg-white hover:shadow-[var(--shadow-soft)]">
                  <span className="font-display grid size-10 place-items-center rounded-lg bg-white text-sm font-bold text-forest-700 border border-line">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-graphite-950 mt-5 text-lg font-bold">{cap.title}</h3>
                  <p className="text-body mt-2 text-sm leading-relaxed">{cap.text}</p>
                </div>
              </div>
            ))}
          </GsapStagger>

          {/* Deliverables + Tech + Inquiry */}
          <GsapStagger className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div data-gsap-card className="h-full lg:col-span-2">
              <div className="border-line bg-surface-alt grid h-full grid-cols-1 gap-8 rounded-2xl border p-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow">Key Deliverables</p>
                  <ul className="mt-5 grid gap-3">
                    {service.deliverables.map((d) => (
                      <li key={d} className="text-ink flex items-center gap-2.5 text-sm font-medium">
                        <Check className="size-4 shrink-0 text-forest-700" aria-hidden /> {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow">Core Stack</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tech.map((t) => (
                      <span
                        key={t}
                        className="border-line text-graphite-950 inline-flex min-h-9 items-center gap-2 rounded-lg border bg-white px-3 text-sm font-medium"
                      >
                        <BrandIcon name={t} colored className="size-4" /> {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div data-gsap-card className="h-full">
              <div className="border-white/10 bg-dark-950 flex h-full flex-col justify-between rounded-2xl border p-8 text-white shadow-[var(--shadow-float)]">
                <div>
                  <span className="bg-lime-400 text-dark-950 grid size-11 place-items-center rounded-xl">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                  <p className="eyebrow mt-6 !text-lime-400">Tailored Scoping</p>
                  <h3 className="mt-2 text-xl font-bold !text-white">
                    Scoped around your exact requirements.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    Share your operational goals and we will map out modules, architecture, and
                    delivery phases.
                  </p>
                </div>
                <div className="mt-7">
                  <CTAButton href="/contact" size="default" className="w-full">
                    Discuss Your Project
                  </CTAButton>
                </div>
              </div>
            </div>
          </GsapStagger>
        </div>
      </section>

      <Process eyebrow="How We Deliver" />
      <FaqSection items={service.faqs} tone="white" />

      <section className="section-y bg-surface-alt border-t border-line">
        <div className="container-page">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading align="left" eyebrow="Explore More" title="Other Core Services" />
            <Link
              href="/services"
              className="text-graphite-950 hidden items-center gap-1.5 text-sm font-semibold hover:text-forest-700 sm:inline-flex"
            >
              All services <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {others.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
