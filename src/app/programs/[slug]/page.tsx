import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, CheckCircle2, Clock, MapPin, Mic, Users } from "lucide-react";
import { programmeTypeLabel } from "@/content/programmes";
import type { Programme, ProgrammeEvent } from "@/content/types";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTASection } from "@/components/layout/CTASection";
import { EventCard } from "@/components/content/cards";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { EmptyState, PendingNote, Pill, SampleBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { getEvent, getEvents, getEventsForProgramme, getProgramme, getProgrammes, isUpcoming } from "@/lib/content";
import { JsonLd, buildMetadata, eventSchema } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export const revalidate = 3600;

export function generateStaticParams() {
  return [...getProgrammes().map((p) => ({ slug: p.slug })), ...getEvents().map((e) => ({ slug: e.slug }))];
}

type Resolved = { kind: "programme"; programme: Programme } | { kind: "event"; event: ProgrammeEvent; programme: Programme };

function resolve(slug: string): Resolved | null {
  const event = getEvent(slug);
  if (event) return { kind: "event", event, programme: getProgramme(event.type)! };
  const programme = getProgramme(slug);
  return programme ? { kind: "programme", programme } : null;
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) return {};
  if (r.kind === "event") {
    return buildMetadata({
      title: `${r.event.title} — ${formatDate(r.event.startDate)}`,
      description: r.event.summary,
      path: `/programs/${slug}`,
      noIndex: r.event.isSample,
    });
  }
  return buildMetadata({
    title: `${r.programme.title} — ASIF Programme`,
    description: `${r.programme.summary} Register your interest in the next ${r.programme.title.toLowerCase()} at ASIF, Kumbakonam.`,
    path: `/programs/${slug}`,
  });
}

export default async function ProgramDetailPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) notFound();

  const { programme } = r;
  const event = r.kind === "event" ? r.event : null;
  const title = event?.title ?? programme.title;
  const about = event?.about ?? programme.about;
  const related = getEventsForProgramme(programme.slug).filter((e) => isUpcoming(e) && e.slug !== event?.slug);
  const registrationOpen = event ? event.registration === "open" : true;
  const crumbs = [
    { label: "Programs", href: "/programs" },
    ...(event ? [{ label: programme.title, href: `/programs/${programme.slug}` }] : []),
    { label: title, href: `/programs/${slug}` },
  ];

  return (
    <>
      {/* Title, date, venue */}
      <section className="bg-canvas relative overflow-hidden pt-28 pb-14 md:pt-36">
        <div
          aria-hidden="true"
          className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
        />
        <div className="container-site relative">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="animate-rise lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <SectionLabel>{event ? programmeTypeLabel[event.type] : "Programme"}</SectionLabel>
                {event?.isSample && <SampleBadge />}
              </div>
              <h1 className="mt-4 text-4xl leading-[1.08] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
              <p className="text-body mt-5 max-w-2xl text-lg">{event?.summary ?? programme.summary}</p>
              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="border-line relative rounded-2xl border bg-white py-3 pr-4 pl-12">
                  <dt className="text-muted text-xs tracking-wider uppercase">
                    <CalendarDays aria-hidden="true" className="icon-gradient absolute top-1/2 left-4 size-5 -translate-y-1/2" />
                    Date
                  </dt>
                  <dd className="text-navy font-medium">
                    {event
                      ? `${formatDate(event.startDate)}${event.endDate ? ` – ${formatDate(event.endDate)}` : ""}`
                      : related[0]
                        ? `Next: ${formatDate(related[0].startDate)}`
                        : "To be announced"}
                  </dd>
                </div>
                <div className="border-line relative rounded-2xl border bg-white py-3 pr-4 pl-12">
                  <dt className="text-muted text-xs tracking-wider uppercase">
                    <MapPin aria-hidden="true" className="icon-gradient absolute top-1/2 left-4 size-5 -translate-y-1/2" />
                    Venue
                  </dt>
                  <dd className="text-navy font-medium">{event?.venue ?? "Announced with each edition"}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill className={registrationOpen ? "bg-tint-mint text-[#0b6b49]" : "bg-tint-peach text-orange-deep"}>
                  {event
                    ? registrationOpen
                      ? "Registration open"
                      : event.registration === "closed"
                        ? "Registration closed"
                        : "Registration opening soon"
                    : "Register your interest"}
                </Pill>
                <Pill>
                  <Users aria-hidden="true" className="size-3.5" />
                  {programme.audience}
                </Pill>
              </div>
            </div>
            <div className="shadow-lift relative aspect-[4/3] overflow-hidden rounded-[1.5rem] lg:col-span-5">
              <PhotoSlot image={event?.image ?? programme.image} tint={programme.tint} priority sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="space-y-14 lg:col-span-7">
          {/* About */}
          <section aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-3xl">
              About {event ? "the event" : "the programme"}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            {!event && (
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg">Format</h3>
                  <ul className="mt-3 space-y-2.5">
                    {programme.format.map((f) => (
                      <li key={f} className="flex gap-3">
                        <CheckCircle2 aria-hidden="true" className="icon-gradient mt-0.5 size-5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg">What you take away</h3>
                  <ul className="mt-3 space-y-2.5">
                    {programme.outcomes.map((o) => (
                      <li key={o} className="flex gap-3">
                        <span aria-hidden="true" className="bg-brand mt-2.5 size-1.5 shrink-0 rounded-full" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>

          {/* Agenda */}
          <section aria-labelledby="agenda-heading">
            <h2 id="agenda-heading" className="text-3xl">
              Agenda
            </h2>
            {event && event.agenda.length > 0 ? (
              <ol className="border-line relative mt-6 space-y-4 border-l-2 pl-6">
                {event.agenda.map((a) => (
                  <li key={`${a.time}-${a.title}`} className="relative">
                    <span aria-hidden="true" className="bg-brand absolute top-1.5 -left-[31px] size-3 rounded-full ring-4 ring-white" />
                    <p className="text-purple-deep flex items-center gap-1.5 text-sm font-semibold">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {a.time}
                    </p>
                    <p className="font-display text-navy text-lg font-semibold">{a.title}</p>
                    {a.detail && <p className="text-body">{a.detail}</p>}
                  </li>
                ))}
              </ol>
            ) : (
              <PendingNote className="mt-5">The detailed agenda is published with each edition once it is confirmed.</PendingNote>
            )}
          </section>

          {/* Speakers */}
          <section aria-labelledby="speakers-heading">
            <h2 id="speakers-heading" className="text-3xl">
              Speakers
            </h2>
            {event && event.speakers.length > 0 ? (
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {event.speakers.map((s) => (
                  <li key={s.name} className="border-line flex items-center gap-4 rounded-2xl border bg-white p-4">
                    {s.photo && (
                      <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
                        <PhotoSlot image={s.photo} compact sizes="56px" />
                      </span>
                    )}
                    <span>
                      <span className="font-display text-navy block font-semibold">{s.name}</span>
                      <span className="text-muted text-sm">
                        {s.role}, {s.organisation}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                className="mt-6 !py-8"
                icon={<Mic aria-hidden="true" className="icon-gradient size-7" />}
                title="Speakers to be announced"
              >
                Speakers and mentors are confirmed and listed here closer to each edition.
              </EmptyState>
            )}
          </section>

          {related.length > 0 && (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className="text-3xl">
                Upcoming {programme.title}
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {related.map((e) => (
                  <li key={e.slug}>
                    <EventCard event={e} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Registration form */}
        <aside className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <section
              id="register"
              aria-labelledby="register-heading"
              className="border-line shadow-lift scroll-mt-28 rounded-[var(--radius-card-lg)] border bg-white p-6 sm:p-8"
            >
              <SectionLabel>{event ? "Registration" : "Register interest"}</SectionLabel>
              <h2 id="register-heading" className="mt-3 text-2xl">
                {event ? `Register for ${event.title}` : `Join the next ${programme.title}`}
              </h2>
              <p className="text-body mt-2">
                {event
                  ? "Reserve your place — you'll receive a confirmation email straight away."
                  : "Dates are announced per edition. Register now and we'll email you as soon as registration opens."}
              </p>
              <div className="mt-6">
                {registrationOpen ? (
                  <EventRegistrationForm event={event?.slug ?? programme.slug} eventTitle={title} interestOnly={!event} />
                ) : (
                  <PendingNote>
                    {event?.registration === "closed"
                      ? "Registration for this event has closed."
                      : "Registration for this event opens soon. Check back shortly."}
                  </PendingNote>
                )}
              </div>
            </section>
          </Reveal>
        </aside>
      </div>

      <CTASection
        title="Have an Idea to Bring Along?"
        text="Programmes are a great place to start — and you can submit your idea to ASIF at any time."
        primary={{ label: "Register Now", href: "#register" }}
        secondary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
      />

      {event && !event.isSample && <JsonLd data={eventSchema(event)} />}
    </>
  );
}
