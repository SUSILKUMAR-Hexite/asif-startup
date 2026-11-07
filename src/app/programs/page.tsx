import type { Metadata } from "next";
import { Suspense } from "react";
import { media } from "@/content/media";
import { hasSubpage, programmeList } from "@/content/programmes";
import { PageBanner } from "@/components/layout/PageBanner";
import { CalendarBanner } from "@/components/content/CalendarBanner";
import { EventCard, ProgrammeListCard } from "@/components/content/cards";
import { ProgrammeInterest } from "@/components/content/ProgrammeInterest";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { getEvents, isUpcoming } from "@/lib/content";
import { JsonLd, buildMetadata, eventSchema } from "@/lib/seo";

export const revalidate = 3600;

/** SEO (Part 6). */
export const metadata: Metadata = buildMetadata({
  title: "Programs & Activities | ASIF Kumbakonam",
  absoluteTitle: true,
  description: "Hackathons, bootcamps, founder talks, mentor sessions and demo days for students and early-stage founders.",
  path: "/programs",
});

/**
 * Programs page (Part 4): heading, calendar banner, and the eight programmes. Each card has a title,
 * short description and Register Interest button; a date shows only once an edition is confirmed.
 */
export default function ProgramsPage() {
  const upcoming = getEvents().filter(isUpcoming);
  const withoutSubpage = programmeList.filter((p) => !hasSubpage(p.slug));
  return (
    <>
      <PageBanner
        image={media.bannerPrograms}
        label="Programs & Activities"
        crumbs={[{ label: "Programs", href: "/programs" }]}
        title={
          <>
            Learn. Build. Connect. <Highlight>Grow.</Highlight>
          </>
        }
      >
        {upcoming.length === 0 && <CalendarBanner className="mt-8 max-w-2xl" />}
      </PageBanner>

      <section aria-labelledby="programmes-heading" className="section-y container-site">
        <h2 id="programmes-heading" className="sr-only">
          Programmes
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programmeList.map((p) => (
            <li key={p.slug}>
              <ProgrammeListCard
                programme={p}
                nextEvent={upcoming.find((e) => e.type === p.slug)}
                href={hasSubpage(p.slug) ? `/programs/${p.slug}#register` : `/programs?interest=${p.slug}#register-interest`}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Confirmed dates only */}
      {upcoming.length > 0 && (
        <section id="calendar" aria-labelledby="calendar-heading" className="bg-canvas scroll-mt-28 py-16 md:py-20">
          <div className="container-site">
            <h2 id="calendar-heading" className="text-3xl">
              Upcoming dates
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((e) => (
                <li key={e.slug}>
                  <EventCard event={e} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Register Interest for the programmes without a subpage */}
      <section id="register-interest" aria-labelledby="interest-heading" className="section-y bg-canvas scroll-mt-24">
        <div className="container-site max-w-3xl">
          <div className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-5 sm:p-10">
            <SectionHeading id="interest-heading" label="Register Interest" title="Register your interest to hear first." />
            <div className="mt-8">
              <Suspense fallback={null}>
                <ProgrammeInterest options={withoutSubpage} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {upcoming
        .filter((e) => !e.isSample)
        .map((e) => (
          <JsonLd key={e.slug} data={eventSchema(e)} />
        ))}
    </>
  );
}
