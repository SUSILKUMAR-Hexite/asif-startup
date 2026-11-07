import type { Metadata } from "next";
import { mentorKinds, partnerKinds } from "@/content/home";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { MentorsExplorer } from "@/components/content/DirectoryExplorers";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Highlight } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { getMentors } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

/** SEO (Part 6). */
export const metadata: Metadata = buildMetadata({
  title: "Mentors & Partners | ASIF",
  absoluteTitle: true,
  description: "Become a mentor or partner with ASIF to support young innovators and startups.",
  path: "/mentors",
});

/** Mentors & Partners page (Part 4). Names and logos appear only after written confirmation. */
export default function MentorsPage() {
  const mentors = getMentors();
  const blocks = [
    {
      id: "mentors",
      title: "Mentors",
      icon: "users" as const,
      tint: "mint" as const,
      text: "Share hard-won experience with young founders. Honest, practical advice shortens the path from idea to venture.",
      listLabel: "Mentors we welcome",
      items: mentorKinds,
      cta: { label: "Become a Mentor", href: "/become-a-mentor" },
    },
    {
      id: "partners",
      title: "Partners",
      icon: "handshake" as const,
      tint: "blue" as const,
      text: "Work with ASIF on problem statements, sponsored projects, R&D, hackathons, pilots and talent.",
      listLabel: "Partners we welcome",
      items: partnerKinds,
      cta: { label: "Partner With ASIF", href: "/partner-with-asif" },
    },
  ];
  return (
    <>
      <PageBanner
        image={media.bannerMentors}
        label="Mentors & Partners"
        crumbs={[{ label: "Mentors & Partners", href: "/mentors" }]}
        title={
          <>
            Build With the <Highlight>Right People</Highlight>
          </>
        }
      />

      <section aria-label="Mentors and partners" className="section-y container-site">
        <div className="grid gap-6 lg:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal
              key={b.id}
              delay={i * 0.1}
              className="border-line shadow-card flex h-full scroll-mt-28 flex-col rounded-[var(--radius-card-lg)] border bg-white p-7 sm:p-10"
            >
              <div id={b.id} className="flex items-center gap-4">
                <IconTile tint={b.tint} className="size-14">
                  <Icon name={b.icon} className="size-6" />
                </IconTile>
                <h2 className="text-3xl">{b.title}</h2>
              </div>
              <p className="text-body mt-5 text-lg leading-relaxed">{b.text}</p>
              <h3 className="font-display text-brand-deep mt-7 text-xs font-semibold tracking-[0.2em] uppercase">{b.listLabel}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {b.items.map((item) => (
                  <li key={item} className="bg-canvas text-navy rounded-full px-3.5 py-1.5 text-sm font-medium">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink href={b.cta.href} variant={i === 0 ? "navy" : "gradient"}>
                  {b.cta.label}
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mentor profiles appear only once real, confirmed mentors are added. */}
      {mentors.length > 0 && <MentorsExplorer mentors={mentors} />}
    </>
  );
}
