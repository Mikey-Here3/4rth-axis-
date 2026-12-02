import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

/** Reusable corporate service card with subtle elevation and structured metadata. */
export function ServiceCard({ service, className }: { service: Service; className?: string }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group border-line flex h-full flex-col rounded-2xl border bg-white p-7 shadow-[var(--shadow-soft)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-graphite-950/30 hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="border-line bg-surface-alt text-graphite-950 grid size-12 place-items-center rounded-xl border transition-colors duration-200 group-hover:border-forest-700/40 group-hover:bg-lime-50 group-hover:text-forest-700">
          <Icon name={service.icon} className="size-5" />
        </span>
        <span className="font-display text-muted-ink text-xs font-bold tracking-[0.14em] uppercase">
          Service {service.code}
        </span>
      </div>

      <h3 className="text-h3 text-graphite-950 mt-6 font-bold">{service.title}</h3>
      <p className="mt-1.5 text-sm font-semibold text-forest-700">{service.tagline}</p>
      <p className="text-body mt-3 flex-1 text-[0.9375rem] leading-relaxed">{service.short}</p>

      <div className="border-line mt-6 flex items-center justify-between border-t pt-4">
        <span className="text-graphite-950 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:text-forest-700">
          Explore service
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden
          />
        </span>
        <span className="text-muted-ink text-xs">{service.useCases.length} capabilities</span>
      </div>
    </Link>
  );
}
