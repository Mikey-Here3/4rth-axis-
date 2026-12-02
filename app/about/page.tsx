import { CheckCircle2 } from "lucide-react";
import { aboutContent } from "@/content/company";
import { introduction } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { GsapStagger } from "@/components/shared/gsap-reveal";
import { Icon } from "@/components/shared/icon";
import { CTAButton } from "@/components/shared/cta-button";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Learn about 4RTH AXIS — our purpose, mission, vision, values, and business-first engineering approach to digital systems and custom software.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About", href: "/about" }]}
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.heroTitle}
        subtitle={aboutContent.heroSubtitle}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <CTAButton href="/services">Explore Our Services</CTAButton>
          <CTAButton href="/contact" variant="secondary" arrow={false}>
            Discuss Your Project
          </CTAButton>
        </div>
      </PageHero>

      {/* Who We Are & Our Purpose */}
      <section className="section-y bg-white">
        <GsapStagger className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div data-gsap-card className="lg:col-span-6">
            <p className="eyebrow">{aboutContent.whoWeAre.eyebrow}</p>
            <h2 className="text-h2 text-graphite-950 mt-3 font-bold">
              {aboutContent.whoWeAre.title}
            </h2>
            <div className="text-body mt-5 grid gap-4 leading-relaxed">
              {aboutContent.whoWeAre.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div data-gsap-card className="lg:col-span-6">
            <div className="border-line bg-surface-alt rounded-2xl border p-7 sm:p-8">
              <p className="eyebrow">{aboutContent.purpose.eyebrow}</p>
              <h3 className="text-h3 text-graphite-950 mt-3 font-bold">
                {aboutContent.purpose.title}
              </h3>
              <p className="text-body mt-3 leading-relaxed">{aboutContent.purpose.text}</p>

              <div className="border-line mt-6 border-t pt-5">
                <p className="text-graphite-950 text-xs font-bold tracking-wider uppercase">
                  What Clients Use Our Systems To Achieve
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {introduction.outcomes.slice(0, 6).map((item) => (
                    <li key={item} className="text-ink flex items-start gap-2 text-xs font-medium">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-forest-700" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </GsapStagger>
      </section>

      {/* Mission & Vision */}
      <section className="section-y bg-surface-alt border-y border-line">
        <GsapStagger className="container-page grid grid-cols-1 gap-5 md:grid-cols-2">
          <div data-gsap-card>
            <div className="bg-dark-950 border-white/10 flex h-full flex-col justify-between rounded-2xl border p-8 text-white shadow-[var(--shadow-float)] sm:p-10">
              <div>
                <p className="eyebrow !text-lime-400">{aboutContent.mission.eyebrow}</p>
                <h2 className="text-h2 mt-3 font-bold !text-white">
                  {aboutContent.mission.title}
                </h2>
              </div>
              <p className="mt-6 leading-relaxed text-white/80">{aboutContent.mission.text}</p>
            </div>
          </div>
          <div data-gsap-card>
            <div className="border-line flex h-full flex-col justify-between rounded-2xl border bg-white p-8 shadow-[var(--shadow-soft)] sm:p-10">
              <div>
                <p className="eyebrow">{aboutContent.vision.eyebrow}</p>
                <h2 className="text-h2 text-graphite-950 mt-3 font-bold">
                  {aboutContent.vision.title}
                </h2>
              </div>
              <p className="text-body mt-6 leading-relaxed">{aboutContent.vision.text}</p>
            </div>
          </div>
        </GsapStagger>
      </section>

      {/* Our Approach */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            align="left"
            eyebrow={aboutContent.approach.eyebrow}
            title={aboutContent.approach.title}
          />
          <GsapStagger className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {aboutContent.approach.steps.map((step, i) => (
              <div key={step.title} data-gsap-card className="h-full">
                <div className="border-line bg-surface-alt h-full rounded-2xl border p-7">
                  <span className="font-display text-sm font-bold text-forest-700">
                    0{i + 1}
                  </span>
                  <h3 className="text-graphite-950 mt-3 text-xl font-bold">{step.title}</h3>
                  <p className="text-body mt-3 text-sm leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </GsapStagger>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-y bg-surface-alt border-y border-line">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles guiding every engineering decision."
          />
          <GsapStagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.values.map((v) => (
              <div key={v.title} data-gsap-card className="h-full">
                <div className="border-line flex h-full flex-col rounded-2xl border bg-white p-7 shadow-[var(--shadow-soft)] transition-all duration-200 hover:border-forest-700/35 hover:shadow-[var(--shadow-lift)]">
                  <span className="bg-lime-50 text-forest-700 grid size-11 place-items-center rounded-xl">
                    <Icon name={v.icon} className="size-5" />
                  </span>
                  <h3 className="text-graphite-950 mt-5 text-lg font-bold">{v.title}</h3>
                  <p className="text-body mt-2 text-sm leading-relaxed">{v.text}</p>
                </div>
              </div>
            ))}
          </GsapStagger>
        </div>
      </section>

      {/* How We Think About Technology & Why Businesses Work With Us */}
      <section className="section-y bg-white">
        <GsapStagger className="container-page grid grid-cols-1 gap-5 md:grid-cols-2">
          {aboutContent.thinkingQuotes.map((block) => (
            <div key={block.kicker} data-gsap-card>
              <div className="border-line bg-surface-alt h-full rounded-2xl border p-8">
                <p className="eyebrow">{block.kicker}</p>
                <p className="font-display text-graphite-950 mt-4 text-2xl font-bold leading-snug">
                  &ldquo;{block.statement}&rdquo;
                </p>
                <p className="text-body mt-4 leading-relaxed">{block.detail}</p>
              </div>
            </div>
          ))}
        </GsapStagger>
      </section>

      <FinalCta
        eyebrow="Work With 4RTH AXIS"
        title="Ready to move beyond manual workarounds?"
        text="Share what your organization needs to streamline or build — we will walk through practical next steps."
        ctaLabel="Start a Project"
        ctaHref="/contact"
      />
    </>
  );
}
