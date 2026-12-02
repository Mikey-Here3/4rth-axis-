import { Check, Info } from "lucide-react";
import { solutionCategories, solutionsDisclaimer } from "@/content/solutions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { GsapStagger } from "@/components/shared/gsap-reveal";
import { CTAButton } from "@/components/shared/cta-button";
import { Icon } from "@/components/shared/icon";
import { FinalCta } from "@/components/sections/final-cta";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Solutions",
  description:
    "Explore custom-engineered digital system capabilities across Education, Retail & Inventory, Business Operations, Service Management, and Custom Solutions.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Solutions", href: "/solutions" }]}
        eyebrow="Business Solutions"
        title={
          <>
            Structured software systems shaped around <em>your</em> operations.
          </>
        }
        subtitle="Explore our core operational solution domains — from Education and Retail POS to ERP, CRM, Service Booking, and Workflow Automation."
      >
        <div className="flex flex-wrap justify-center gap-2">
          {solutionCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="border-line text-graphite-950 inline-flex items-center gap-2 rounded-lg border bg-white px-3.5 py-2 text-xs font-semibold shadow-[var(--shadow-soft)] transition-colors hover:border-forest-700/50 hover:text-forest-700"
            >
              <Icon name={cat.icon} className="size-3.5 text-forest-700" />
              {cat.title}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Capability Framing Disclaimer */}
      <section className="bg-white pt-10">
        <div className="container-page">
          <div className="border-line bg-surface-alt flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 size-5 shrink-0 text-forest-700" aria-hidden />
              <p className="text-body text-sm leading-relaxed">
                <strong className="text-graphite-950">Custom-Engineered Capabilities:</strong>{" "}
                {solutionsDisclaimer}
              </p>
            </div>
            <CTAButton href="/contact" size="sm" className="shrink-0">
              Scope Your System
            </CTAButton>
          </div>
        </div>
      </section>

      {/* 5 Solution Categories */}
      {solutionCategories.map((cat, catIdx) => (
        <section
          key={cat.id}
          id={cat.id}
          className={cn(
            "section-y scroll-mt-24",
            catIdx % 2 === 0 ? "bg-white" : "bg-surface-alt border-y border-line",
          )}
        >
          <div className="container-page">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                align="left"
                eyebrow={`Domain 0${catIdx + 1}`}
                title={cat.title}
                subtitle={cat.summary}
              />
              <span className="border-line text-muted-ink rounded-lg border bg-white px-3 py-1.5 text-xs font-semibold">
                {cat.items.length} system capabilities
              </span>
            </div>

            <GsapStagger className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {cat.items.map((item) => (
                <div key={item.id} data-gsap-card className="h-full">
                  <article className="border-line flex h-full flex-col justify-between rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)] transition-all duration-200 hover:border-forest-700/35 hover:shadow-[var(--shadow-lift)] sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                        <h3 className="text-h3 text-graphite-950 font-bold">{item.name}</h3>
                        <span className="bg-lime-50 text-forest-700 rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                          Tailored Build
                        </span>
                      </div>

                      <dl className="mt-5 grid gap-4 text-sm">
                        <div>
                          <dt className="text-graphite-950 text-xs font-bold tracking-wider uppercase">
                            What It Is
                          </dt>
                          <dd className="text-body mt-1 leading-relaxed">{item.whatItIs}</dd>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="border-line bg-surface-alt rounded-xl border p-3.5">
                            <dt className="text-muted-ink text-[11px] font-bold tracking-wider uppercase">
                              Problem Addressed
                            </dt>
                            <dd className="text-body mt-1 text-xs leading-relaxed">
                              {item.problemAddressed}
                            </dd>
                          </div>
                          <div className="border-line bg-surface-alt rounded-xl border p-3.5">
                            <dt className="text-muted-ink text-[11px] font-bold tracking-wider uppercase">
                              Who Needs It
                            </dt>
                            <dd className="text-graphite-950 mt-1 text-xs font-medium leading-relaxed">
                              {item.whoNeedsIt}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      <div className="mt-5">
                        <p className="text-graphite-950 text-xs font-bold tracking-wider uppercase">
                          Functionality That Can Be Developed
                        </p>
                        <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {item.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="text-ink flex items-start gap-2 text-xs font-medium leading-snug"
                            >
                              <Check className="mt-0.5 size-3.5 shrink-0 text-forest-700" aria-hidden />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-line mt-6 flex items-center justify-between border-t pt-4">
                      <span className="text-muted-ink text-xs">
                        Module scope tailored to client workflows
                      </span>
                      <CTAButton href="/contact" variant="secondary" size="sm">
                        Request Scope
                      </CTAButton>
                    </div>
                  </article>
                </div>
              ))}
            </GsapStagger>
          </div>
        </section>
      ))}

      <FinalCta
        eyebrow="Custom System Scoping"
        title="Need a system tailored to your exact workflow?"
        text="Tell us how your operations run today and what bottlenecks slow your team down."
        ctaLabel="Discuss Your Project"
        ctaHref="/contact"
      />
    </>
  );
}
