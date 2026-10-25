import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import { advisoryBoard, annaiGroup, infrastructure, leadership, ourStory, vmvf } from "@/content/about";
import { media } from "@/content/media";
import type { Person } from "@/content/types";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile, PendingNote, SampleBadge } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Innovation Foundation in Thanjavur District",
  description:
    "Learn about ANNAI Startup & Innovation Foundation (ASIF), the innovation foundation of the Annai Group of Institutions in Kumbakonam, Thanjavur — our story, vision, mission, values, team and infrastructure.",
  path: "/about",
});

function PeopleGrid({ people, emptyTitle, emptyText }: { people: Person[]; emptyTitle: string; emptyText: string }) {
  if (people.length === 0) {
    return (
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="border-navy/15 flex flex-col items-center rounded-[var(--radius-card)] border border-dashed bg-white p-6 text-center"
          >
            <span className="bg-canvas flex size-20 items-center justify-center rounded-full">
              <UserRound aria-hidden="true" className="text-navy/25 size-8" />
            </span>
            <p className="font-display text-navy/60 mt-4 font-semibold">{emptyTitle}</p>
            <p className="text-muted mt-1 text-sm">{emptyText}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {people.map((p) => (
        <StaggerItem key={p.name} className="border-line shadow-card rounded-[var(--radius-card)] border bg-white p-6 text-center">
          {p.isSample && <SampleBadge />}
          <div className="relative mx-auto mt-2 size-24 overflow-hidden rounded-full">
            <PhotoSlot image={p.photo} compact sizes="96px" />
          </div>
          <h3 className="mt-4 text-lg">{p.name}</h3>
          <p className="text-muted text-sm">{p.role}</p>
          {p.bio && <p className="mt-3 text-sm">{p.bio}</p>}
          {p.linkedin && (
            <a
              href={p.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-[#0a66c2]"
              aria-label={`${p.name} on LinkedIn`}
            >
              <SocialIcon name="linkedin" className="size-5" />
            </a>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageBanner
        image={media.bannerAbout}
        label="About ASIF"
        crumbs={[{ label: "About", href: "/about" }]}
        title={
          <>
            Building the Place Where <Highlight>Ideas Take Flight.</Highlight>
          </>
        }
        intro="ASIF connects students and early-stage founders in Kumbakonam and the Thanjavur region with the people, programmes and infrastructure they need to start something real."
      />

      {/* Our Story */}
      <section id="our-story" aria-labelledby="story-heading" className="section-y container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="story-heading" label="Our Story" title="Why ASIF Exists" />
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

      {/* Vision, Mission, Values, Focus */}
      <section aria-labelledby="vmvf-heading" className="section-y bg-canvas">
        <div className="container-site">
          <SectionHeading
            align="center"
            id="vmvf-heading"
            label="What Guides Us"
            title={
              <>
                Vision, Mission, Values <Highlight>&amp; Focus</Highlight>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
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
                  {c.points && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.points.map((pt) => (
                        <li key={pt} className="bg-tint-mint text-navy rounded-full px-3.5 py-1 text-sm font-medium">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Leadership & Team */}
      <section id="team" aria-labelledby="team-heading" className="section-y container-site">
        <SectionHeading
          id="team-heading"
          label="Leadership & Team"
          title="The People Behind ASIF"
          intro="The team that runs ASIF's programmes, supports founders and manages partnerships day to day."
        />
        <PeopleGrid people={leadership} emptyTitle="Profile to be announced" emptyText="Leadership profiles will be published shortly." />
      </section>

      {/* Advisory Board */}
      <section id="advisory-board" aria-labelledby="advisory-heading" className="container-site pb-20">
        <SectionHeading
          id="advisory-heading"
          label="Advisory Board"
          title="Guidance from Experience"
          intro="Advisors from industry, academia and the startup ecosystem who help shape ASIF's direction and programmes."
        />
        <PeopleGrid
          people={advisoryBoard}
          emptyTitle="Advisor to be announced"
          emptyText="Advisory board members will be introduced here."
        />
      </section>

      {/* Infrastructure */}
      <section id="infrastructure" aria-labelledby="infra-heading" className="section-y bg-canvas">
        <div className="container-site">
          <SectionHeading
            id="infra-heading"
            label="Infrastructure"
            title={
              <>
                Space to Think. <Highlight>Tools to Build.</Highlight>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-6 lg:grid-cols-2">
            {infrastructure.map((f, i) => (
              <StaggerItem
                key={f.title}
                className="border-line shadow-card overflow-hidden rounded-[var(--radius-card-lg)] border bg-white"
              >
                <div className="relative aspect-[16/9]">
                  <PhotoSlot
                    image={i === 0 ? media.incubationSpace : media.labs}
                    tint={i === 0 ? "peach" : "blue"}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3">
                    <IconTile tint={i === 0 ? "peach" : "blue"}>
                      <Icon name={f.icon} className="size-6" />
                    </IconTile>
                    <h3 className="text-2xl">{f.title}</h3>
                  </div>
                  <p className="mt-4 text-lg leading-relaxed">{f.text}</p>
                  <PendingNote className="mt-5">{f.detailsPending}</PendingNote>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Annai Group */}
      <section id="annai-group" aria-labelledby="annai-heading" className="section-y container-site">
        <div className="border-line shadow-card grid items-center gap-10 rounded-[1.75rem] border bg-white p-7 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="annai-heading" label="Annai Group of Institutions" title={annaiGroup.heading} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {annaiGroup.text.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            {annaiGroup.website && (
              <ButtonLink href={annaiGroup.website} variant="outline" className="mt-8" target="_blank" rel="noopener noreferrer">
                Visit Annai Group of Institutions
              </ButtonLink>
            )}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] lg:col-span-5">
            <PhotoSlot image={media.annaiGroup} tint="mint" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <CTASection
        note="Ideas · People · Possibilities"
        title="Have an Idea Worth Building?"
        text="Tell us about the problem you want to solve. We'll help you work out the next step."
        primary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
        secondary={{ label: "Explore What We Do", href: "/what-we-do" }}
      />
    </>
  );
}
