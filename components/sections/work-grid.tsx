"use client";

import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  conceptDomains,
  conceptServices,
  solutionConcepts,
} from "@/content/concepts";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Filterable grid of Illustrative Solution Concepts. */
export function WorkGrid() {
  const [domain, setDomain] = useState("All");
  const [service, setService] = useState("All");

  const items = useMemo(
    () =>
      solutionConcepts.filter(
        (c) =>
          (domain === "All" || c.domain === domain) &&
          (service === "All" || c.services.includes(service)),
      ),
    [domain, service],
  );

  return (
    <div>
      <div className="border-line flex flex-col gap-4 rounded-2xl border bg-white p-3 shadow-[var(--shadow-soft)] lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter by domain"
          className="no-scrollbar flex gap-1.5 overflow-x-auto"
        >
          {conceptDomains.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDomain(d)}
              aria-pressed={domain === d}
              className="relative inline-flex min-h-10 shrink-0 items-center rounded-lg px-4 text-sm font-semibold"
            >
              {domain === d && (
                <motion.span
                  layoutId="domain-pill"
                  className="bg-lime-400 border border-forest-700/20 absolute inset-0 rounded-lg"
                  transition={{ duration: 0.3, ease: EASE }}
                />
              )}
              <span
                className={cn(
                  "relative font-semibold transition-colors duration-200",
                  domain === d ? "text-dark-950" : "text-body hover:text-graphite-950",
                )}
              >
                {d}
              </span>
            </button>
          ))}
        </div>

        <label className="text-muted-ink flex items-center gap-2 px-2 text-sm">
          <span className="shrink-0 font-medium">Service</span>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="border-line bg-surface-alt text-graphite-950 h-10 min-w-0 rounded-lg border px-3 text-sm font-medium outline-none focus-visible:border-forest-700"
          >
            {conceptServices.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="text-muted-ink mt-5 text-sm" aria-live="polite">
        Showing {items.length} illustrative {items.length === 1 ? "concept" : "concepts"}
      </p>

      <motion.div layout className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {items.map((concept) => (
            <motion.div
              key={concept.slug}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <Link
                href={`/work/${concept.slug}`}
                className="group border-line flex h-full flex-col justify-between rounded-2xl border bg-surface-alt p-6 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-graphite-950/35 hover:bg-white hover:shadow-[var(--shadow-lift)] sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-forest-700/25 bg-lime-50 px-2.5 py-1 text-[11px] font-bold tracking-wider text-forest-700 uppercase">
                      <Layers className="size-3.5" aria-hidden />
                      {concept.badge}
                    </span>
                    <span className="font-display text-muted-ink text-xs font-bold tracking-wider uppercase">
                      {concept.domain}
                    </span>
                  </div>

                  <h2 className="text-h3 text-graphite-950 mt-5 font-bold">{concept.name}</h2>
                  <p className="text-body mt-2 text-sm leading-relaxed">{concept.summary}</p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {concept.modules.map((mod) => (
                      <div key={mod.title} className="border-line rounded-xl border bg-white p-3">
                        <p className="text-graphite-950 text-xs font-bold">{mod.title}</p>
                        <p className="text-muted-ink mt-0.5 line-clamp-2 text-[11px]">
                          {mod.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-line mt-6 flex items-center justify-between border-t pt-4">
                  <span className="text-muted-ink text-xs font-medium">{concept.audience}</span>
                  <span className="text-graphite-950 inline-flex shrink-0 items-center gap-1 text-sm font-semibold group-hover:text-forest-700">
                    Inspect blueprint
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {items.length === 0 && (
        <div className="border-line mt-6 rounded-2xl border border-dashed p-10 text-center">
          <p className="font-display text-graphite-950 text-lg font-semibold">
            No illustrative concepts match those filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setDomain("All");
              setService("All");
            }}
            className="text-graphite-950 mt-3 text-sm font-semibold hover:text-forest-700"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
