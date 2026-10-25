import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "gradient" | "navy" | "outline" | "outlineLight" | "ghost" | "white";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold font-display tracking-[-0.01em] " +
  "transition-[transform,box-shadow,background-color,color,border-color] duration-200 ease-[var(--ease-out-soft)] " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 select-none";

const variants: Record<ButtonVariant, string> = {
  gradient:
    "bg-brand-button text-white shadow-[var(--shadow-glow)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgb(229_48_122_/_0.6)]",
  navy: "bg-navy text-white hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-lift",
  outline: "border border-navy/15 bg-white text-navy hover:-translate-y-0.5 hover:border-navy/35 hover:shadow-card",
  outlineLight: "border border-white/25 bg-white/5 text-white backdrop-blur hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10",
  ghost: "text-navy hover:bg-navy/5",
  white: "bg-white text-navy hover:-translate-y-0.5 hover:shadow-lift",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

type Common = {
  variant?: ButtonVariant;
  size?: Size;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

function Inner({ arrow, icon, children }: Pick<Common, "arrow" | "icon" | "children">) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1"
          strokeWidth={2.25}
        />
      )}
    </>
  );
}

export function ButtonLink({
  href,
  variant = "gradient",
  size = "md",
  arrow = true,
  icon,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={clsx(base, variants[variant], sizes[size], className)} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function Button({
  variant = "gradient",
  size = "md",
  arrow = false,
  icon,
  className,
  children,
  type = "button",
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={clsx(base, variants[variant], sizes[size], className)} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
