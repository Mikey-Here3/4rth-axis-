"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

let registered = false;

export function ensureGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/**
 * Runs a GSAP animation setup scoped to a container ref, automatically
 * respecting prefers-reduced-motion and reverting cleanly on unmount.
 */
export function useGsapMotion(
  scopeRef: React.RefObject<HTMLElement | null>,
  build: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; isMobile: boolean }) => void,
  deps: React.DependencyList = [],
) {
  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    ensureGsap();
    const mm = gsap.matchMedia();

    mm.add(
      {
        motionDesktop: "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        motionMobile: "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.motionMobile);
        const gsapCtx = gsap.context(() => {
          build({ gsap, ScrollTrigger, isMobile });
        }, el);

        return () => gsapCtx.revert();
      },
    );

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
