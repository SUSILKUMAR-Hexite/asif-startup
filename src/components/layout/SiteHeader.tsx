"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { Menu } from "lucide-react";
import { mainNav } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MobileNavigation } from "./MobileNavigation";

/** Routes whose first section is the dark navy hero. */
const darkHeroPaths: string[] = ["/"];

export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (adjust state during render, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Pages that open with a dark hero get a light-on-dark header until the visitor scrolls.
  const onDark = darkHeroPaths.includes(pathname) && !scrolled;

  return (
    <>
      <a
        href="#main"
        className="bg-navy fixed top-3 left-4 z-[70] -translate-y-24 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-line/80 border-b bg-white/90 shadow-[0_8px_30px_-20px_rgb(11_27_63/0.35)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-2 min-[360px]:gap-4 md:h-20">
          <Logo
            priority
            variant={onDark ? "white" : "color"}
            className="w-[100px] min-[360px]:w-[118px] sm:w-[136px] md:w-[150px] xl:w-[124px] 2xl:w-[150px]"
          />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={clsx(
                        "group font-display relative rounded-full px-2 py-2 text-[0.88rem] font-medium whitespace-nowrap transition-colors duration-200 2xl:px-3 2xl:text-[0.94rem]",
                        onDark
                          ? active
                            ? "text-white"
                            : "text-white/70 hover:text-white"
                          : active
                            ? "text-navy"
                            : "text-navy/70 hover:text-navy",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={clsx(
                          "bg-brand absolute inset-x-2 -bottom-0.5 h-[2px] origin-left rounded-full transition-transform duration-300 ease-[var(--ease-out-soft)] 2xl:inset-x-3",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 min-[360px]:gap-2">
            {/* Secondary button (Part 2): shown with the full menu (≥1280px); below that it is in the mobile menu. */}
            <ButtonLink
              href="/apply-for-incubation"
              size="sm"
              variant={onDark ? "outlineLight" : "outline"}
              className="max-xl:hidden sm:h-11 sm:px-4 2xl:px-5"
              arrow={false}
            >
              Apply for Incubation
            </ButtonLink>
            <ButtonLink
              href="/submit-your-idea"
              size="sm"
              variant={onDark ? "white" : "gradient"}
              className="px-3 text-[0.8rem] min-[360px]:px-4 min-[360px]:text-sm sm:h-11 sm:px-5 xl:px-4 2xl:px-5"
              arrow={false}
            >
              Submit Your Idea
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label="Open menu"
              className={clsx(
                "inline-flex size-10 items-center justify-center rounded-full border transition sm:size-11 xl:hidden",
                onDark
                  ? "border-white/20 bg-white/10 text-white hover:border-white/40"
                  : "border-navy/10 text-navy hover:border-navy/30 bg-white",
              )}
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileNavigation open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </>
  );
}
