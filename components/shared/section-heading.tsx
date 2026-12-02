import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { BlurFade } from "@/components/magicui/blur-fade";

/** Eyebrow + title + subtitle with crisp corporate typographic hierarchy. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  tone = "dark",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3.5",
        align === "center" ? "mx-auto items-center text-center" : "items-start",
        "max-w-3xl",
        className,
      )}
    >
      {eyebrow && (
        <BlurFade>
          <p
            className={cn(
              "eyebrow inline-flex items-center gap-2",
              tone === "light" && "!text-lime-400",
            )}
          >
            <span aria-hidden className="h-0.5 w-4 rounded-full bg-current" />
            {eyebrow}
          </p>
        </BlurFade>
      )}
      <BlurFade delay={0.05}>
        <Tag
          className={cn(
            Tag === "h1" ? "text-h1" : "text-h2",
            "font-bold [&_em]:not-italic [&_em]:text-forest-700",
            tone === "light" ? "!text-white [&_em]:!text-lime-400" : "text-graphite-950",
          )}
        >
          {title}
        </Tag>
      </BlurFade>
      {subtitle && (
        <BlurFade delay={0.1}>
          <p
            className={cn(
              "text-lead max-w-[62ch]",
              tone === "light" ? "text-white/75" : "text-body",
            )}
          >
            {subtitle}
          </p>
        </BlurFade>
      )}
    </div>
  );
}
