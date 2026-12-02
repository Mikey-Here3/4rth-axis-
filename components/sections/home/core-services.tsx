"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTAButton } from "@/components/shared/cta-button";
import { Icon } from "@/components/shared/icon";
import { useGsapMotion } from "@/lib/gsap";

function ServicePreview({ slug }: { slug: string }) {
  if (slug === "web-application-development") {
    return (
      <div className="border-line rounded-xl border bg-white p-3.5 shadow-[var(--shadow-soft)]">
        <div className="border-line text-graphite-950 flex items-center justify-between border-b pb-2 text-[11px] font-semibold">
          <span>Operational Web Portal</span>
          <span className="bg-lime-50 text-forest-700 rounded px-2 py-0.5 text-[10px]">
            Role-Based Access
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Admin Console", "Client Portal", "Booking Flow"].map((label) => (
            <div
              key={label}
              className="bg-surface-alt border-line text-body rounded-lg border px-2.5 py-2 text-[11px] font-medium"
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (slug === "mobile-application-development") {
    return (
      <div className="border-line rounded-xl border bg-white p-3.5 shadow-[var(--shadow-soft)]">
        <div className="border-line text-graphite-950 flex items-center justify-between border-b pb-2 text-[11px] font-semibold">
          <span>Android &amp; iOS Sync</span>
          <span className="bg-lime-50 text-forest-700 rounded px-2 py-0.5 text-[10px]">
            Real-Time API
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="bg-surface-alt border-line rounded-lg border p-2.5 text-[11px]">
            <p className="text-graphite-950 font-semibold">Staff / Provider App</p>
            <p className="text-muted-ink mt-0.5 text-[10px]">Check-ins &amp; job updates</p>
          </div>
          <div className="bg-surface-alt border-line rounded-lg border p-2.5 text-[11px]">
            <p className="text-graphite-950 font-semibold">Customer App</p>
            <p className="text-muted-ink mt-0.5 text-[10px]">Orders, bookings &amp; alerts</p>
          </div>
        </div>
      </div>
    );
  }
  if (slug === "business-management-systems") {
    return (
      <div className="flex flex-wrap gap-1.5 pt-1">
        {["School & Institute", "Inventory", "POS", "ERP / CRM", "HR & Billing"].map((m) => (
          <span
            key={m}
            className="border-line text-graphite-950 rounded-lg border bg-white px-2.5 py-1.5 text-xs font-semibold shadow-2xs"
          >
            {m}
          </span>
        ))}
      </div>
    );
  }
  if (slug === "custom-software-development") {
    return (
      <div className="bg-dark-950 rounded-xl border border-white/10 p-3.5 text-[11px] text-white">
        <div className="flex items-center justify-between text-slate-400">
          <span className="font-mono">workflow.pipeline</span>
          <span className="font-semibold text-lime-400">Custom Logic</span>
        </div>
        <p className="mt-2 font-mono text-[11px] text-slate-200">
          Intake -&gt; Validation -&gt; Approval -&gt; Database Sync
        </p>
      </div>
    );
  }
  return (
    <div className="border-line flex items-center justify-between gap-3 rounded-xl border bg-white px-3.5 py-3 shadow-[var(--shadow-soft)]">
      <div>
        <p className="text-graphite-950 text-xs font-semibold">Design System &amp; Prototypes</p>
        <p className="text-muted-ink text-[11px]">Research · Dashboards · UI Code</p>
      </div>
      <div className="flex gap-1.5">
        {["#17212B", "#1F6B45", "#B7F34A"].map((c) => (
          <span
            key={c}
            className="border-line size-5 rounded-md border"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  );
}

/** Section 4: Differentiated showcase of the 5 Core Engineering Services with GSAP ScrollTrigger stagger. */
export function CoreServices() {
  const scopeRef = useRef<HTMLElement>(null);
  const topTwo = services.slice(0, 2);
  const bottomThree = services.slice(2);

  useGsapMotion(scopeRef, ({ gsap }) => {
    gsap.from("[data-service-row-1]", {
      y: 28,
      opacity: 0,
      stagger: 0.12,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "[data-services-top]",
        start: "top 82%",
        once: true,
      },
    });

    gsap.from("[data-service-row-2]", {
      y: 24,
      opacity: 0,
      stagger: 0.1,
      duration: 0.55,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "[data-services-bottom]",
        start: "top 84%",
        once: true,
      },
    });
  });

  return (
    <section ref={scopeRef} className="section-y bg-surface-alt border-line border-y" id="services">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Core Services"
            title="Software, applications & systems engineered for daily execution."
            subtitle="4RTH AXIS focuses exclusively on software development, application development, and tailored digital solutions."
          />
          <div className="shrink-0">
            <CTAButton href="/services" variant="secondary" size="default">
              Explore all services
            </CTAButton>
          </div>
        </div>

        {/* Row 1: Web & Mobile Application Pillars */}
        <div data-services-top className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {topTwo.map((s) => (
            <Link
              key={s.slug}
              data-service-row-1
              href={`/services/${s.slug}`}
              className="group border-line hover:border-forest-700/40 flex h-full flex-col justify-between rounded-2xl border bg-white p-7 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="bg-dark-950 grid size-12 place-items-center rounded-xl text-lime-400">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="font-display text-muted-ink text-xs font-bold tracking-[0.14em] uppercase">
                    Service {s.code}
                  </span>
                </div>
                <h3 className="text-h3 text-graphite-950 mt-6 font-bold">{s.title}</h3>
                <p className="text-forest-700 mt-1.5 text-sm font-semibold">{s.tagline}</p>
                <p className="text-body mt-3 leading-relaxed">{s.short}</p>

                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {s.useCases.slice(0, 4).map((u) => (
                    <li key={u} className="text-ink flex items-center gap-2 text-xs font-medium">
                      <Check className="text-forest-700 size-3.5 shrink-0" aria-hidden />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="bg-surface-alt border-line rounded-xl border p-3.5">
                  <ServicePreview slug={s.slug} />
                </div>
                <span className="text-graphite-950 group-hover:text-forest-700 mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors">
                  Explore {s.title}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Row 2: Management Systems, Custom Software & Product Engineering */}
        <div data-services-bottom className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {bottomThree.map((s) => (
            <Link
              key={s.slug}
              data-service-row-2
              href={`/services/${s.slug}`}
              className="group border-line hover:border-forest-700/40 flex h-full flex-col justify-between rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="border-line bg-surface-alt text-graphite-950 group-hover:border-forest-700/40 group-hover:bg-lime-50 group-hover:text-forest-700 grid size-11 place-items-center rounded-xl border transition-colors">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="font-display text-muted-ink text-xs font-bold tracking-[0.14em] uppercase">
                    Service {s.code}
                  </span>
                </div>
                <h3 className="text-graphite-950 mt-5 text-xl font-bold">{s.title}</h3>
                <p className="text-body mt-2.5 text-sm leading-relaxed">{s.short}</p>
              </div>

              <div className="mt-5">
                <div className="bg-surface-alt border-line rounded-xl border p-3">
                  <ServicePreview slug={s.slug} />
                </div>
                <span className="text-graphite-950 group-hover:text-forest-700 mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors">
                  View details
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
