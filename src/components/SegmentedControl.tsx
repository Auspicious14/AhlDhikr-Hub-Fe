import { Radio, RadioGroup } from "@headlessui/react";

interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: ReadonlyArray<{ value: T; label: string }>;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <RadioGroup
      value={value}
      onChange={onChange}
      aria-label={label}
      className="inline-flex gap-1 rounded-button border border-line bg-surface-raised p-1"
    >
      {options.map((option) => (
        <Radio
          key={option.value}
          value={option.value}
          className="cursor-pointer rounded-lg px-4 py-1.5 text-sm font-semibold text-fg-muted transition-colors hover:text-fg data-[checked]:bg-accent data-[checked]:text-accent-fg"
        >
          {option.label}
        </Radio>
      ))}
    </RadioGroup>
  );
}
