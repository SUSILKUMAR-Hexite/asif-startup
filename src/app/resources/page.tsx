import type { Metadata } from "next";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { ResourcesExplorer } from "@/components/content/ResourcesExplorer";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Highlight, ScriptNote } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/motion";
import { ButtonLink } from "@/components/ui/Button";
import { getGallery, getResources } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Resources — Founder Guides, Toolkits, News & Gallery",
  description:
    "Practical guides, downloadable toolkits, news and event photos from ASIF — free resources for student startups and early-stage founders in Tamil Nadu.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <PageBanner
        image={media.bannerResources}
        label="Resources"
        crumbs={[{ label: "Resources", href: "/resources" }]}
        title={
          <>
            Learn Faster. <Highlight>Build Smarter.</Highlight>
          </>
        }
        intro="Guides, worksheets and news from ASIF — practical material you can use on your idea today."
      />

      <ResourcesExplorer resources={getResources()} gallery={getGallery()} />

      {/* Closing action: Subscribe */}
      <section aria-labelledby="subscribe-heading" className="container-site pb-20 md:pb-28">
        <Reveal className="bg-navy relative isolate overflow-hidden rounded-[1.75rem] px-6 py-14 sm:px-12 md:py-16">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 -z-10 size-96 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_60%,transparent),transparent)]"
          />
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <ScriptNote className="!text-orange">Ideas · People · Possibilities</ScriptNote>
              <h2 id="subscribe-heading" className="mt-3 text-3xl text-white sm:text-4xl">
                Get New Resources in Your Inbox
              </h2>
              <p className="mt-4 text-lg text-white/75">
                Subscribe for new guides, toolkits, programme announcements and open calls. Occasional emails, never spam.
              </p>
              <ButtonLink href="/submit-your-idea" variant="white" className="mt-6">
                Submit Your Idea
              </ButtonLink>
            </div>
            <NewsletterForm tone="dark" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
