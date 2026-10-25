import Link from "next/link";
import { ArrowRight, Rocket, Users } from "lucide-react";
import { media } from "@/content/media";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Highlight, ScriptNote, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/motion";

const actions = [
  {
    href: "/apply-for-incubation",
    title: "Apply for Incubation",
    text: "For founders with a validated idea or early prototype who want structured support.",
    icon: Rocket,
    tint: "bg-tint-peach",
  },
  {
    href: "/become-a-mentor",
    title: "Become a Mentor",
    text: "For practitioners and experts ready to share hard-won experience with young founders.",
    icon: Users,
    tint: "bg-tint-mint",
  },
];

export function JoinEcosystem() {
  return (
    <section aria-labelledby="join-heading" className="section-y container-site">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,#f3edff_0%,#fff1f6_50%,#fff3e6_100%)] p-6 sm:p-10 lg:p-14">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 -z-10 size-80 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-white)_96%,transparent),transparent)]"
        />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="join-heading"
              label="Join the Ecosystem"
              title={
                <>
                  The Next Big Idea <Highlight>Could Be Yours.</Highlight>
                </>
              }
              intro="Whether you are building a venture or helping others build theirs, there is a place for you at ASIF. Bring your ambition — we'll bring the people, programmes and space to help it grow."
            />
            <ScriptNote className="mt-6 -rotate-2">Innovate · Collaborate · Create · Impact</ScriptNote>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {actions.map(({ href, title, text, icon: Icon, tint }, i) => (
                <Reveal as="li" key={href} delay={i * 0.1}>
                  <Link
                    href={href}
                    className="group shadow-card hover:shadow-lift flex h-full flex-col rounded-[var(--radius-card)] border border-white bg-white/85 p-5 backdrop-blur transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
                  >
                    <span className={`flex size-11 items-center justify-center rounded-xl ${tint}`}>
                      <Icon aria-hidden="true" className="icon-gradient size-5" />
                    </span>
                    <span className="font-display text-navy mt-4 flex items-center gap-2 text-lg font-semibold">
                      {title}
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                    <span className="text-body mt-1.5 text-sm leading-relaxed">{text}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="relative" delay={0.15}>
            <div className="shadow-lift relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ring-8 ring-white/70 lg:rotate-[1.5deg]">
              <PhotoSlot image={media.joinGroup} tint="lavender" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div
              aria-hidden="true"
              className="bg-brand absolute -bottom-5 -left-5 -z-10 size-28 rounded-3xl opacity-80 blur-[2px] lg:-left-8"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
