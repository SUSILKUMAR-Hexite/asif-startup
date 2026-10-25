import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";
import { ScriptNote } from "@/components/ui/SectionHeading";

type Action = { label: string; href: string };

type Props = {
  title: ReactNode;
  text: ReactNode;
  primary: Action;
  secondary?: Action;
  note?: string;
};

/** Closing call-to-action band used at the end of every page. */
export function CTASection({ title, text, primary, secondary, note }: Props) {
  return (
    <section aria-label="Next step" className="container-site py-16 md:py-24">
      <Reveal className="bg-navy relative isolate overflow-hidden rounded-[1.75rem] px-6 py-14 text-center sm:px-12 md:py-20">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 -z-10 size-80 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_64%,transparent),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-16 -bottom-28 -z-10 size-96 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-magenta)_48%,transparent),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.08]"
        />
        {note && <ScriptNote className="!text-orange mb-3">{note}</ScriptNote>}
        <h2 className="mx-auto max-w-3xl text-3xl text-white sm:text-4xl lg:text-[2.75rem]">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href={primary.href} size="lg">
            {primary.label}
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} size="lg" variant="white">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </Reveal>
    </section>
  );
}
