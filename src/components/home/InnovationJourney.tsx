"use client";

import { m } from "framer-motion";
import { journey, journeyPhases } from "@/content/services";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { EASE } from "@/components/ui/motion";

/**
 * Part 3 H5: eight steps grouped into the four phases.
 * Horizontal stepper on desktop (one column per phase), vertical on mobile.
 */
export function InnovationJourney() {
  return (
    <section aria-labelledby="journey-heading" className="section-y bg-navy relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 -left-32 -z-10 size-[28rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_48%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-0 -z-10 size-[26rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-magenta)_32%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.07]"
      />

      <div className="container-site">
        <SectionHeading
          light
          align="center"
          id="journey-heading"
          label="Innovation Journey"
          title={
            <>
              From Problem to <Highlight>Impact.</Highlight>
            </>
          }
          intro="A clear, supported path, wherever you are starting from."
        />

        <m.ol
          className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          variants={{ hidden: {}, show: {} }}
        >
          {/* connector through the phase markers (desktop) */}
          <span aria-hidden="true" className="absolute top-[1.1rem] right-[12.5%] left-[12.5%] hidden h-0.5 bg-white/10 lg:block">
            <m.span
              className="bg-brand block h-full origin-left"
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1, ease: EASE } } }}
            />
          </span>

          {journeyPhases.map((phase, p) => (
            <m.li
              key={phase}
              custom={p}
              className="relative"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE, delay: i * 0.15 } }),
              }}
            >
              <div className="flex items-center gap-3 lg:flex-col lg:gap-2">
                <span className="bg-brand relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full shadow-[0_0_0_6px_var(--color-navy)]">
                  <span className="font-display text-sm font-bold text-white">{p + 1}</span>
                </span>
                <h3 className="font-display text-orange text-sm font-semibold tracking-[0.22em] uppercase">{phase}</h3>
              </div>
              <ol className="mt-5 space-y-3 border-l border-white/10 pl-6 lg:border-l-0 lg:pl-0">
                {journey
                  .filter((s) => s.phase === phase)
                  .map((s) => (
                    <li key={s.step} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07]">
                          <Icon name={s.icon} className="size-5" />
                        </span>
                        <p className="font-display text-xl font-semibold text-white">
                          <span className="mr-2 text-sm tracking-[0.15em] text-white/45">{s.step}</span>
                          {s.title}
                        </p>
                      </div>
                      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-white/70">{s.text}</p>
                    </li>
                  ))}
              </ol>
            </m.li>
          ))}
        </m.ol>

        <div className="mt-14 text-center">
          <ButtonLink href="/submit-your-idea" size="lg">
            Start Your Journey
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
