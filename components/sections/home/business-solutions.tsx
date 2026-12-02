"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { homeFeaturedSolutions } from "@/content/solutions";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTAButton } from "@/components/shared/cta-button";
import { Icon } from "@/components/shared/icon";
import { useGsapMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const filterCategories = ["All", "Education", "Retail & Warehouse", "Retail Operations", "Core Operations", "People & Payroll", "Service Businesses", "Client Pipeline", "Enterprise & Multi-Unit"];

/** Section 5: Business Solutions — interactive domain filter + GSAP ScrollTrigger stagger. */
export function BusinessSolutions() {
  const scopeRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState("All");

  const visibleSolutions = useMemo(() => {
    if (filter === "All") return homeFeaturedSolutions;
    if (filter === "Retail") {
      return homeFeaturedSolutions.filter(
        (s) => s.category === "Retail & Warehouse" || s.category === "Retail Operations",
      );
    }
    if (filter === "Operations & People") {
      return homeFeaturedSolutions.filter(
        (s) =>
          s.category === "Core Operations" ||
          s.category === "People & Payroll" ||
          s.category === "Enterprise & Multi-Unit",
      );
    }
    if (filter === "Client & Booking") {
      return homeFeaturedSolutions.filter(
        (s) => s.category === "Service Businesses" || s.category === "Client Pipeline",
      );
    }
    return homeFeaturedSolutions.filter((s) => s.category === filter);
  }, [filter]);

  const quickGroups = ["All", "Education", "Retail", "Operations & People", "Client & Booking"];
  void filterCategories;

  useGsapMotion(scopeRef, ({ gsap }) => {
    gsap.from("[data-sol-card]", {
      y: 22,
      opacity: 0,
      stagger: 0.06,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "[data-sol-grid]",
        start: "top 82%",
        once: true,
      },
    });
  });

  return (
    <section ref={scopeRef} className="section-y bg-white" id="solutions">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Business Solutions"
            title="Software architectures engineered for real operational problems."
            subtitle="Representative business management systems we custom-design and develop around client requirements."
          />
          <div className="shrink-0">
            <CTAButton href="/solutions" variant="primary" size="default">
              Explore all solutions
            </CTAButton>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="border-line bg-surface-alt flex items-start gap-3 rounded-xl border px-4 py-3 text-sm text-body">
            <Info className="text-forest-700 mt-0.5 size-4 shrink-0" aria-hidden />
            <p>
              <strong className="text-graphite-950">Tailored engineering, not off-the-shelf boxes:</strong>{" "}
              Every system is customized around your specific rules and workflows.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter business solutions"
            className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto pb-1"
          >
            {quickGroups.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setFilter(g)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors",
                  filter === g
                    ? "border-forest-700/25 bg-lime-400 text-dark-950"
                    : "border-line bg-white text-body hover:border-forest-700/40 hover:text-graphite-950",
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div
          data-sol-grid
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleSolutions.map((sol) => (
            <Link
              key={sol.name}
              data-sol-card
              href={sol.href}
              className="group border-line hover:border-forest-700/45 flex h-full flex-col justify-between rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="bg-surface-alt text-graphite-950 border-line group-hover:bg-lime-50 group-hover:text-forest-700 group-hover:border-forest-700/30 grid size-10 place-items-center rounded-xl border transition-colors">
                    <Icon name={sol.icon} className="size-5" />
                  </span>
                  <span className="text-muted-ink text-[11px] font-bold tracking-wider uppercase">
                    {sol.category}
                  </span>
                </div>
                <h3 className="font-display text-graphite-950 mt-5 text-lg font-bold tracking-tight">
                  {sol.name}
                </h3>
                <p className="text-body mt-2 text-sm leading-relaxed">{sol.problem}</p>
              </div>

              <span className="text-graphite-950 group-hover:text-forest-700 mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase transition-colors">
                See architecture
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
