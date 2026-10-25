"use client";

import { clsx } from "clsx";
import { useId } from "react";

type Option = { value: string; label: string; count?: number };

/** Accessible single-select filter (radio group rendered as chips). */
export function FilterChips({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <fieldset className={clsx("min-w-0", className)}>
      <legend className="text-muted mb-2.5 text-xs font-semibold tracking-[0.16em] uppercase">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label key={o.value} className="cursor-pointer">
              <input type="radio" name={id} value={o.value} checked={checked} onChange={() => onChange(o.value)} className="peer sr-only" />
              <span
                className={clsx(
                  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all duration-200",
                  "peer-focus-visible:ring-purple/25 peer-focus-visible:ring-4",
                  checked ? "border-navy bg-navy text-white" : "border-navy/15 text-navy hover:border-navy/35 bg-white",
                )}
              >
                {o.label}
                {o.count != null && (
                  <span className={clsx("rounded-full px-1.5 text-xs", checked ? "bg-white/15" : "bg-navy/[0.06] text-muted")}>
                    {o.count}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Polite live region announcing how many results a filter produced. */
export function ResultCount({ count, noun }: { count: number; noun: string }) {
  return (
    <p className="text-muted text-sm" aria-live="polite">
      Showing {count} {noun}
      {count === 1 ? "" : "s"}
    </p>
  );
}
