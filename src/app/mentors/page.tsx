import type { Metadata } from "next";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { MentorsExplorer } from "@/components/content/DirectoryExplorers";
import { Highlight } from "@/components/ui/SectionHeading";
import { getMentors } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mentors — Industry Experts Guiding Student Startups",
  description:
    "Meet the ASIF mentor network — practitioners from industry, academia and the startup ecosystem guiding student startups in Tamil Nadu. Filter by expertise or become a mentor.",
  path: "/mentors",
});

export default function MentorsPage() {
  return (
    <>
      <PageBanner
        image={media.bannerMentors}
        label="Mentors"
        crumbs={[{ label: "Mentors", href: "/mentors" }]}
        title={
          <>
            Guidance from People <Highlight>Who&apos;ve Built.</Highlight>
          </>
        }
        intro="ASIF mentors share practical, honest advice on product, markets, money and leadership — the kind of guidance that saves founders months."
      />
      <MentorsExplorer mentors={getMentors()} />
      <CTASection
        note="Ideas · People · Possibilities"
        title="Share What You Know"
        text="A few hours a month can change the direction of a young venture. Join the ASIF mentor network."
        primary={{ label: "Become a Mentor", href: "/become-a-mentor" }}
        secondary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
      />
    </>
  );
}
