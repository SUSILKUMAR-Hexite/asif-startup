import type { Metadata } from "next";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { StartupsExplorer } from "@/components/content/DirectoryExplorers";
import { Highlight } from "@/components/ui/SectionHeading";
import { getStartups } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Startups — The ASIF Portfolio",
  description:
    "Meet the student and early-stage startups building with ANNAI Startup & Innovation Foundation in Kumbakonam. Filter the ASIF portfolio by sector and stage.",
  path: "/startups",
});

export default function StartupsPage() {
  return (
    <>
      <PageBanner
        image={media.bannerStartups}
        label="Startups"
        crumbs={[{ label: "Startups", href: "/startups" }]}
        title={
          <>
            Ventures Taking <Highlight>Flight.</Highlight>
          </>
        }
        intro="The startups incubated and supported by ASIF — from student teams testing their first prototype to ventures finding their first customers."
      />
      <StartupsExplorer startups={getStartups()} />
      <CTASection
        title="Want to See Your Startup Here?"
        text="Apply for incubation and get workspace, mentors and milestones that keep your venture moving."
        primary={{ label: "Apply for Incubation", href: "/apply-for-incubation" }}
        secondary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
      />
    </>
  );
}
