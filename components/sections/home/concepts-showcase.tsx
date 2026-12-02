"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { solutionConcepts } from "@/content/concepts";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTAButton } from "@/components/shared/cta-button";
import { useGsapMotion } from "@/lib/gsap";

/**
 * Section 9: Project Showcase — Illustrative Solution Concepts with GSAP ScrollTrigger stagger.
 */
export function ConceptsShowcase() {
  const scopeRef = useRef<HTMLElement>(null);

  useGsapMotion(scopeRef, ({ gsap }) => {
    gsap.from("[data-concept-card]", {
      y: 26,
      opacity: 0,
      stagger: 0.1,
      duration: 0.55,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "[data-concepts-grid]",
        start: "top 82%",
        once: true,
      },
    });
  });

  return (
    <section ref={scopeRef} className="section-y bg-white" id="concepts">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Illustrative Solution Concepts"
            title="Architectural blueprints for real-world operational systems."
            subtitle="Explore illustrative software concepts showing how we structure modules, permissions, and workflows across different industries."
          />
          <div className="shrink-0">
            <CTAButton href="/work" variant="secondary" size="default">
              View all concepts
            </CTAButton>
          </div>
        </div>

        <div data-concepts-grid className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {solutionConcepts.map((concept) => (
            <Link
              key={concept.slug}
              data-concept-card
              href={`/work/${concept.slug}`}
              className="group border-line bg-surface-alt hover:border-forest-700/40 flex h-full flex-col justify-between rounded-2xl border p-6 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow,transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[var(--shadow-lift)] sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border-forest-700/25 bg-lime-50 text-forest-700 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase">
                    <Layers className="size-3.5" aria-hidden />
                    {concept.badge}
                  </span>
                  <span className="font-display text-muted-ink text-xs font-bold tracking-wider uppercase">
                    {concept.domain}
                  </span>
                </div>

                <h3 className="text-h3 text-graphite-950 mt-5 font-bold">{concept.name}</h3>
                <p className="text-body mt-2 text-sm leading-relaxed">{concept.summary}</p>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {concept.modules.map((mod) => (
                    <div
                      key={mod.title}
                      className="border-line group-hover:bg-surface-alt/70 rounded-xl border bg-white p-3 transition-colors"
                    >
                      <p className="text-graphite-950 text-xs font-bold">{mod.title}</p>
                      <p className="text-muted-ink mt-0.5 line-clamp-2 text-[11px] leading-snug">
                        {mod.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-line mt-6 flex items-center justify-between border-t pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {concept.services.slice(0, 2).map((srv) => (
                    <span
                      key={srv}
                      className="border-line text-body rounded-md border bg-white px-2 py-0.5 text-[11px] font-medium"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
                <span className="text-graphite-950 group-hover:text-forest-700 inline-flex shrink-0 items-center gap-1 text-sm font-semibold">
                  Inspect blueprint
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
