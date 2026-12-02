"use client";

import { useRef } from "react";
import { ArrowRight, CheckCircle2, FileSpreadsheet, Layers } from "lucide-react";
import { introduction } from "@/config/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTAButton } from "@/components/shared/cta-button";
import { useGsapMotion } from "@/lib/gsap";

/** Section 3: Introduction — GSAP ScrollTrigger scrubbed progression from manual work to intelligent systems. */
export function Introduction() {
  const scopeRef = useRef<HTMLElement>(null);

  useGsapMotion(scopeRef, ({ gsap }) => {
    gsap.from("[data-outcome-item]", {
      y: 16,
      opacity: 0,
      stagger: 0.06,
      duration: 0.45,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "[data-outcomes-grid]",
        start: "top 82%",
        once: true,
      },
    });

    gsap.fromTo(
      "[data-intro-rail]",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-shift-list]",
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.5,
        },
      },
    );

    gsap.utils.toArray<HTMLElement>("[data-shift-card]").forEach((card) => {
      gsap.from(card, {
        x: 24,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          once: true,
        },
      });
    });
  });

  return (
    <section ref={scopeRef} className="section-y bg-white" id="introduction">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              eyebrow={introduction.eyebrow}
              title={introduction.title}
              subtitle={introduction.lead}
            />
            <p className="text-body mt-5 leading-relaxed">{introduction.body}</p>

            <div className="mt-8" data-outcomes-grid>
              <p className="text-graphite-950 text-xs font-bold tracking-[0.12em] uppercase">
                Operational Impact We Engineer For
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {introduction.outcomes.map((item) => (
                  <li
                    key={item}
                    data-outcome-item
                    className="text-ink flex items-start gap-2.5 text-sm font-medium"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-forest-700" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/about" variant="secondary" size="default">
                About 4RTH AXIS
              </CTAButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border-line bg-surface-alt rounded-2xl border p-6 sm:p-8">
              <div className="border-line flex items-center justify-between gap-4 border-b pb-5">
                <div>
                  <p className="eyebrow">Operational Transformation</p>
                  <h3 className="text-h3 text-graphite-950 mt-1 font-bold">
                    Replacing operational friction with structured clarity
                  </h3>
                </div>
                <span className="bg-dark-950 grid size-10 shrink-0 place-items-center rounded-xl text-lime-400">
                  <Layers className="size-5" aria-hidden />
                </span>
              </div>

              <div data-shift-list className="relative mt-6 grid gap-4 pl-6">
                {/* Scrubbed vertical rail */}
                <div
                  aria-hidden
                  className="bg-line absolute top-3 bottom-3 left-2 w-0.5 rounded-full"
                >
                  <div
                    data-intro-rail
                    className="bg-gradient-spine h-full w-full origin-top rounded-full"
                  />
                </div>

                {introduction.contrast.map((row, idx) => (
                  <div
                    key={row.before}
                    data-shift-card
                    className="border-line relative rounded-xl border bg-white p-5 shadow-[var(--shadow-soft)]"
                  >
                    <span
                      aria-hidden
                      className="bg-forest-700 absolute top-6 -left-[21px] size-2.5 rounded-full ring-4 ring-white"
                    />
                    <div className="text-muted-ink flex items-center justify-between gap-2 text-xs font-bold tracking-wider uppercase">
                      <span>Shift 0{idx + 1}</span>
                      <span className="text-forest-700">Manual -&gt; Systemized</span>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                      <div className="text-muted-ink flex items-start gap-2.5 text-sm">
                        <FileSpreadsheet className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden />
                        <span>{row.before}</span>
                      </div>
                      <ArrowRight className="text-forest-700 hidden size-4 sm:block" aria-hidden />
                      <div className="border-forest-700/20 bg-lime-50 text-graphite-950 rounded-lg border px-3 py-2 text-sm font-semibold">
                        {row.after}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
