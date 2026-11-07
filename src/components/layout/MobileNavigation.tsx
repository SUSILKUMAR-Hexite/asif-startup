"use client";

import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef } from "react";
import { clsx } from "clsx";
import { ArrowUpRight, X } from "lucide-react";
import { applyNav, mainNav } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { EASE } from "@/components/ui/motion";
import { isActivePath } from "./SiteHeader";

type Props = { open: boolean; onClose: () => void; pathname: string };

export function MobileNavigation({ open, onClose, pathname }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="mobile-nav"
          className="fixed inset-0 z-[60] xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={onClose}
            className="bg-navy/40 absolute inset-0 backdrop-blur-sm"
          />
          <m.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-white shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="border-line flex h-[72px] items-center justify-between border-b px-5">
              <span className="font-display text-muted text-sm font-semibold tracking-[0.2em] uppercase">Menu</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="border-navy/10 text-navy hover:border-navy/30 inline-flex size-10 items-center justify-center rounded-full border"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-3 py-4">
              <ul>
                {mainNav.map((item, i) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + i * 0.035, duration: 0.3, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={onClose}
                        className={clsx(
                          "font-display flex items-center justify-between rounded-xl px-3 py-3 text-lg font-medium",
                          active ? "bg-tint-lavender text-navy" : "text-navy/80 hover:bg-canvas",
                        )}
                      >
                        {item.label}
                        {active && <span aria-hidden="true" className="bg-brand size-2 rounded-full" />}
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-line mt-auto space-y-3 border-t p-5">
              <p className="font-display text-muted text-xs font-semibold tracking-[0.2em] uppercase">Get involved</p>
              {applyNav.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="border-line text-navy hover:border-navy/30 flex items-center justify-between rounded-xl border px-4 py-3 font-medium"
                >
                  {item.label}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              ))}
              <ButtonLink href="/submit-your-idea" className="w-full" onClick={onClose}>
                Submit Your Idea
              </ButtonLink>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
