import type { Programme, ProgrammeEvent } from "@/content/types";
import { ProgramCard } from "@/components/content/cards";
import { CalendarBanner } from "@/components/content/CalendarBanner";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function ProgramsSection({ programmes, upcoming }: { programmes: Programme[]; upcoming: ProgrammeEvent[] }) {
  return (
    <section aria-labelledby="programs-heading" className="section-y container-site">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="programs-heading"
          label="Programs & Activities"
          title={
            <>
              Learn. Build. Connect. <Highlight>Grow.</Highlight>
            </>
          }
          intro="Hands-on formats for every stage, from your first idea challenge to your first demo day."
        />
        <Reveal className="shrink-0">
          <ButtonLink href="/programs" variant="outline">
            Explore Our Programs
          </ButtonLink>
        </Reveal>
      </div>
      {upcoming.length === 0 && <CalendarBanner className="mt-10" />}
      <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {programmes.map((p) => (
          <StaggerItem key={p.slug}>
            <ProgramCard programme={p} nextEvent={upcoming.find((e) => e.type === p.slug)} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
