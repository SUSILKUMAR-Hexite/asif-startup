import type { Metadata } from "next";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { StartupsExplorer } from "@/components/content/DirectoryExplorers";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/SectionHeading";
import { InnovationWall } from "@/components/home/InnovationWall";
import { getInnovationWall, getStartups } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

/** SEO (Part 6). */
export const metadata: Metadata = buildMetadata({
  title: "Startups & Ventures | ASIF",
  absoluteTitle: true,
  description: "Ventures emerging from the ASIF ecosystem and ideas born at Annai.",
  path: "/startups",
});

/**
 * Startups page (Part 4). Sections: Startup portfolio (the body text above is its empty state),
 * Student Innovation Wall (Part 3 H13), Apply for Incubation button.
 */
export default function StartupsPage() {
  const startups = getStartups();
  return (
    <>
      <PageBanner
        image={media.bannerStartups}
        label="Startups"
        crumbs={[{ label: "Startups", href: "/startups" }]}
        title={
          <>
            Startups <Highlight>&amp; Ventures</Highlight>
          </>
        }
        intro="Our startup portfolio is under development. Ventures emerging through the ASIF ecosystem will be featured here. Building something? Your venture could be among the first."
      />

      {/* Startup portfolio: listed only once real, approved ventures exist (no fake names, logos or numbers). */}
      {startups.length > 0 && <StartupsExplorer startups={startups} />}

      <InnovationWall projects={getInnovationWall()} />

      <section aria-label="Apply for Incubation" className="container-site py-16 text-center md:py-20">
        <ButtonLink href="/apply-for-incubation" size="lg">
          Apply for Incubation
        </ButtonLink>
      </section>
    </>
  );
}
