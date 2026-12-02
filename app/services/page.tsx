import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/content/services";
import { engineeringCapabilities } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { GsapStagger } from "@/components/shared/gsap-reveal";
import { CTAButton } from "@/components/shared/cta-button";
import { Icon } from "@/components/shared/icon";
import { BrandIcon } from "@/components/shared/brand-icon";
import { Process } from "@/components/sections/home/process";
import { FinalCta } from "@/components/sections/final-cta";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Custom web application development, mobile apps, business management systems, custom software engineering, and UI/UX product design by 4RTH AXIS.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Services", href: "/services" }]}
        eyebrow="Engineering Services"
        title={
          <>
            Software capabilities engineered around <em>real</em> operations.
          </>
        }
        subtitle="We design, architect, and build custom web platforms, mobile applications, and centralized business management systems tailored to how your organization operates."
      >
        <div className="flex flex-wrap justify-center gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="border-line text-graphite-950 inline-flex items-center gap-2 rounded-lg border bg-white px-3.5 py-2 text-xs font-semibold shadow-[var(--shadow-soft)] transition-colors hover:border-forest-700/50 hover:text-forest-700"
            >
              <span className="font-display text-forest-700">{s.code}</span>
              {s.title}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Detailed 5 Core Services — differentiated alternating layouts */}
      <section className="section-y bg-white">
        <GsapStagger className="container-page grid gap-8">
          {services.map((service, idx) => {
            const isDarkHighlight = idx === 2;
            const isReversed = idx % 2 === 1;
            return (
              <div key={service.slug} data-gsap-card>
                <article
                  id={service.slug}
                  className={cn(
                    "scroll-mt-24 rounded-2xl border p-7 sm:p-10",
                    isDarkHighlight
                      ? "border-white/10 bg-dark-950 text-white shadow-[var(--shadow-float)]"
                      : "border-line bg-surface-alt",
                  )}
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                    <div className={cn("lg:col-span-6", isReversed && "lg:order-2")}>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "grid size-11 place-items-center rounded-xl",
                            isDarkHighlight
                              ? "bg-lime-400 text-dark-950"
                              : "bg-dark-950 text-lime-400",
                          )}
                        >
                          <Icon name={service.icon} className="size-5" />
                        </span>
                        <div>
                          <p
                            className={cn(
                              "eyebrow",
                              isDarkHighlight && "!text-lime-400",
                            )}
                          >
                            Service {service.code}
                          </p>
                          <p
                            className={cn(
                              "text-xs font-medium",
                              isDarkHighlight ? "text-white/70" : "text-muted-ink",
                            )}
                          >
                            {service.tagline}
                          </p>
                        </div>
                      </div>

                      <h2
                        className={cn(
                          "text-h2 mt-5 font-bold",
                          isDarkHighlight ? "!text-white" : "text-graphite-950",
                        )}
                      >
                        {service.title}
                      </h2>
                      <p
                        className={cn(
                          "mt-4 leading-relaxed",
                          isDarkHighlight ? "text-white/80" : "text-body",
                        )}
                      >
                        {service.purpose}
                      </p>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <CTAButton
                          href={`/services/${service.slug}`}
                          variant={isDarkHighlight ? "primary" : "dark"}
                          size="default"
                        >
                          Explore {service.title}
                        </CTAButton>
                        <Link
                          href="/contact"
                          className={cn(
                            "inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
                            isDarkHighlight
                              ? "text-lime-400 hover:text-lime-300"
                              : "text-graphite-950 hover:text-forest-700",
                          )}
                        >
                          Discuss requirements <ArrowRight className="size-4" aria-hidden />
                        </Link>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "grid gap-4 lg:col-span-6",
                        isReversed && "lg:order-1",
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-xl border p-6",
                          isDarkHighlight
                            ? "border-white/15 bg-white/5"
                            : "border-line bg-white shadow-[var(--shadow-soft)]",
                        )}
                      >
                        <p
                          className={cn(
                            "text-xs font-bold tracking-wider uppercase",
                            isDarkHighlight ? "text-lime-400" : "text-graphite-950",
                          )}
                        >
                          Commonly Engineered Use Cases
                        </p>
                        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {service.useCases.map((useCase) => (
                            <li
                              key={useCase}
                              className={cn(
                                "flex items-start gap-2 text-sm font-medium",
                                isDarkHighlight ? "text-white/90" : "text-ink",
                              )}
                            >
                              <Check
                                className={cn(
                                  "mt-0.5 size-4 shrink-0",
                                  isDarkHighlight ? "text-lime-400" : "text-forest-700",
                                )}
                                aria-hidden
                              />
                              <span>{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={cn(
                          "rounded-xl border p-5",
                          isDarkHighlight
                            ? "border-white/15 bg-white/5"
                            : "border-line bg-white",
                        )}
                      >
                        <p
                          className={cn(
                            "text-xs font-bold tracking-wider uppercase",
                            isDarkHighlight ? "text-white/70" : "text-muted-ink",
                          )}
                        >
                          Capabilities Note
                        </p>
                        <p
                          className={cn(
                            "mt-1.5 text-sm leading-relaxed",
                            isDarkHighlight ? "text-white/75" : "text-body",
                          )}
                        >
                          Each engagement is scoped around your exact operational requirements — not
                          a rigid one-size template.
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </GsapStagger>
      </section>

      {/* Technologies & Engineering Capabilities */}
      <section className="section-y bg-surface-alt border-t border-line">
        <div className="container-page">
          <SectionHeading
            align="left"
            eyebrow={engineeringCapabilities.eyebrow}
            title={engineeringCapabilities.title}
            subtitle={engineeringCapabilities.subtitle}
          />
          <GsapStagger className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {engineeringCapabilities.groups.map((group) => (
              <div key={group.label} data-gsap-card>
                <div className="border-line h-full rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)]">
                  <p className="text-graphite-950 text-sm font-bold">{group.label}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="border-line bg-surface-alt text-graphite-950 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium"
                      >
                        <BrandIcon name={tech} colored className="size-4" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </GsapStagger>
        </div>
      </section>

      <Process eyebrow="Development Approach" />
      <FinalCta
        eyebrow="Start Engineering"
        title="Ready to build software around your operations?"
        text="Share your workflows and objectives. We will help define the right architecture and scope."
        ctaLabel="Discuss Your Project"
        ctaHref="/contact"
      />
    </>
  );
}
