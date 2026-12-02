import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { GridPattern } from "@/components/magicui/grid-pattern";
import { BlurFade } from "@/components/magicui/blur-fade";
import { JsonLd } from "./json-ld";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Clean corporate inner-page hero with breadcrumbs, eyebrow, title, and actions. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  breadcrumbs = [],
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  breadcrumbs?: { label: string; href: string }[];
  align?: "center" | "left";
  className?: string;
}) {
  const crumbs = [{ label: "Home", href: "/" }, ...breadcrumbs];

  return (
    <section
      className={cn(
        "border-line bg-surface-alt relative isolate overflow-hidden border-b pt-14 pb-14 sm:pt-18 sm:pb-16 lg:pt-20 lg:pb-20",
        className,
      )}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${siteConfig.url}${c.href}`,
          })),
        }}
      />
      <GridPattern className="[mask-image:radial-gradient(ellipse_75%_80%_at_50%_0%,black,transparent)] opacity-60" />

      <div
        className={cn(
          "container-page relative flex flex-col",
          align === "center" ? "items-center text-center" : "items-start text-left",
        )}
      >
        {breadcrumbs.length > 0 && (
          <BlurFade>
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="text-muted-ink flex flex-wrap items-center gap-1 text-sm">
                {crumbs.map((c, i) => (
                  <li key={c.href} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                    {i === crumbs.length - 1 ? (
                      <span aria-current="page" className="text-graphite-950 font-medium">
                        {c.label}
                      </span>
                    ) : (
                      <Link href={c.href} className="transition-colors hover:text-forest-700">
                        {c.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </BlurFade>
        )}

        {eyebrow && (
          <BlurFade>
            <p className="eyebrow border-line inline-flex items-center gap-2 rounded-lg border bg-white px-3 py-1.5 shadow-[var(--shadow-soft)]">
              <span className="size-1.5 rounded-full bg-forest-700" aria-hidden />
              {eyebrow}
            </p>
          </BlurFade>
        )}

        <BlurFade delay={0.05}>
          <h1
            className={cn(
              "text-h1 text-graphite-950 mt-5 max-w-4xl font-bold [&_em]:not-italic [&_em]:text-forest-700",
              align === "center" && "mx-auto",
            )}
          >
            {title}
          </h1>
        </BlurFade>

        {subtitle && (
          <BlurFade delay={0.1}>
            <p
              className={cn(
                "text-lead text-body mt-5 max-w-[64ch]",
                align === "center" && "mx-auto",
              )}
            >
              {subtitle}
            </p>
          </BlurFade>
        )}

        {children && (
          <BlurFade delay={0.14} className="mt-8 w-full">
            {children}
          </BlurFade>
        )}
      </div>
    </section>
  );
}
