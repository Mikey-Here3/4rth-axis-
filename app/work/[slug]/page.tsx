import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info, X } from "lucide-react";
import { getConcept, solutionConcepts } from "@/content/concepts";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { GsapStagger } from "@/components/shared/gsap-reveal";
import { BrandIcon } from "@/components/shared/brand-icon";
import { CTAButton } from "@/components/shared/cta-button";
import { FinalCta } from "@/components/sections/final-cta";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutionConcepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getConcept(slug);
  if (!c) return {};
  return buildMetadata({
    title: `${c.name} (${c.badge})`,
    description: c.summary,
    path: `/work/${c.slug}`,
  });
}

export default async function ConceptDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const concept = getConcept(slug);
  if (!concept) notFound();

  const idx = solutionConcepts.findIndex((c) => c.slug === concept.slug);
  const next = solutionConcepts[(idx + 1) % solutionConcepts.length];

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Solution Concepts", href: "/work" },
          { label: concept.name, href: `/work/${concept.slug}` },
        ]}
        eyebrow={`${concept.code} · ${concept.badge}`}
        title={concept.name}
        subtitle={concept.summary}
      >
        <div className="flex flex-wrap justify-center gap-2">
          {concept.services.map((s) => (
            <span
              key={s}
              className="border-line text-graphite-950 rounded-lg border bg-white px-3 py-1.5 text-xs font-semibold shadow-[var(--shadow-soft)]"
            >
              {s}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="bg-white py-10">
        <div className="container-page">
          <div className="border-line bg-surface-alt flex items-start gap-3 rounded-xl border px-4 py-3 text-sm text-body">
            <Info className="mt-0.5 size-4 shrink-0 text-forest-700" aria-hidden />
            <p>
              <strong className="text-graphite-950">Illustrative Architectural Concept:</strong> This
              concept demonstrates how 4RTH AXIS designs systems for <strong>{concept.audience}</strong>.
              Every implementation is tailored to specific organizational workflows.
            </p>
          </div>

          <dl className="border-line bg-surface-alt mt-6 grid grid-cols-1 gap-6 rounded-2xl border p-6 sm:grid-cols-3">
            <div>
              <dt className="text-muted-ink text-xs font-bold tracking-wider uppercase">Domain</dt>
              <dd className="font-display text-graphite-950 mt-1 font-bold">{concept.domain}</dd>
            </div>
            <div>
              <dt className="text-muted-ink text-xs font-bold tracking-wider uppercase">
                Intended Audience
              </dt>
              <dd className="font-display text-graphite-950 mt-1 font-bold">{concept.audience}</dd>
            </div>
            <div>
              <dt className="text-muted-ink text-xs font-bold tracking-wider uppercase">
                Classification
              </dt>
              <dd className="font-display text-forest-700 mt-1 font-bold">{concept.badge}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Problem vs Architecture */}
      <section className="section-y bg-surface-alt border-y border-line">
        <GsapStagger className="container-page grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div data-gsap-card>
            <div className="border-line h-full rounded-2xl border bg-white p-7 sm:p-8">
              <p className="eyebrow">Operational Problem</p>
              <p className="text-lead text-graphite-950 mt-4 font-semibold leading-relaxed">
                {concept.operationalProblem}
              </p>
              <ul className="mt-6 grid gap-3">
                {concept.problemPoints.map((p) => (
                  <li key={p} className="text-body flex gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-red-50 text-red-600">
                      <X className="size-3.5" aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-gsap-card>
            <div className="border-white/10 bg-dark-950 h-full rounded-2xl border p-7 text-white shadow-[var(--shadow-float)] sm:p-8">
              <p className="eyebrow !text-lime-400">System Architecture</p>
              <p className="text-lead mt-4 font-semibold leading-relaxed text-white">
                {concept.systemArchitecture}
              </p>
              <ul className="mt-6 grid gap-3">
                {concept.solutionPoints.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-white/85">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-lime-400 text-dark-950">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GsapStagger>
      </section>

      {/* Modules & Workflow */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            align="left"
            eyebrow="Blueprint Architecture"
            title="Core modules & operational flow."
          />

          <GsapStagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {concept.modules.map((m, i) => (
              <div key={m.title} data-gsap-card className="border-line bg-surface-alt rounded-2xl border p-6">
                <span className="font-display text-xs font-bold text-forest-700">
                  MODULE 0{i + 1}
                </span>
                <h3 className="text-graphite-950 mt-3 text-lg font-bold">{m.title}</h3>
                <p className="text-body mt-2 text-sm leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </GsapStagger>

          <div className="mt-10">
            <p className="text-graphite-950 text-xs font-bold tracking-wider uppercase">
              Example Operational Workflow
            </p>
            <GsapStagger className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {concept.workflowSteps.map((step, i) => (
                <div
                  key={step.title}
                  data-gsap-card
                  className="border-line rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)]"
                >
                  <span className="font-display text-sm font-bold text-forest-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-graphite-950 mt-2 text-base font-bold">{step.title}</h3>
                  <p className="text-body mt-2 text-sm leading-relaxed">{step.text}</p>
                </div>
              ))}
            </GsapStagger>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-graphite-950 mr-2 text-sm font-bold">Target Stack:</span>
              {concept.tech.map((t) => (
                <span
                  key={t}
                  className="border-line text-graphite-950 inline-flex items-center gap-2 rounded-lg border bg-surface-alt px-3 py-1.5 text-sm font-medium"
                >
                  <BrandIcon name={t} colored className="size-4" /> {t}
                </span>
              ))}
            </div>
            <CTAButton href="/contact" size="default">
              Adapt This Concept
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Next Concept */}
      <section className="border-line border-t bg-surface-alt">
        <Link
          href={`/work/${next.slug}`}
          className="group container-page flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center"
        >
          <div>
            <p className="eyebrow">Next Illustrative Concept</p>
            <p className="text-h2 text-graphite-950 group-hover:text-forest-700 mt-2 max-w-2xl font-bold transition-colors">
              {next.name}
            </p>
          </div>
          <span className="text-dark-950 grid size-14 shrink-0 place-items-center rounded-xl bg-lime-400 shadow-[var(--shadow-glow-lime)] transition-transform duration-200 group-hover:translate-x-1.5">
            <ArrowRight className="size-6" aria-hidden />
          </span>
        </Link>
      </section>

      <FinalCta />
    </>
  );
}
