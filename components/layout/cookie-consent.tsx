"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { EASE } from "@/lib/motion";

const KEY = "4rthaxis:cookie-consent";

/** Re-open the consent banner from anywhere (e.g. footer "Cookie settings"). */
export function openCookieSettings() {
  window.dispatchEvent(new Event("4rthaxis:cookie-settings"));
}

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(!localStorage.getItem(KEY)), 1200);
    const open = () => setShow(true);
    window.addEventListener("4rthaxis:cookie-settings", open);
    return () => {
      clearTimeout(t);
      window.removeEventListener("4rthaxis:cookie-settings", open);
    };
  }, []);

  const choose = (v: "all" | "essential") => {
    localStorage.setItem(KEY, v);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="border-line fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md rounded-2xl border bg-white p-5 shadow-[var(--shadow-float)] sm:inset-x-auto sm:bottom-5 sm:left-5"
        >
          <div className="flex gap-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-lime-50 text-forest-700">
              <Cookie className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-display text-ink text-base font-semibold">Privacy & preferences</p>
              <p className="text-muted-ink mt-1 text-sm leading-relaxed">
                We use essential cookies and browser storage to keep this site reliable. Read our{" "}
                <Link
                  href="/cookie-policy"
                  className="text-graphite-950 underline underline-offset-2 hover:text-forest-700"
                >
                  cookie policy
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-2 sm:pl-13">
            <Button size="sm" onClick={() => choose("all")} className="flex-1 sm:flex-none">
              Accept all
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => choose("essential")}
              className="flex-1 sm:flex-none"
            >
              Essential only
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
