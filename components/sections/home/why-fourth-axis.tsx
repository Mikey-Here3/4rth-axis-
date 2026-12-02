"use client";

import { useRef } from "react";
import { whyFourthAxis } from "@/config/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Icon } from "@/components/shared/icon";
import { useGsapMotion } from "@/lib/gsap";

/** Section 7: Why 4RTH AXIS — GSAP ScrollTrigger scrubbed axis rail & staggered differentiators. */
export function WhyFourthAxis() {
  const scopeRef = useRef<HTMLElement>(null);

  useGsapMotion(scopeRef, ({ gsap }) => {
    gsap.fromTo(
      "[data-axis-bar]",
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-why-grid]",
          start: "top 75%",
          end: "bottom 70%",
          scrub: 0.5,
        },
      },
    );

    gsap.from("[data-why-card]", {
      y: 22,
      opacity: 0,
      stagger: 0.08,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "[data-why-grid]",
        start: "top 82%",
        once: true,
      },
    });
  });

  return (
    <section ref={scopeRef} className="section-y bg-white" id="why-4rth-axis">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeading
              align="left"
              eyebrow={whyFourthAxis.eyebrow}
              title={whyFourthAxis.title}
              subtitle={whyFourthAxis.subtitle}
            />
            <div className="bg-dark-950 mt-8 rounded-2xl border border-white/10 p-6 text-white shadow-[var(--shadow-lift)]">
              <p className="text-xs font-bold tracking-[0.12em] text-lime-400 uppercase">
                Core Positioning
              </p>
              <p className="font-display mt-2 text-lg font-bold leading-snug text-white">
                &ldquo;Intelligent Systems. Real Business Impact.&rdquo;
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Technology that works quietly and dependably around your operations — without
                unnecessary complexity.
              </p>
              <div className="mt-5">
                <div className="flex justify-between text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  <span>Axis Alignment</span>
                  <span className="text-lime-400">01 -&gt; 06</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    data-axis-bar
                    className="bg-gradient-brand h-full w-full origin-left rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div data-why-grid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {whyFourthAxis.differentiators.map((item, idx) => (
              <div
                key={item.id}
                data-why-card
                className="border-line bg-surface-alt hover:border-forest-700/40 flex h-full flex-col rounded-2xl border p-6 transition-all duration-200 hover:bg-white hover:shadow-[var(--shadow-lift)]"
              >
                <div className="flex items-center justify-between">
                  <span className="border-line text-forest-700 grid size-11 place-items-center rounded-xl border bg-white shadow-2xs">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <span className="font-display text-muted-ink text-xs font-bold">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-graphite-950 mt-5 text-lg font-bold">
                  {item.title}
                </h3>
                <p className="text-body mt-2 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
