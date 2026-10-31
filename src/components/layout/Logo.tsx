import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import logo from "../../../public/brand/asif-logo.webp";
import logoWhite from "../../../public/brand/asif-logo-white.webp";

export function Logo({ variant = "color", className, priority }: { variant?: "color" | "white"; className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="ASIF — ANNAI Startup & Innovation Foundation, home" className={clsx("inline-flex shrink-0", className)}>
      <Image
        src={variant === "white" ? logoWhite : logo}
        alt="ASIF — ANNAI Startup & Innovation Foundation"
        preload={priority}
        unoptimized
        sizes="(min-width: 768px) 180px, 140px"
        className="h-auto w-full"
      />
    </Link>
  );
}
