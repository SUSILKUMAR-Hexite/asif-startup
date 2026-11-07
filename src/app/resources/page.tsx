import type { Metadata } from "next";
import { media } from "@/content/media";
import { resourceSections } from "@/content/types";
import { PageBanner } from "@/components/layout/PageBanner";
import { ResourceCard } from "@/components/content/cards";
import { Highlight } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { getResources } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Resources for Innovators and Founders | ASIF",
  description: "Templates and guides from ASIF for student innovators and early-stage founders.",
  path: "/resources",
});

/**
 * Resources page (Part 4, proposed). Sections in the copy's order: Idea canvas and templates,
 * How to write a problem statement, Pitch deck guide, Funding schemes overview, IPR basics, FAQs.
 * Rule: publish only sections that actually have content; hide the rest until ready.
 */
export default function ResourcesPage() {
  const resources = getResources();
  const sections = resourceSections
    .map((title) => ({ title, items: resources.filter((r) => r.section === title) }))
    .filter((s) => s.items.length > 0);

  return (
    <>
      <PageBanner
        image={media.bannerResources}
        label="Resources"
        crumbs={[{ label: "Resources", href: "/resources" }]}
        title={
          <>
            Resources for Innovators <Highlight>and Founders</Highlight>
          </>
        }
      >
        {sections.length > 1 && (
          <nav aria-label="Sections on this page" className="mt-8 flex flex-wrap gap-2">
            {sections.map((s) => (
              <a
                key={s.title}
                href={`#${s.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="border-navy/10 text-navy hover:border-navy/30 rounded-full border bg-white px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5"
              >
                {s.title}
              </a>
            ))}
          </nav>
        )}
      </PageBanner>

      <div className="container-site section-y space-y-16">
        {sections.map((s) => {
          const id = s.title.toLowerCase().replace(/[^a-z]+/g, "-");
          return (
            <section key={s.title} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28">
              <h2 id={`${id}-heading`} className="text-3xl">
                {s.title}
              </h2>
              <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {s.items.map((r) => (
                  <StaggerItem key={r.slug}>
                    <ResourceCard resource={r} />
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          );
        })}
      </div>
    </>
  );
}
