import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const cardVariants = cva("rounded-card border border-line", {
  variants: {
    variant: {
      default: "bg-surface shadow-card dark:shadow-none",
      flat: "bg-surface",
      muted: "bg-surface-raised",
      interactive:
        "bg-surface shadow-card transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lift dark:shadow-none dark:hover:shadow-none",
    },
    padding: { none: "", sm: "p-4", default: "p-6", lg: "p-8" },
  },
  defaultVariants: { variant: "default", padding: "default" },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

/** A surface. To make one clickable, wrap it in a link or button. */
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, ...props }, ref) => (
    <div ref={ref} className={cn(cardVariants({ variant, padding }), className)} {...props} />
  )
);
Card.displayName = "Card";

export { Card, cardVariants };
