"use client";

import { useRef } from "react";
import { ShieldCheck, Workflow } from "lucide-react";
import { ctas, finalCta } from "@/config/site";
import { CTAButton } from "@/components/shared/cta-button";
import { useGsapMotion } from "@/lib/gsap";

/** Dark Graphite final CTA band (#111A20) aligned with 4RTH AXIS Ivory & Electric Lime aesthetic. */
export function FinalCta({
  eyebrow = finalCta.eyebrow,
  title = finalCta.title,
  text = finalCta.text,
  ctaLabel = ctas.final.label,
  ctaHref = ctas.final.href,
  tone = "white",
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  ctaLabel?: string;
  ctaHref?: string;
  tone?: "white" | "alt";
}) {
  const rootRef = useRef<HTMLElement>(null);

  useGsapMotion(rootRef, ({ gsap }) => {
    gsap.from("[data-cta-card]", {
      y: 30,
      scale: 0.985,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "[data-cta-card]",
        start: "top 88%",
        once: true,
      },
    });
    gsap.from("[data-cta-item]", {
      y: 16,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "[data-cta-card]",
        start: "top 84%",
        once: true,
      },
    });
  });

  return (
    <section
      ref={rootRef}
      className={`px-3 py-8 sm:px-4 sm:py-10 ${tone === "alt" ? "bg-surface-alt" : "bg-white"}`}
    >
      <div className="container-page px-0">
        <div
          data-cta-card
          className="bg-dark-950 border-white/15 relative isolate overflow-hidden rounded-2xl border px-6 py-16 text-center shadow-[var(--shadow-float)] sm:px-12 sm:py-20 lg:py-24"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#1F6B45,#B7F34A,#1F6B45)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[440px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(183,243,74,0.16),transparent)] blur-2xl"
          />
          <div className="relative mx-auto max-w-3xl">
            <p data-cta-item className="eyebrow !text-lime-400">
              {eyebrow}
            </p>
            <h2 data-cta-item className="text-h1 mt-4 font-bold !text-white">
              {title}
            </h2>
            <p data-cta-item className="text-lead mx-auto mt-5 max-w-[56ch] text-white/80">
              {text}
            </p>
            <div
              data-cta-item
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <CTAButton href={ctaHref}>{ctaLabel}</CTAButton>
              <CTAButton href="/solutions" variant="inverse-outline" arrow={false}>
                Explore Solutions
              </CTAButton>
            </div>
            <div
              data-cta-item
              className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-sm text-white/70"
            >
              <span className="inline-flex items-center gap-2">
                <Workflow className="size-4 text-lime-400" aria-hidden /> Tailored around your workflows
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-lime-400" aria-hidden /> NDA available on request
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
