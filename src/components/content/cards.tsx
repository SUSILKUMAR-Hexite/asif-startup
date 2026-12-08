import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Download, MapPin } from "lucide-react";
import { clsx } from "clsx";
import type { Mentor, Programme, ProgrammeEvent, ProgrammeListing, Resource, Service, Startup } from "@/content/types";
import { programmeTypeLabel } from "@/content/programmes";
import { Icon } from "@/components/ui/Icon";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { IconTile, Pill, SampleBadge } from "@/components/ui/primitives";
import { formatDate, formatDay, formatMonth } from "@/lib/format";

const cardBase =
  "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-navy/10 hover:shadow-lift";

/** Makes the whole card clickable through the title link (keeps one link per card for screen readers). */
const stretched = "after:absolute after:inset-0 after:z-10 after:content-['']";

/* ── Service ─────────────────────────────────────────────── */
export function ServiceCard({ service, headingLevel: H = "h3" }: { service: Service; headingLevel?: "h2" | "h3" }) {
  return (
    <article className={clsx(cardBase, "p-6")}>
      <div className="flex items-start justify-between gap-3">
        <IconTile
          tint={service.tint}
          className="size-14 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:-translate-y-1 group-hover:rotate-[-6deg]"
        >
          <Icon name={service.icon} className="size-6" />
        </IconTile>
        <span aria-hidden="true" className="font-display text-navy/15 text-3xl font-bold">
          {service.number}
        </span>
      </div>
      <H className="mt-5 text-lg leading-snug">
        <Link href={`/what-we-do#${service.slug}`} className={clsx(stretched, "focus-visible:outline-none")}>
          {service.title}
        </Link>
      </H>
      <p className="mt-2.5 text-[0.95rem] leading-relaxed">{service.summary}</p>
      <span className="font-display text-purple-deep mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold">
        Learn more
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
      <span
        aria-hidden="true"
        className="bg-brand absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
      />
    </article>
  );
}

/* ── Programme (format) ──────────────────────────────────── */
export function ProgramCard({ programme, nextEvent }: { programme: Programme; nextEvent?: ProgrammeEvent }) {
  const open = nextEvent?.registration === "open";
  return (
    <article className={cardBase}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]">
          <PhotoSlot image={programme.image} tint={programme.tint} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* A date appears only once an edition is confirmed (Part 1 #13). */}
        {nextEvent && (
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
            <Pill>
              <CalendarDays aria-hidden="true" className="size-3.5" />
              {formatDate(nextEvent.startDate)}
            </Pill>
            {open && <Pill className="bg-tint-mint text-[#0b6b49]">Registration open</Pill>}
          </div>
        )}
        <h3 className="text-xl">
          <Link href={`/programs/${nextEvent?.slug ?? programme.slug}`} className={clsx(stretched, "focus-visible:outline-none")}>
            {programme.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed">{programme.summary}</p>
        <span className="font-display text-purple-deep mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold">
          {open ? "Register" : "Register Interest"}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

/* ── Programme listing (Programs page: title, short description, Register Interest) ── */
export function ProgrammeListCard({
  programme,
  href,
  nextEvent,
}: {
  programme: ProgrammeListing;
  href: string;
  nextEvent?: ProgrammeEvent;
}) {
  return (
    <article className={clsx(cardBase, "p-6")}>
      {/* Date only when an edition is confirmed (Part 4). */}
      {nextEvent && (
        <Pill className="mb-4 self-start">
          <CalendarDays aria-hidden="true" className="size-3.5" />
          {formatDate(nextEvent.startDate)}
        </Pill>
      )}
      <h3 className="text-xl leading-snug">{programme.title}</h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed">{programme.summary}</p>
      <span className="relative z-20 mt-auto pt-6">
        <Link
          href={href}
          className="bg-brand-button inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-semibold text-white transition hover:shadow-[var(--shadow-glow)]"
        >
          Register Interest
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </span>
    </article>
  );
}

/* ── Event ───────────────────────────────────────────────── */
export function EventCard({ event }: { event: ProgrammeEvent }) {
  return (
    <article className={clsx(cardBase, "flex-row gap-5 p-5")}>
      <div className="bg-navy flex w-16 shrink-0 flex-col items-center justify-center rounded-2xl py-3 text-white">
        <span className="font-display text-2xl leading-none font-bold">{formatDay(event.startDate)}</span>
        <span className="mt-1 text-xs tracking-wider text-white/75 uppercase">{formatMonth(event.startDate)}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-brand-deep text-xs font-semibold tracking-wider uppercase">{programmeTypeLabel[event.type]}</span>
          {event.isSample && <SampleBadge />}
        </div>
        <h3 className="mt-1.5 text-lg leading-snug">
          <Link href={`/programs/${event.slug}`} className={clsx(stretched, "focus-visible:outline-none")}>
            {event.title}
          </Link>
        </h3>
        <p className="text-muted mt-1.5 flex items-center gap-1.5 text-sm">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{event.venue}</span>
        </p>
        <span className="relative z-20 mt-4">
          <Link
            href={`/programs/${event.slug}#register`}
            className="bg-brand-button inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-white transition hover:shadow-[var(--shadow-glow)]"
          >
            {event.registration === "open" ? "Register" : "View details"}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </span>
      </div>
    </article>
  );
}

/* ── Startup ─────────────────────────────────────────────── */
export function StartupCard({ startup }: { startup: Startup }) {
  return (
    <article className={clsx(cardBase, "p-6")}>
      <div className="flex items-start justify-between gap-3">
        <div className="border-line bg-canvas relative size-14 overflow-hidden rounded-2xl border">
          <PhotoSlot image={startup.logo} compact sizes="56px" imgClassName="!object-contain p-1.5" />
        </div>
        {startup.isSample && <SampleBadge />}
      </div>
      <h3 className="mt-5 text-xl">
        <Link href={`/startups/${startup.slug}`} className={clsx(stretched, "focus-visible:outline-none")}>
          {startup.name}
        </Link>
      </h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed">{startup.tagline}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Pill className="bg-tint-lavender">{startup.sector}</Pill>
        <Pill className="bg-tint-peach">{startup.stage}</Pill>
      </div>
    </article>
  );
}

/* ── Mentor ──────────────────────────────────────────────── */
/** Slower, softer hover than the other cards: gentle lift, glow, photo zoom and a gradient underline. */
const mentorCardBase =
  "group relative flex h-full flex-col items-center overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-6 text-center shadow-card transform-gpu will-change-transform transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-2 hover:border-purple/20 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function MentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <article className={mentorCardBase}>
      {/* Soft brand glow that fades in behind the photo on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 size-48 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_14%,transparent),transparent)] opacity-0 transition-opacity duration-700 ease-[var(--ease-out-soft)] group-hover:opacity-100"
      />
      {mentor.isSample && <SampleBadge className="absolute top-4 right-4" />}
      <div className="ring-tint-lavender group-hover:ring-purple/30 relative size-24 overflow-hidden rounded-full ring-4 transition-[box-shadow] duration-500 ease-[var(--ease-out-soft)]">
        <div className="absolute inset-0 transform-gpu transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-110 motion-reduce:transition-none">
          <PhotoSlot image={mentor.photo} compact sizes="96px" />
        </div>
      </div>
      <h3 className="group-hover:text-purple-deep relative mt-5 text-lg transition-colors duration-500">{mentor.name}</h3>
      <p className="text-body relative mt-1 text-sm">
        {mentor.role}
        <span className="text-muted block">{mentor.organisation}</span>
      </p>
      <ul className="relative mt-4 flex flex-wrap justify-center gap-1.5" aria-label="Expertise">
        {mentor.expertise.map((e) => (
          <li key={e}>
            <Pill className="bg-canvas group-hover:bg-tint-lavender text-[0.7rem] transition-colors duration-500">{e}</Pill>
          </li>
        ))}
      </ul>
      {mentor.linkedin && (
        <a
          href={mentor.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="border-line text-navy relative mt-5 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-medium transition-[border-color,background-color,box-shadow,transform] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-0.5 hover:border-[#0a66c2]/40 hover:bg-[#0a66c2]/5 hover:shadow-card"
        >
          <SocialIcon name="linkedin" className="size-4 text-[#0a66c2]" />
          LinkedIn
          <span className="sr-only"> profile of {mentor.name}</span>
        </a>
      )}
      <span
        aria-hidden="true"
        className="bg-brand absolute inset-x-0 bottom-0 h-1 origin-center scale-x-0 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-x-100"
      />
    </article>
  );
}

/* ── Resource ────────────────────────────────────────────── */
export function ResourceCard({ resource }: { resource: Resource }) {
  const isToolkit = resource.kind === "toolkit";
  const href = isToolkit && resource.download ? resource.download.href : `/resources/${resource.slug}`;
  const kindLabel = { news: "News", blog: "Guide", toolkit: "Template" }[resource.kind];
  return (
    <article className={clsx(cardBase, "p-6")}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-brand-deep font-semibold tracking-wider uppercase">{kindLabel}</span>
        <span aria-hidden="true" className="text-muted">
          ·
        </span>
        <span className="text-muted">{resource.category}</span>
        {resource.isSample && <SampleBadge className="ml-auto" />}
      </div>
      <h3 className="mt-3 text-xl leading-snug">
        <Link
          href={href}
          className={clsx(stretched, "focus-visible:outline-none")}
          {...(isToolkit ? { download: true, prefetch: false } : {})}
        >
          {resource.title}
        </Link>
      </h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed">{resource.excerpt}</p>
      <div className="text-muted mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
        {isToolkit && resource.download ? (
          <span className="font-display text-purple-deep inline-flex items-center gap-1.5 font-semibold">
            <Download aria-hidden="true" className="size-4" />
            {resource.download.label} ({resource.download.format})
          </span>
        ) : (
          <>
            <span>{formatDate(resource.date)}</span>
            {resource.readingMinutes && (
              <span className="inline-flex items-center gap-1">
                <Clock aria-hidden="true" className="size-3.5" />
                {resource.readingMinutes} min read
              </span>
            )}
          </>
        )}
        <ArrowUpRight
          aria-hidden="true"
          className="text-navy size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </article>
  );
}
