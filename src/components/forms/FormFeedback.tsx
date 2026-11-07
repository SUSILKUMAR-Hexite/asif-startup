"use client";

import { m } from "framer-motion";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { EASE } from "@/components/ui/motion";

/** Success message for every form (Website Copy v2.0, Part 5). */
export const SUCCESS_MESSAGE = "Thank you. Your submission has reached the ASIF team. We will get back to you soon.";

export function FormError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="border-magenta/30 text-magenta-deep flex items-start gap-3 rounded-xl border bg-[#fff0f5] px-4 py-3 text-sm"
    >
      <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

/** Confirmation panel — receives focus so screen readers announce it. */
export function FormSuccess({
  title,
  message,
  reference,
  children,
  compact,
}: {
  title: string;
  message: ReactNode;
  reference?: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <m.div
      ref={ref}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={
        compact
          ? "outline-none"
          : "border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-8 text-center outline-none sm:p-12"
      }
    >
      <span
        className={
          compact
            ? "text-navy inline-flex items-center gap-2 font-semibold"
            : "bg-tint-mint mx-auto flex size-16 items-center justify-center rounded-full"
        }
      >
        <CheckCircle2 aria-hidden="true" className={compact ? "size-5 text-[#0f8a5f]" : "size-8 text-[#0f8a5f]"} />
        {compact && title}
      </span>
      {!compact && <h2 className="mt-6 text-2xl sm:text-3xl">{title}</h2>}
      <div className={compact ? "mt-1 text-sm" : "text-body mx-auto mt-3 max-w-md"}>{message}</div>
      {reference && reference !== "RECEIVED" && (
        <p className={compact ? "mt-1 text-sm" : "bg-canvas mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"}>
          Reference: <strong className="text-navy font-mono">{reference}</strong>
        </p>
      )}
      {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
    </m.div>
  );
}
