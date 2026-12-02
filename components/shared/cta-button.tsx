import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "./magnetic";
import { cn } from "@/lib/utils";

/**
 * CTAButton — unified action trigger across 4RTH AXIS pages.
 */
type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark" | "inverse" | "inverse-outline";
  size?: "sm" | "default" | "lg";
  magnetic?: boolean;
  arrow?: boolean;
  className?: string;
};

function Arrow() {
  return (
    <span aria-hidden className="relative inline-flex size-4 overflow-hidden">
      <ArrowRight className="absolute size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-4" />
      <ArrowRight className="absolute size-4 -translate-x-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0" />
    </span>
  );
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "lg",
  magnetic = false,
  arrow = true,
  className,
}: CTAButtonProps) {
  const mappedVariant =
    variant === "primary"
      ? "accent"
      : variant === "secondary"
        ? "outline"
        : variant === "dark"
          ? "default"
          : variant;

  const inner = (
    <Button asChild size={size} variant={mappedVariant} className={cn(className)}>
      <Link href={href}>
        {children}
        {arrow && <Arrow />}
      </Link>
    </Button>
  );

  return magnetic ? <Magnetic>{inner}</Magnetic> : inner;
}
