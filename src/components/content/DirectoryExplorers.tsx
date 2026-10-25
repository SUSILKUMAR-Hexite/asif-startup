"use client";

import { Rocket, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import type { Mentor, Startup } from "@/content/types";
import { mentorExpertiseOptions, sectorOptions, startupStageOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState, IconTile } from "@/components/ui/primitives";
import { MentorCard, StartupCard } from "./cards";
import { FilterChips, ResultCount } from "./FilterChips";

const withCounts = <T,>(values: readonly string[], items: T[], key: (i: T) => string | string[]) => [
  { value: "all", label: "All", count: items.length },
  ...values.map((v) => ({ value: v, label: v, count: items.filter((i) => [key(i)].flat().includes(v)).length })).filter((o) => o.count > 0),
];

export function StartupsExplorer({ startups }: { startups: Startup[] }) {
  const [sector, setSector] = useState("all");
  const [stage, setStage] = useState("all");
  const visible = useMemo(
    () => startups.filter((s) => (sector === "all" || s.sector === sector) && (stage === "all" || s.stage === stage)),
    [startups, sector, stage],
  );

  return (
    <>
      <section aria-label="Startup filters" className="border-line sticky top-[72px] z-30 border-b bg-white/90 backdrop-blur-md md:top-20">
        <div className="container-site flex flex-col gap-5 py-5 lg:flex-row lg:items-end lg:justify-between">
          <FilterChips label="Sector" options={withCounts(sectorOptions, startups, (s) => s.sector)} value={sector} onChange={setSector} />
          <FilterChips
            label="Stage"
            options={withCounts(startupStageOptions, startups, (s) => s.stage)}
            value={stage}
            onChange={setStage}
          />
        </div>
      </section>
      <section aria-labelledby="portfolio-heading" className="section-y container-site">
        <div className="flex items-end justify-between gap-4">
          <h2 id="portfolio-heading" className="text-3xl">
            Portfolio
          </h2>
          <ResultCount count={visible.length} noun="startup" />
        </div>
        {visible.length > 0 ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((s) => (
              <li key={s.slug}>
                <StartupCard startup={s} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            className="mt-8"
            icon={
              <IconTile tint="peach" className="size-14">
                <Rocket aria-hidden="true" className="icon-gradient size-6" />
              </IconTile>
            }
            title={startups.length === 0 ? "Our portfolio is being built" : "No startups match these filters"}
            action={<ButtonLink href="/apply-for-incubation">Apply for Incubation</ButtonLink>}
          >
            {startups.length === 0
              ? "Profiles of ASIF-incubated startups will be published here as ventures join the programme."
              : "Try a different sector or stage."}
          </EmptyState>
        )}
      </section>
    </>
  );
}

export function MentorsExplorer({ mentors }: { mentors: Mentor[] }) {
  const [expertise, setExpertise] = useState("all");
  const visible = useMemo(() => mentors.filter((m) => expertise === "all" || m.expertise.includes(expertise)), [mentors, expertise]);

  return (
    <>
      <section aria-label="Mentor filters" className="border-line sticky top-[72px] z-30 border-b bg-white/90 backdrop-blur-md md:top-20">
        <div className="container-site py-5">
          <FilterChips
            label="Expertise"
            options={withCounts(mentorExpertiseOptions, mentors, (m) => m.expertise)}
            value={expertise}
            onChange={setExpertise}
          />
        </div>
      </section>
      <section aria-labelledby="directory-heading" className="section-y container-site">
        <div className="flex items-end justify-between gap-4">
          <h2 id="directory-heading" className="text-3xl">
            Mentor Directory
          </h2>
          <ResultCount count={visible.length} noun="mentor" />
        </div>
        {visible.length > 0 ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((m) => (
              <li key={m.slug}>
                <MentorCard mentor={m} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            className="mt-8"
            icon={
              <IconTile tint="mint" className="size-14">
                <UsersRound aria-hidden="true" className="icon-gradient size-6" />
              </IconTile>
            }
            title={mentors.length === 0 ? "Mentor profiles coming soon" : "No mentors match this expertise yet"}
            action={<ButtonLink href="/become-a-mentor">Become a Mentor</ButtonLink>}
          >
            {mentors.length === 0
              ? "We are building a network of practitioners from industry, academia and the startup community. Their profiles will appear here."
              : "Choose another area — or, if this is your field, consider mentoring with us."}
          </EmptyState>
        )}
      </section>
    </>
  );
}
