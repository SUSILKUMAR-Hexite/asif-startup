"use client";

import { CalendarX2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { Programme, ProgrammeEvent } from "@/content/types";
import { EventCard, ProgramCard } from "./cards";
import { FilterChips, ResultCount } from "./FilterChips";
import { EmptyState, IconTile } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/Button";
import { formatMonthYear } from "@/lib/format";

type DateFilter = "all" | "upcoming" | "30" | "90" | "past";

const dateOptions: { value: DateFilter; label: string }[] = [
  { value: "all", label: "Any date" },
  { value: "upcoming", label: "Upcoming" },
  { value: "30", label: "Next 30 days" },
  { value: "90", label: "Next 3 months" },
  { value: "past", label: "Past" },
];

function matchesDate(e: ProgrammeEvent, f: DateFilter, today: string) {
  const end = (e.endDate ?? e.startDate).slice(0, 10);
  const start = e.startDate.slice(0, 10);
  if (f === "all") return true;
  if (f === "past") return end < today;
  if (end < today) return false;
  if (f === "upcoming") return true;
  const limit = new Date(`${today}T00:00:00`);
  limit.setDate(limit.getDate() + Number(f));
  return start <= limit.toISOString().slice(0, 10);
}

export function ProgramsExplorer({ programmes, events, today }: { programmes: Programme[]; events: ProgrammeEvent[]; today: string }) {
  const [type, setType] = useState("all");
  const [date, setDate] = useState<DateFilter>("upcoming");

  const visibleProgrammes = useMemo(() => programmes.filter((p) => type === "all" || p.slug === type), [programmes, type]);
  const visibleEvents = useMemo(
    () => events.filter((e) => (type === "all" || e.type === type) && matchesDate(e, date, today)),
    [events, type, date, today],
  );
  const upcoming = events.filter((e) => (e.endDate ?? e.startDate).slice(0, 10) >= today);

  const byMonth = useMemo(() => {
    const groups = new Map<string, ProgrammeEvent[]>();
    const sorted = date === "past" ? visibleEvents.toReversed() : visibleEvents;
    for (const e of sorted) {
      const key = e.startDate.slice(0, 7);
      groups.set(key, [...(groups.get(key) ?? []), e]);
    }
    return [...groups.entries()];
  }, [visibleEvents, date]);

  const typeOptions = [{ value: "all", label: "All programmes" }, ...programmes.map((p) => ({ value: p.slug, label: p.title }))];

  return (
    <>
      <section
        aria-label="Programme filters"
        className="border-line sticky top-[72px] z-30 border-b bg-white/90 backdrop-blur-md md:top-20"
      >
        <div className="container-site flex flex-col gap-5 py-5 lg:flex-row lg:items-end lg:justify-between">
          <FilterChips label="Programme type" options={typeOptions} value={type} onChange={setType} />
          <FilterChips label="Date" options={dateOptions} value={date} onChange={(v) => setDate(v as DateFilter)} />
        </div>
      </section>

      <section aria-labelledby="programme-cards-heading" className="section-y container-site">
        <div className="flex items-end justify-between gap-4">
          <h2 id="programme-cards-heading" className="text-3xl">
            Programme Formats
          </h2>
          <ResultCount count={visibleProgrammes.length} noun="programme" />
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProgrammes.map((p) => (
            <ProgramCard key={p.slug} programme={p} nextEvent={upcoming.find((e) => e.type === p.slug)} />
          ))}
        </div>
      </section>

      <section id="calendar" aria-labelledby="calendar-heading" className="bg-canvas scroll-mt-48 py-16 md:py-20">
        <div className="container-site">
          <div className="flex items-end justify-between gap-4">
            <h2 id="calendar-heading" className="text-3xl">
              Events Calendar
            </h2>
            <ResultCount count={visibleEvents.length} noun="event" />
          </div>
          {byMonth.length > 0 ? (
            <div className="mt-8 space-y-10">
              {byMonth.map(([month, list]) => (
                <div key={month}>
                  <h3 className="font-display text-muted flex items-center gap-3 text-sm font-semibold tracking-[0.18em] uppercase">
                    {formatMonthYear(`${month}-01`)}
                    <span aria-hidden="true" className="bg-line h-px flex-1" />
                  </h3>
                  <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {list.map((e) => (
                      <li key={e.slug}>
                        <EventCard event={e} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              className="mt-8"
              icon={
                <IconTile tint="blue" className="size-14">
                  <CalendarX2 aria-hidden="true" className="icon-gradient size-6" />
                </IconTile>
              }
              title={date === "past" ? "No past events to show yet" : "No events match these filters"}
              action={
                <ButtonLink href={`/programs/${type === "all" ? programmes[0].slug : type}#register`} variant="outline">
                  Register Your Interest
                </ButtonLink>
              }
            >
              New dates are published here as soon as they are confirmed. Register your interest in a programme and we&apos;ll email you
              when the next edition opens.
            </EmptyState>
          )}
        </div>
      </section>
    </>
  );
}
