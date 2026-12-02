import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * 4RTH AXIS geometric SVG mark — Graphite (#17212B), Forest Green (#1F6B45) & Electric Lime (#B7F34A).
 */
export function BrandMark({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const primary = tone === "light" ? "#FFFFFF" : "#17212B";
  const diagonal = tone === "light" ? "#84D958" : "#1F6B45";
  const lime = "#B7F34A";
  const muted = tone === "light" ? "rgba(255,255,255,0.25)" : "rgba(23,33,43,0.16)";

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("size-9 shrink-0", className)}
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="9"
        stroke={muted}
        strokeWidth="1.5"
      />
      <path d="M20 7V15M20 25V33M7 20H15M25 20H33" stroke={primary} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M10.5 14.5V10.5H14.5M29.5 25.5V29.5H25.5"
        stroke={primary}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 27L27 13" stroke={diagonal} strokeWidth="2.5" strokeLinecap="round" />
      <rect
        x="16.5"
        y="16.5"
        width="7"
        height="7"
        rx="2"
        fill={lime}
        stroke={tone === "dark" ? "#17212B" : "#111A20"}
        strokeWidth="1.1"
      />
    </svg>
  );
}

/** 4RTH AXIS brand logo lockup — architectural SVG mark + wordmark. */
export function Logo({
  className,
  tone = "dark",
  showWordmark = true,
}: {
  className?: string;
  tone?: "dark" | "light";
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex items-center gap-2.5 rounded-lg", className)}
    >
      <BrandMark
        tone={tone}
        className="transition-transform duration-300 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.1875rem] font-extrabold tracking-[0.04em]",
              tone === "dark" ? "text-graphite-950" : "text-white",
            )}
          >
            4RTH <span className={tone === "dark" ? "text-forest-700" : "text-lime-400"}>AXIS</span>
          </span>
          <span
            className={cn(
              "mt-0.5 text-[0.625rem] font-semibold tracking-[0.16em] uppercase",
              tone === "dark" ? "text-muted-ink" : "text-white/60",
            )}
          >
            Digital Systems
          </span>
        </span>
      )}
    </Link>
  );
}
