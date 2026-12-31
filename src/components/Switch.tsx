import { Switch as HeadlessSwitch } from "@headlessui/react";
import { cn } from "@/lib/cn";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export const Switch = ({ checked, onChange, label }: SwitchProps) => (
  <HeadlessSwitch
    checked={checked}
    onChange={onChange}
    aria-label={label}
    className={cn(
      "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors",
      checked ? "border-accent bg-accent" : "border-line-strong bg-surface-raised"
    )}
  >
    <span
      aria-hidden
      className={cn(
        "inline-block h-5 w-5 rounded-full transition-transform",
        checked ? "translate-x-6 bg-accent-fg" : "translate-x-1 bg-fg-muted"
      )}
    />
  </HeadlessSwitch>
);
