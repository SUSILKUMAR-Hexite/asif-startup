import { clsx } from "clsx";
import type { ReactNode } from "react";

/** Small uppercase letter-spaced gradient label (PDF §6 "Section labels"). */
export function SectionLabel({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p
      className={clsx(
        "font-display inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase",
        light ? "text-white/85" : "text-brand-deep",
        className,
      )}
    >
      <span aria-hidden="true" className="bg-brand h-px w-6" />
      {children}
    </p>
  );
}

type Props = {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  light?: boolean;
  id?: string;
};

export function SectionHeading({ label, title, intro, align = "left", as: H = "h2", className, light, id }: Props) {
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {label && <SectionLabel light={light}>{label}</SectionLabel>}
      <H id={id} className={clsx("mt-4 text-[2rem] leading-[1.1] sm:text-[2.5rem] lg:text-[2.85rem]", light && "text-white")}>
        {title}
      </H>
      {intro && <div className={clsx("mt-5 text-lg leading-relaxed", light ? "text-white/80" : "text-body")}>{intro}</div>}
    </div>
  );
}

/** Gradient-highlighted words inside a heading. */
export function Highlight({ children }: { children: ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

/** Decorative handwritten note (Caveat). Only for the approved decorative phrases. */
export function ScriptNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p aria-hidden="true" className={clsx("font-script text-magenta-deep text-2xl leading-none sm:text-[1.7rem]", className)}>
      {children}
    </p>
  );
}
