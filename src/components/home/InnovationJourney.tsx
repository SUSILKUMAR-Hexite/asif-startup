"use client";

import { m } from "framer-motion";
import { journey } from "@/content/services";
import type { IconName } from "@/content/types";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { EASE } from "@/components/ui/motion";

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
              From Idea to <Highlight>Impact.</Highlight>
            </>
          }
          intro="A clear, supported path — wherever you are starting from."
        />

        <m.ol
          className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          variants={{ hidden: {}, show: {} }}
        >
          {/* connector: horizontal on desktop */}
          <span aria-hidden="true" className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 bg-white/10 md:block">
            <m.span
              className="bg-brand block h-full origin-left"
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }}
            />
          </span>
          {/* connector: vertical on mobile */}
          <span aria-hidden="true" className="absolute top-8 bottom-8 left-8 w-0.5 bg-white/10 md:hidden">
            <m.span
              className="block h-full origin-top bg-[linear-gradient(180deg,#7B2FF7,#E5307A,#FF8A00)]"
              variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.9, ease: EASE } } }}
            />
          </span>

          {journey.map((s, i) => (
            <m.li
              key={s.step}
              custom={i}
              className="relative flex gap-5 md:flex-col md:items-center md:text-center"
              variants={{
                hidden: { opacity: 0, y: 20 },
                // Steps follow the connector line left to right; the first starts immediately.
                show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE, delay: i * 0.12 } }),
              }}
            >
              <span className="bg-brand relative z-10 flex size-16 shrink-0 rounded-full p-[2px] shadow-[0_0_0_8px_var(--color-navy)]">
                <span className="bg-navy flex size-full items-center justify-center rounded-full">
                  <Icon name={s.icon as IconName} className="size-6" />
                </span>
              </span>
              <div>
                <p className="font-display text-orange text-sm font-semibold tracking-[0.2em]">{s.step}</p>
                <h3 className="mt-1 text-2xl text-white">{s.title}</h3>
                <p className="mt-2 text-white/70 md:mx-auto md:max-w-[15rem]">{s.text}</p>
              </div>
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
