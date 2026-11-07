"use client";

import Image from "next/image";
import { clsx } from "clsx";
import { useReducedMotion } from "framer-motion";
import { imageBlur } from "@/content/image-blur";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** The four scenes the hero cycles through (representative photos; see public/images/CREDITS.md). */
export const scenes = [
  {
    src: "/images/students-celebrating.webp",
    label: "Discover",
    caption: "Find a real-world problem worth solving.",
    position: "object-[60%_center]",
  },
  {
    src: "/images/incubation-space.webp",
    label: "Build",
    caption: "Build a working proof of concept or prototype.",
    position: "object-center",
  },
  {
    src: "/images/mentoring-session.webp",
    label: "Grow",
    caption: "Mentoring, workspace, business model and market support.",
    position: "object-[65%_center]",
  },
  { src: "/images/demo-day.webp", label: "Launch", caption: "Start the venture, product or service.", position: "object-center" },
];

const DURATION = 6000;

/**
 * Full-bleed photo slideshow with a slow zoom ("Ken Burns") on the active scene,
 * plus the scene navigator. Pauses while hovered; stays on the first scene with reduced motion.
 */
export function HeroScenes({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  // Stop the slideshow and zoom entirely while the hero is scrolled out of view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !reduce && !paused && inView;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % scenes.length), DURATION);
    return () => window.clearTimeout(id);
  }, [active, running]);

  return (
    <>
      {/* photos */}
      <div ref={rootRef} aria-hidden="true" className="absolute inset-0 -z-20">
        {scenes.map((s, i) => (
          <div
            key={s.src}
            className={clsx("absolute inset-0 transition-opacity duration-[1200ms] ease-out", i === active ? "opacity-100" : "opacity-0")}
          >
            <Image
              src={s.src}
              alt=""
              fill
              preload={i === 0}
              loading="eager"
              fetchPriority={i === 0 ? "high" : "low"}
              placeholder={imageBlur[s.src] ? "blur" : "empty"}
              blurDataURL={imageBlur[s.src]}
              sizes="100vw"
              className={clsx("object-cover will-change-transform", s.position, i === active && !reduce && "animate-kenburns")}
              style={{ animationPlayState: running ? "running" : "paused" }}
            />
          </div>
        ))}
      </div>

      <div className="container-site relative mt-auto flex flex-col gap-8 pt-36 pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-12">
        {children}

        {/* scene navigator */}
        <div
          className="animate-rise relative z-10 hidden w-full max-w-md shrink-0 lg:block"
          style={{ animationDelay: "560ms" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">The ASIF journey</p>
          <ol className="grid grid-cols-4 gap-3">
            {scenes.map((s, i) => (
              <li key={s.label}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active ? "step" : undefined}
                  aria-label={`Show scene ${i + 1}: ${s.label}`}
                  className="group w-full text-left"
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/25">
                    <span
                      key={i === active ? `on-${active}` : "off"}
                      className={clsx(
                        "block h-full origin-left rounded-full bg-white",
                        i < active && "scale-x-100",
                        i > active && "scale-x-0",
                        i === active && (reduce ? "scale-x-100" : "animate-progress"),
                      )}
                      style={i === active ? { animationPlayState: running ? "running" : "paused" } : undefined}
                    />
                  </span>
                  <span className="mt-3 block text-xs font-semibold text-white/55">0{i + 1}</span>
                  <span
                    className={clsx(
                      "font-display mt-0.5 block text-base font-semibold transition-colors",
                      i === active ? "text-white" : "text-white/60 group-hover:text-white",
                    )}
                  >
                    {s.label}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-4 min-h-[1.5em] text-sm text-white/75" aria-live="polite">
            {scenes[active].caption}
          </p>
        </div>

        {/* Image overlay line (Part 3 H1) on phones; the rotating badge carries it from tablet width up */}
        <p className="font-display relative z-10 -mb-4 text-[0.7rem] font-semibold tracking-[0.08em] whitespace-nowrap text-white/75 uppercase md:hidden">
          Building • Testing • Creating • Innovating
        </p>

        {/* mobile: compact progress dashes */}
        <div className="relative z-10 flex gap-1.5 lg:hidden" aria-hidden="true">
          {scenes.map((s, i) => (
            <span key={s.label} className="h-[3px] w-8 overflow-hidden rounded-full bg-white/30">
              <span
                key={i === active ? `m-on-${active}` : "m-off"}
                className={clsx(
                  "block h-full origin-left bg-white",
                  i < active && "scale-x-100",
                  i > active && "scale-x-0",
                  i === active && (reduce ? "scale-x-100" : "animate-progress"),
                )}
              />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
