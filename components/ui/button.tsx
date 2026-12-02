import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * shadcn/ui Button — tailored to the 4RTH AXIS corporate technology system.
 */
const buttonVariants = cva(
  "group/btn relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-[background-color,color,box-shadow,transform,border-color] duration-200 ease-[var(--ease-premium)] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-graphite-950 text-white shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-graphite-800 hover:shadow-[var(--shadow-lift)]",
        accent:
          "bg-lime-400 text-dark-950 shadow-[var(--shadow-glow-lime)] hover:-translate-y-0.5 hover:bg-lime-300",
        outline:
          "border border-graphite-950/20 bg-white text-graphite-950 hover:-translate-y-0.5 hover:border-forest-700 hover:text-forest-700 hover:shadow-[var(--shadow-soft)]",
        secondary: "bg-surface-subtle text-graphite-950 hover:bg-line",
        ghost: "text-graphite-950 hover:bg-surface-alt",
        link: "rounded-none px-0 text-graphite-950 underline-offset-4 hover:text-forest-700 hover:underline",
        inverse:
          "bg-white text-dark-950 hover:-translate-y-0.5 hover:bg-lime-50 hover:shadow-[var(--shadow-lift)]",
        "inverse-outline":
          "border border-white/25 bg-white/5 text-white hover:-translate-y-0.5 hover:border-lime-400 hover:bg-white/10",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        default: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-[0.9375rem]",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
