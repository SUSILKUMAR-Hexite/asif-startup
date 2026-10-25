import type { Metadata } from "next";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { ProgramsExplorer } from "@/components/content/ProgramsExplorer";
import { Gallery } from "@/components/content/Gallery";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { getEvents, getGallery, getProgrammes, getUpcomingEvents, isUpcoming } from "@/lib/content";
import { JsonLd, buildMetadata, eventSchema } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Programs & Events — Innovation Challenges, Bootcamps & Demo Days",
  description:
    "Innovation challenges, startup bootcamps, founder talks and demo days for students and founders in Kumbakonam and across Tamil Nadu. Browse ASIF programmes and register.",
  path: "/programs",
});

export default function ProgramsPage() {
  const events = getEvents();
  const today = new Date().toISOString().slice(0, 10);
  const next = getUpcomingEvents(1)[0];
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
        intro="Four programme formats take you from curiosity to a confident pitch. Filter by type or date, then register for the next edition."
      />

      <ProgramsExplorer programmes={getProgrammes()} events={events} today={today} />

      <section id="gallery" aria-labelledby="gallery-heading" className="section-y container-site">
        <SectionHeading id="gallery-heading" label="Past Events" title="The Kind of Moments We Create" />
        <div className="mt-10">
          <Gallery items={getGallery()} />
        </div>
      </section>

      <CTASection
        title="Don't Miss the Next Edition"
        text="Register for an upcoming programme — or register your interest and we'll tell you when dates are announced."
        primary={{ label: "Register", href: next ? `/programs/${next.slug}#register` : "/programs/innovation-challenges#register" }}
        secondary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
      />

      {events
        .filter((e) => !e.isSample && isUpcoming(e))
        .map((e) => (
          <JsonLd key={e.slug} data={eventSchema(e)} />
        ))}
    </>
  );
}
