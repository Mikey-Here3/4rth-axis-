"use client";

import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { ctas, hero } from "@/config/site";
import { CTAButton } from "@/components/shared/cta-button";
import { useGsapMotion } from "@/lib/gsap";
import { HeroSystemsBlueprint } from "./hero-systems-blueprint";

/**
 * 4RTH AXIS Home Hero — Dark architectural stage (#111A20) with GSAP entrance timeline and ScrollTrigger depth scrub.
 */
export function Hero() {
  const scopeRef = useRef<HTMLElement>(null);

  useGsapMotion(scopeRef, ({ gsap, isMobile }) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from("[data-hero-eyebrow]", { y: 14, opacity: 0, duration: 0.45 })
      .from("[data-hero-title]", { y: 22, opacity: 0, duration: 0.55 }, "-=0.25")
      .from("[data-hero-sub]", { y: 16, opacity: 0, duration: 0.45 }, "-=0.3")
      .from("[data-hero-actions]", { y: 14, opacity: 0, duration: 0.4 }, "-=0.25")
      .from("[data-hero-pillars] li", { y: 10, opacity: 0, stagger: 0.07, duration: 0.35 }, "-=0.2")
      .from("[data-hero-blueprint]", { y: 28, opacity: 0, scale: 0.985, duration: 0.65 }, "-=0.3");

    if (!isMobile) {
      gsap.to("[data-hero-grid]", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to("[data-hero-blueprint]", {
        y: -16,
        ease: "none",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }
  });

  return (
    <section
      ref={scopeRef}
      className="bg-dark-950 relative isolate overflow-hidden border-b border-white/10 pt-14 pb-20 text-white sm:pt-18 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Architectural coordinate grid */}
      <div
        data-hero-grid
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-lime-400/55 to-transparent"
      />

      <div className="container-page relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">


          <h1
            data-hero-title
            className="text-display mt-6 font-bold tracking-[-0.03em] !text-white"
          >
            Transforming Business Operations Through{" "}
            <span className="text-gradient-brand">Intelligent Digital Systems.</span>
          </h1>

          <p data-hero-sub className="text-lead mt-5 max-w-[64ch] text-slate-300">
            {hero.subtitle}
          </p>

          <div
            data-hero-actions
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <CTAButton href={ctas.heroPrimary.href} magnetic>
              {ctas.heroPrimary.label}
            </CTAButton>
            <CTAButton href={ctas.heroSecondary.href} variant="inverse-outline" arrow={false}>
              {ctas.heroSecondary.label}
            </CTAButton>
          </div>

          <ul
            data-hero-pillars
            className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs font-semibold text-slate-300 sm:text-sm"
          >
            {hero.pillars.map((pillar) => (
              <li key={pillar} className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-lime-400" aria-hidden />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>

        <div data-hero-blueprint className="mx-auto mt-12 max-w-5xl sm:mt-14">
          <HeroSystemsBlueprint />
        </div>
      </div>
    </section>
  );
}
