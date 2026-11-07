import { CalendarClock } from "lucide-react";
import { clsx } from "clsx";

/** One banner instead of "Dates to be announced" on every card (Part 1 #13). */
export function CalendarBanner({ className }: { className?: string }) {
  return (
    <p
      className={clsx(
        "border-purple/20 bg-tint-lavender text-navy flex items-center gap-3 rounded-2xl border px-5 py-4 font-medium",
        className,
      )}
    >
      <CalendarClock aria-hidden="true" className="icon-gradient size-5 shrink-0" />
      <span>
        <strong className="font-display font-semibold">Programme calendar coming soon.</strong> Register your interest to hear first.
      </span>
    </p>
  );
}
