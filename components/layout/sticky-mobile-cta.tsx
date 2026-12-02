"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ctas } from "@/config/site";
import { EASE } from "@/lib/motion";

/** Sticky mobile CTA shown after scrolling past the hero on public pages. */
const HIDE_ON = ["/contact", "/admin"];

export function StickyMobileCta() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 680));

  if (HIDE_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 72, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-x-4 bottom-4 z-40 sm:hidden"
        >
          <Link
            href={ctas.nav.href}
            className="text-dark-950 flex h-12 items-center justify-center gap-2 rounded-xl bg-lime-400 text-sm font-bold shadow-[var(--shadow-glow-lime)]"
          >
            {ctas.nav.label}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
