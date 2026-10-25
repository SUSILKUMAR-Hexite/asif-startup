import { clsx } from "clsx";
import { Info } from "lucide-react";
import type { ReactNode } from "react";
import type { Tint } from "@/content/types";

export const tintClass: Record<Tint, string> = {
  blue: "bg-tint-blue",
  peach: "bg-tint-peach",
  mint: "bg-tint-mint",
  lavender: "bg-tint-lavender",
};

/** Gradient line icon in a soft tinted rounded tile. */
export function IconTile({ children, tint = "lavender", className }: { children: ReactNode; tint?: Tint; className?: string }) {
  return (
    <span
      className={clsx(
        "ring-navy/5 inline-flex size-12 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset",
        tintClass[tint],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Card({ children, className, as: Cmp = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" | "li" }) {
  return <Cmp className={clsx("border-line shadow-card rounded-[var(--radius-card)] border bg-white", className)}>{children}</Cmp>;
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx("bg-navy/[0.05] text-navy inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium", className)}
    >
      {children}
    </span>
  );
}

/** Badge shown on demo entries so they can never be mistaken for real content. */
export function SampleBadge({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        "border-orange-deep/50 bg-tint-peach text-orange-deep inline-flex items-center rounded-full border border-dashed px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wider uppercase",
        className,
      )}
    >
      Sample content
    </span>
  );
}

/** Notice for content that is still to be supplied by ASIF. */
export function PendingNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={clsx(
        "border-navy/15 bg-canvas text-muted flex items-start gap-2 rounded-xl border border-dashed px-4 py-3 text-sm",
        className,
      )}
    >
      <Info aria-hidden="true" className="text-purple mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function EmptyState({
  icon,
  title,
  children,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "border-navy/15 relative overflow-hidden rounded-[var(--radius-card-lg)] border border-dashed bg-white px-6 py-12 text-center sm:px-10",
        className,
      )}
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-lg">
        {icon && <div className="mx-auto mb-4 flex justify-center">{icon}</div>}
        <h3 className="text-xl">{title}</h3>
        {children && <div className="text-body mt-2">{children}</div>}
        {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
      </div>
    </div>
  );
}
