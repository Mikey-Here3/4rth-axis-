import { Check } from "lucide-react";
import { industries } from "@/content/industries";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { GsapStagger } from "@/components/shared/gsap-reveal";
import { CTAButton } from "@/components/shared/cta-button";
import { Icon } from "@/components/shared/icon";
import { FinalCta } from "@/components/sections/final-cta";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "How 4RTH AXIS adapts custom software, web apps, mobile apps, and management systems for Education, Retail, Healthcare, Professional Services, Logistics, SMEs, and Enterprises.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Industries", href: "/industries" }]}
        eyebrow="Industries We Serve"
        title={
          <>
            Software engineered around the <em>realities</em> of your sector.
          </>
        }
        subtitle="Different organizations face different operational bottlenecks. We study your environment first and engineer digital systems built around real daily work."
      >
        <div className="flex flex-wrap justify-center gap-2">
          {industries.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="border-line text-graphite-950 inline-flex items-center gap-2 rounded-lg border bg-white px-3.5 py-2 text-xs font-semibold shadow-[var(--shadow-soft)] transition-colors hover:border-forest-700/50 hover:text-forest-700"
            >
              <Icon name={ind.icon} className="size-3.5 text-forest-700" />
              {ind.label}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="section-y bg-white">
        <GsapStagger className="container-page grid gap-8">
          {industries.map((ind, idx) => (
            <div key={ind.id} data-gsap-card>
              <article
                id={ind.id}
                className={cn(
                  "scroll-mt-24 rounded-2xl border p-7 sm:p-10",
                  idx % 2 === 0 ? "border-line bg-surface-alt" : "border-line bg-white shadow-[var(--shadow-soft)]",
                )}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <span className="bg-dark-950 grid size-11 place-items-center rounded-xl text-lime-400">
                        <Icon name={ind.icon} className="size-5" />
                      </span>
                      <div>
                        <p className="eyebrow">Sector 0{idx + 1}</p>
                        <h2 className="font-display text-graphite-950 text-2xl font-bold">
                          {ind.label}
                        </h2>
                      </div>
                    </div>

                    <h3 className="text-graphite-950 mt-5 text-xl font-bold leading-snug">
                      {ind.headline}
                    </h3>
                    <p className="text-body mt-3 leading-relaxed">{ind.overview}</p>

                    <div className="border-line mt-6 rounded-xl border bg-white p-5">
                      <p className="text-forest-700 text-xs font-bold tracking-wider uppercase">
                        Practical Transformation Example
                      </p>
                      <p className="text-graphite-950 mt-1.5 text-sm font-medium leading-relaxed">
                        {ind.practicalExample}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:col-span-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="border-line rounded-xl border bg-white p-5">
                        <p className="text-muted-ink text-xs font-bold tracking-wider uppercase">
                          Manual Bottlenecks
                        </p>
                        <p className="text-body mt-2 text-sm leading-relaxed">
                          {ind.manualChallenge}
                        </p>
                      </div>
                      <div className="rounded-xl border border-forest-700/25 bg-lime-50/75 p-5">
                        <p className="text-forest-700 text-xs font-bold tracking-wider uppercase">
                          Digital System Model
                        </p>
                        <p className="text-graphite-950 mt-2 text-sm font-medium leading-relaxed">
                          {ind.digitalApproach}
                        </p>
                      </div>
                    </div>

                    <div className="border-line rounded-xl border bg-white p-6">
                      <p className="text-graphite-950 text-xs font-bold tracking-wider uppercase">
                        Potential Capabilities Developed
                      </p>
                      <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {ind.capabilities.map((cap) => (
                          <li key={cap} className="text-ink flex items-start gap-2 text-sm font-medium">
                            <Check className="mt-0.5 size-4 shrink-0 text-forest-700" aria-hidden />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="border-line mt-6 flex items-center justify-between border-t pt-4">
                        <span className="text-muted-ink text-xs">
                          Adapted to your team roles &amp; operations
                        </span>
                        <CTAButton href="/contact" size="sm" variant="secondary">
                          Discuss {ind.label}
                        </CTAButton>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </GsapStagger>
      </section>

      <FinalCta
        eyebrow="Cross-Industry Engineering"
        title="Don't see your exact niche listed?"
        text="Our engineering approach starts with your workflows. Tell us about your business operations and what needs structure."
        ctaLabel="Start a Project Inquiry"
        ctaHref="/contact"
      />
    </>
  );
}
