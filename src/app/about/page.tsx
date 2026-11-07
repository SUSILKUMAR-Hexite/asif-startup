import type { Metadata } from "next";
import { aboutPageIntro, ourStory, vmvf } from "@/content/about";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { EcosystemSection } from "@/components/home/Ecosystem";
import { Icon } from "@/components/ui/Icon";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { buildMetadata } from "@/lib/seo";

/** SEO (Part 6). */
export const metadata: Metadata = buildMetadata({
  title: "About ASIF | Annai Group of Institutions",
  absoluteTitle: true,
  description: "Learn about ASIF's vision, mission and values, and how it supports students, faculty and founders in the Thanjavur region.",
  path: "/about",
});

/** About page (Part 4): Heading, Intro, Our Story, Vision, Mission, Values, Focus, Ecosystem. */
export default function AboutPage() {
  return (
    <>
      <PageBanner
        image={media.bannerAbout}
        label="About ASIF"
        crumbs={[{ label: "About", href: "/about" }]}
        title={
          <>
            About <Highlight>ASIF</Highlight>
          </>
        }
        intro={aboutPageIntro}
      />

      {/* Our Story: shown once ASIF has written it (Part 4: "To be written by ASIF"). Add paragraphs to `ourStory` in src/content/about.ts. */}
      {ourStory.length > 0 && (
        <section id="our-story" aria-labelledby="story-heading" className="section-y container-site scroll-mt-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading id="story-heading" label="Our Story" title="Our Story" />
              <Reveal className="mt-6 space-y-4 text-lg leading-relaxed">
                {ourStory.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </Reveal>
            </div>
            <Reveal delay={0.1} className="shadow-lift relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <PhotoSlot image={media.ourStory} tint="lavender" sizes="(min-width: 1024px) 50vw, 100vw" />
            </Reveal>
          </div>
        </section>
      )}

      {/* Vision, Mission, Values, Focus */}
      <section aria-labelledby="vmvf-heading" className="section-y container-site">
        <h2 id="vmvf-heading" className="sr-only">
          Vision, Mission, Values and Focus
        </h2>
        <Stagger className="grid gap-5 md:grid-cols-2">
          {vmvf.map((c) => (
            <StaggerItem key={c.key} className="h-full">
              <article
                id={c.key}
                className="border-line shadow-card h-full scroll-mt-28 rounded-[var(--radius-card-lg)] border bg-white p-7 sm:p-9"
              >
                <div className="flex items-center gap-4">
                  <IconTile tint={c.tint} className="size-14">
                    <Icon name={c.icon} className="size-6" />
                  </IconTile>
                  <h3 className="text-2xl">{c.title}</h3>
                </div>
                <p className="mt-5 text-lg leading-relaxed">{c.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Ecosystem: reuses the homepage graphic */}
      <EcosystemSection />

      <CTASection
        note="Innovate • Collaborate • Create • Impact"
        title="How Would You Like to Engage?"
        text="Whether you are building a venture or helping others build theirs, there is a place for you at ASIF."
        primary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
        secondary={{ label: "Partner With ASIF", href: "/partner-with-asif" }}
      />
    </>
  );
}
