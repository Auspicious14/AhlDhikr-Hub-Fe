import React from "react";
import { cn } from "@/lib/cn";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

/** A toggleable filter pill. */
export const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(
  ({ selected = false, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors disabled:opacity-50",
        selected
          ? "border-accent bg-accent text-accent-fg"
          : "border-line bg-surface text-fg-muted hover:border-accent/60 hover:text-fg",
        className
      )}
      {...props}
    />
  )
);
Chip.displayName = "Chip";
