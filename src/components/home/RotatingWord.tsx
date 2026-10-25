"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "@/components/ui/motion";

/**
 * Cycles through a list of words in place. Screen readers get the full list once
 * (the animated word is aria-hidden); with reduced motion the first word stays put.
 */
export function RotatingWord({ words, interval = 2200, className }: { words: string[]; interval?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [reduce, interval, words.length]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      {/* All words share one grid cell, so the box is as wide as the longest word and nothing reflows. */}
      <span aria-hidden="true" className={`relative inline-grid ${className ?? ""}`}>
        {words.map((w) => (
          <span key={w} className="invisible col-start-1 row-start-1">
            {w}
          </span>
        ))}
        <AnimatePresence initial={false} mode="wait">
          <m.span
            key={words[index]}
            className="col-start-1 row-start-1"
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {words[index]}
          </m.span>
        </AnimatePresence>
      </span>
    </>
  );
}
