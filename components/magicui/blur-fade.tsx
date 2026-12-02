"use client";

import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { useIsMobile } from "@/hooks/use-media";
import { motion, useInView, type Variants } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE } from "@/lib/motion";

/**
 * Scroll-triggered subtle reveal with automatic reduced-motion and mobile optimization.
 */
type BlurFadeProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  inViewMargin?: `${number}px` | `${number}px ${number}px`;
  as?: "div" | "li" | "section" | "span";
};

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.45,
  yOffset = 12,
  inViewMargin = "-40px",
  as = "div",
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: inViewMargin });
  const reduce = useSafeReducedMotion();
  const isMobile = useIsMobile();
  const [observerFallback, setObserverFallback] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setObserverFallback(true), 700);
    return () => window.clearTimeout(id);
  }, []);

  const variants: Variants = reduce
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { y: isMobile ? 6 : yOffset, opacity: 0 },
        visible: { y: 0, opacity: 1 },
      };

  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={inView || observerFallback ? "visible" : "hidden"}
      variants={variants}
      transition={{
        delay: isMobile ? 0.02 : 0.03 + delay,
        duration: isMobile ? 0.25 : duration,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
