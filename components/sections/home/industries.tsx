"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Check } from "lucide-react";
import { industries } from "@/content/industries";
import { SectionHeading } from "@/components/shared/section-heading";
import { Icon } from "@/components/shared/icon";
import { CTAButton } from "@/components/shared/cta-button";
import { cn } from "@/lib/utils";

/** Section 6: Industries We Serve — Dark Graphite (#111A20) architectural showcase with GSAP panel transition. */
export function Industries() {
  const [active, setActive] = useState(industries[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const ind = industries.find((i) => i.id === active) ?? industries[0];

  useEffect(() => {
    if (!panelRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
      );
    }, panelRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <section
      className="section-y bg-dark-950 relative border-y border-white/10 text-white"
      id="industries"
    >
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            tone="light"
            eyebrow="Industries We Serve"
            title="Digital systems adapted to how each industry operates."
            subtitle="We do not limit our engineering to one industry. Every sector brings distinct records, workflows, and operational bottlenecks."
          />
          <CTAButton href="/industries" variant="inverse-outline" size="default">
            Explore all industries
          </CTAButton>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sector tab rail */}
          <div
            role="tablist"
            aria-label="Industries"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {industries.map((item) => {
              const isSelected = active === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls="industry-panel"
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "group flex min-h-13 shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200",
                    isSelected
                      ? "border-lime-400 bg-lime-400 text-dark-950 shadow-[var(--shadow-glow-lime)]"
                      : "border-white/10 bg-graphite-950 text-slate-300 hover:border-white/25 hover:text-white",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-lg transition-colors",
                      isSelected
                        ? "bg-dark-950 text-lime-400"
                        : "bg-white/5 text-lime-400 group-hover:text-lime-300",
                    )}
                  >
                    <Icon name={item.icon} className="size-4" />
                  </span>
                  <span className="font-display text-sm font-bold whitespace-nowrap">
                    {item.label}
                  </span>
                  <ArrowRight
                    className={cn(
                      "ml-auto hidden size-4 transition-all duration-200 lg:block",
                      isSelected ? "translate-x-0 text-dark-950 opacity-100" : "-translate-x-1 opacity-0",
                    )}
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>

          {/* Active industry operational breakdown */}
          <div id="industry-panel" role="tabpanel" className="lg:col-span-8">
            <div
              ref={panelRef}
              className="bg-graphite-950 flex h-full flex-col justify-between rounded-2xl border border-white/15 p-6 shadow-[var(--shadow-float)] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3.5">
                    <span className="bg-lime-400/15 text-lime-400 grid size-11 place-items-center rounded-xl border border-lime-400/30">
                      <Icon name={ind.icon} className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[0.12em] text-lime-400 uppercase">
                        {ind.label}
                      </p>
                      <h3 className="text-h3 mt-0.5 font-bold !text-white">{ind.headline}</h3>
                    </div>
                  </div>
                </div>

                <p className="mt-5 leading-relaxed text-slate-300">{ind.overview}</p>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="bg-dark-950/75 rounded-xl border border-white/10 p-4">
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Common Manual Friction
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {ind.manualChallenge}
                    </p>
                  </div>
                  <div className="rounded-xl border border-lime-400/30 bg-lime-400/10 p-4">
                    <p className="text-[11px] font-bold tracking-wider text-lime-400 uppercase">
                      4RTH AXIS System Approach
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-white">
                      {ind.digitalApproach}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Typical Engineered Capabilities
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ind.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-sm font-medium text-white">
                        <span className="grid size-5 shrink-0 place-items-center rounded-md bg-lime-400/15 text-lime-400">
                          <Check className="size-3.5" aria-hidden />
                        </span>
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <Link
                  href={`/industries#${ind.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-lime-400"
                >
                  Read {ind.label} breakdown <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-lime-400 underline-offset-4 hover:underline"
                >
                  Discuss {ind.label} software -&gt;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
