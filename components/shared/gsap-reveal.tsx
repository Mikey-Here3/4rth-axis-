"use client";

import { useRef, type ReactNode } from "react";
import { useGsapMotion } from "@/lib/gsap";

/**
 * Animates elements marked with `[data-gsap-card]` (or direct element children when none
 * are explicitly marked) using GSAP ScrollTrigger batch choreography.
 */
export function GsapStagger({
  children,
  className,
  stagger = 0.08,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGsapMotion(rootRef, ({ gsap, ScrollTrigger, isMobile }) => {
    const container = rootRef.current;
    if (!container) return;

    const marked = Array.from(container.querySelectorAll<HTMLElement>("[data-gsap-card]"));
    const targets = marked.length > 0 ? marked : (Array.from(container.children) as HTMLElement[]);
    if (targets.length === 0) return;

    gsap.set(targets, { y: isMobile ? Math.min(18, y) : y, opacity: 0 });

    ScrollTrigger.batch(targets, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      },
    });
  });

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
