import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Flag, Lightbulb, Target } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTASection } from "@/components/layout/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { IconTile, PendingNote, Pill, SampleBadge } from "@/components/ui/primitives";
import { getStartup, getStartups } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getStartups().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/startups/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getStartup(slug);
  if (!s) return {};
  return buildMetadata({
    title: `${s.name} — ${s.sector} Startup`,
    description: `${s.name}: ${s.tagline}. A ${s.stage.toLowerCase()} ${s.sector.toLowerCase()} startup supported by ASIF, Kumbakonam.`,
    path: `/startups/${slug}`,
    noIndex: s.isSample,
  });
}

export default async function StartupProfilePage({ params }: PageProps<"/startups/[slug]">) {
  const { slug } = await params;
  const s = getStartup(slug);
  if (!s) notFound();

  return (
    <>
      <section className="bg-canvas relative overflow-hidden pt-28 pb-14 md:pt-36">
        <div
          aria-hidden="true"
          className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
        />
        <div className="container-site relative">
          <Breadcrumbs
            items={[
              { label: "Startups", href: "/startups" },
              { label: s.name, href: `/startups/${s.slug}` },
            ]}
          />
          <div className="animate-rise mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="border-line shadow-card relative size-24 shrink-0 overflow-hidden rounded-3xl border bg-white">
              <PhotoSlot image={s.logo} compact sizes="96px" imgClassName="!object-contain p-2" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <SectionLabel>Startup Profile</SectionLabel>
                {s.isSample && <SampleBadge />}
              </div>
              <h1 className="mt-3 text-4xl sm:text-5xl">{s.name}</h1>
              <p className="text-body mt-2 text-lg">{s.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill className="bg-tint-lavender">Sector: {s.sector}</Pill>
                <Pill className="bg-tint-peach">Stage: {s.stage}</Pill>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-site grid gap-10 py-16 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="grid gap-5 md:grid-cols-2">
            <section
              aria-labelledby="problem-heading"
              className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-7"
            >
              <IconTile tint="peach">
                <Target aria-hidden="true" className="icon-gradient size-5" />
              </IconTile>
              <h2 id="problem-heading" className="mt-4 text-2xl">
                Problem
              </h2>
              <p className="mt-3 leading-relaxed">{s.problem}</p>
            </section>
            <section
              aria-labelledby="solution-heading"
              className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-7"
            >
              <IconTile tint="mint">
                <Lightbulb aria-hidden="true" className="icon-gradient size-5" />
              </IconTile>
              <h2 id="solution-heading" className="mt-4 text-2xl">
                Solution
              </h2>
              <p className="mt-3 leading-relaxed">{s.solution}</p>
            </section>
          </div>

          <section
            aria-labelledby="milestones-heading"
            className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-7"
          >
            <h2 id="milestones-heading" className="flex items-center gap-2 text-2xl">
              <Flag aria-hidden="true" className="icon-gradient size-5" /> Milestones
            </h2>
            {s.milestones.length > 0 ? (
              <ol className="border-line relative mt-6 space-y-5 border-l-2 pl-6">
                {s.milestones.map((m) => (
                  <li key={m.title} className="relative">
                    <span aria-hidden="true" className="bg-brand absolute top-1.5 -left-[31px] size-3 rounded-full ring-4 ring-white" />
                    <p className="text-purple-deep text-sm font-semibold">{m.date}</p>
                    <p className="text-navy font-medium">{m.title}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <PendingNote className="mt-4">Milestones will be added as the venture progresses.</PendingNote>
            )}
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <section
            aria-labelledby="founders-heading"
            className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-7"
          >
            <h2 id="founders-heading" className="text-xl">
              Founders
            </h2>
            <ul className="mt-4 space-y-3">
              {s.founders.map((f) => (
                <li key={f.name} className="flex items-center justify-between gap-3">
                  <span>
                    <span className="text-navy block font-medium">{f.name}</span>
                    <span className="text-muted text-sm">{f.role}</span>
                  </span>
                  {f.linkedin && (
                    <a
                      href={f.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${f.name} on LinkedIn`}
                      className="text-[#0a66c2]"
                    >
                      <SocialIcon name="linkedin" className="size-5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
          {s.website && (
            <ButtonLink
              href={s.website}
              target="_blank"
              rel="noopener noreferrer"
              variant="navy"
              className="w-full"
              arrow={false}
              icon={<ExternalLink aria-hidden="true" className="size-4" />}
            >
              Visit Website
            </ButtonLink>
          )}
        </aside>
      </div>

      <CTASection
        title="Discover More ASIF Ventures"
        text="Browse the full portfolio — or apply for incubation and build your own venture with ASIF."
        primary={{ label: "View More Startups", href: "/startups" }}
        secondary={{ label: "Apply for Incubation", href: "/apply-for-incubation" }}
      />
    </>
  );
}
