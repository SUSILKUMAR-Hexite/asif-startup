import { CalendarClock, Rocket } from "lucide-react";
import type { Partner, ProgrammeEvent, Startup, Testimonial } from "@/content/types";
import { EventCard, StartupCard } from "@/components/content/cards";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState, IconTile, SampleBadge } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

/**
 * Featured startups + upcoming events (PDF "recommended additions", after Programs).
 * When both are still empty, they collapse into one compact row of invitations
 * instead of two large empty sections.
 */
export function FeaturedAndUpcoming({ startups, events }: { startups: Startup[]; events: ProgrammeEvent[] }) {
  if (startups.length === 0 && events.length === 0) {
    return (
      <section aria-label="Startups and events" className="container-site pb-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <EmptyState
              className="h-full"
              icon={
                <IconTile tint="peach" className="size-14">
                  <Rocket aria-hidden="true" className="icon-gradient size-6" />
                </IconTile>
              }
              title="Featured startups — coming soon"
              action={<ButtonLink href="/apply-for-incubation">Apply for Incubation</ButtonLink>}
            >
              Ventures incubated at ASIF will be showcased here. Building something? Your startup could be among the first.
            </EmptyState>
          </Reveal>
          <Reveal delay={0.1}>
            <EmptyState
              className="h-full"
              icon={
                <IconTile tint="blue" className="size-14">
                  <CalendarClock aria-hidden="true" className="icon-gradient size-6" />
                </IconTile>
              }
              title="Upcoming events — dates soon"
              action={
                <ButtonLink href="/programs" variant="outline">
                  Explore Our Programs
                </ButtonLink>
              }
            >
              Our next challenges, bootcamps and founder talks will be listed here. Register your interest in any programme to hear first.
            </EmptyState>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <>
      {startups.length > 0 && (
        <section aria-labelledby="featured-heading" className="container-site pb-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="featured-heading" label="Featured Startups" title="Ventures Building with ASIF" />
            <ButtonLink href="/startups" variant="outline" className="shrink-0">
              View All Startups
            </ButtonLink>
          </div>
          <Stagger className={`mt-10 grid gap-5 sm:grid-cols-2 ${startups.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {startups.map((s) => (
              <StaggerItem key={s.slug}>
                <StartupCard startup={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
      <section aria-labelledby="events-heading" className="container-site pb-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="events-heading" label="Upcoming Events" title="What's Next on the Calendar" />
          <ButtonLink href="/programs#calendar" variant="outline" className="shrink-0">
            Full Calendar
          </ButtonLink>
        </div>
        {events.length > 0 ? (
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <StaggerItem key={e.slug}>
                <EventCard event={e} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <EmptyState className="mt-10" title="No events scheduled right now">
            New dates are announced regularly. Register your interest in a programme and we&apos;ll email you first.
          </EmptyState>
        )}
      </section>
    </>
  );
}

/** Testimonials (before Join). Hidden until real, consented quotes exist. */
export function TestimonialsSection({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-heading" className="section-y container-site">
      <SectionHeading align="center" id="testimonials-heading" label="Voices" title="What Our Community Says" />
      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((t) => (
          <StaggerItem key={t.name}>
            <figure className="border-line shadow-card h-full rounded-[var(--radius-card)] border bg-white p-7">
              {t.isSample && <SampleBadge />}
              <blockquote className="text-navy mt-3 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo && (
                  <span className="relative size-11 overflow-hidden rounded-full">
                    <PhotoSlot image={t.photo} compact sizes="44px" />
                  </span>
                )}
                <span className="text-sm">
                  <span className="text-navy block font-semibold">{t.name}</span>
                  <span className="text-muted">
                    {t.role} · {t.context}
                  </span>
                </span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/** Partner logo strip (before Contact). Hidden until real logos are supplied. */
export function PartnersSection({ items }: { items: Partner[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="partners-heading" className="container-site py-16">
      <h2 id="partners-heading" className="font-display text-muted text-center text-sm font-semibold tracking-[0.2em] uppercase">
        Institutions, industry partners &amp; funders
      </h2>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        {items.map((p) => (
          <li key={p.name} className="relative h-12 w-32 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
            <PhotoSlot image={p.logo} compact sizes="128px" imgClassName="!object-contain" />
            <span className="sr-only">{p.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
