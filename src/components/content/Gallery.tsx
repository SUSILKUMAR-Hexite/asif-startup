"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { GalleryItem } from "@/content/types";
import { EmptyState, IconTile, SampleBadge } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";

/** Responsive masonry-style gallery with an accessible lightbox. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i == null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, step]);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={
          <IconTile tint="lavender" className="size-14">
            <Images aria-hidden="true" className="icon-gradient size-6" />
          </IconTile>
        }
        title="Gallery coming soon"
      >
        Photographs from ASIF challenges, bootcamps, talks and demo days will appear here after each event.
      </EmptyState>
    );
  }

  const current = open != null ? items[open] : null;

  return (
    <>
      {items.some((i) => i.isStock) && (
        <p className="text-muted mb-5 text-sm">Representative photos. Images from ASIF events will be added here after each programme.</p>
      )}
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {items.map((item, i) => (
          <li key={i} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-[var(--radius-card)] text-left"
              aria-label={`Open photo: ${item.caption}`}
            >
              <div className="relative aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.04]">
                <PhotoSlot image={item.image} compact sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </div>
              <span className="from-navy/80 absolute inset-x-0 bottom-0 bg-linear-to-t to-transparent p-4 pt-10 text-sm text-white">
                {item.caption}
                {item.isSample && <SampleBadge className="ml-2" />}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            className="bg-navy/90 fixed inset-0 z-[80] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div className="bg-navy-800 relative aspect-[3/2] overflow-hidden rounded-2xl">
                {current.image.src ? (
                  <Image src={current.image.src} alt={current.image.alt} fill sizes="90vw" className="object-contain" />
                ) : (
                  <PhotoSlot image={current.image} />
                )}
              </div>
              <p className="mt-4 text-center text-white">{current.caption}</p>
              <button
                autoFocus
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute -top-12 right-0 rounded-full p-2 text-white hover:bg-white/10"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="text-navy absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/90 p-2"
                  >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="text-navy absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/90 p-2"
                  >
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
