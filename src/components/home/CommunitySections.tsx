import { Rocket } from "lucide-react";
import type { Startup } from "@/content/types";
import { mentorKinds, partnerKinds } from "@/content/home";
import { StartupCard } from "@/components/content/cards";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState, IconTile } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

/** Part 3 H14: Startups & Ventures. No fake startup names, logos or numbers. */
export function StartupsVentures({ startups }: { startups: Startup[] }) {
  return (
    <section aria-labelledby="ventures-heading" className="section-y container-site">
      <SectionHeading
        id="ventures-heading"
        label="Startups"
        title={
          <>
            Startups <Highlight>&amp; Ventures.</Highlight>
          </>
        }
      />
      {startups.length > 0 ? (
        <>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {startups.map((s) => (
              <StaggerItem key={s.slug}>
                <StartupCard startup={s} />
              </StaggerItem>
            ))}
          </Stagger>
          <ButtonLink href="/apply-for-incubation" className="mt-10">
            Apply for Incubation
          </ButtonLink>
        </>
      ) : (
        <EmptyState
          className="mt-10"
          icon={
            <IconTile tint="peach" className="size-14">
              <Rocket aria-hidden="true" className="icon-gradient size-6" />
            </IconTile>
          }
          title="Our startup portfolio is under development."
          action={<ButtonLink href="/apply-for-incubation">Apply for Incubation</ButtonLink>}
        >
          Ventures emerging through the ASIF ecosystem will be featured here.
        </EmptyState>
      )}
    </section>
  );
}

/** "We welcome as mentors" / "We want to work with" lists (Part 3 H15). No names or logos until confirmed in writing. */
export function MentorPartnerLists() {
  const groups = [
    {
      title: "We welcome as mentors",
      icon: "users" as const,
      tint: "mint" as const,
      items: mentorKinds,
      cta: "Become a Mentor",
      href: "/become-a-mentor",
    },
    {
      title: "We want to work with",
      icon: "handshake" as const,
      tint: "blue" as const,
      items: partnerKinds,
      cta: "Partner With ASIF",
      href: "/partner-with-asif",
    },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {groups.map((g, i) => (
        <Reveal
          key={g.title}
          delay={i * 0.1}
          className="border-line shadow-card flex h-full flex-col rounded-[var(--radius-card-lg)] border bg-white p-7 sm:p-9"
        >
          <div className="flex items-center gap-3">
            <IconTile tint={g.tint} className="size-12">
              <Icon name={g.icon} className="size-6" />
            </IconTile>
            <h3 className="text-xl">{g.title}</h3>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {g.items.map((item) => (
              <li key={item} className="bg-canvas text-navy rounded-full px-3.5 py-1.5 text-sm font-medium">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <ButtonLink href={g.href} variant={i === 0 ? "navy" : "gradient"}>
              {g.cta}
            </ButtonLink>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Part 3 H15: Mentors & Partners. */
export function MentorsPartners() {
  return (
    <section aria-labelledby="mentors-partners-heading" className="section-y bg-canvas">
      <div className="container-site">
        <SectionHeading
          id="mentors-partners-heading"
          label="Mentors & Partners"
          title={
            <>
              Build With the <Highlight>Right People.</Highlight>
            </>
          }
        />
        <div className="mt-10">
          <MentorPartnerLists />
        </div>
      </div>
    </section>
  );
}
