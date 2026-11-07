import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { Icon } from "@/components/ui/Icon";
import { Highlight } from "@/components/ui/SectionHeading";
import { IconTile, tintClass } from "@/components/ui/primitives";
import { buildMetadata } from "@/lib/seo";

/** SEO (Part 6). */
export const metadata: Metadata = buildMetadata({
  title: "What We Do | 8 Pillars of Innovation | ASIF",
  absoluteTitle: true,
  description:
    "Ideation, incubation, prototyping, skill development, IPR, funding facilitation, industry collaboration and deep-tech support at ASIF.",
  path: "/what-we-do",
});

/**
 * What We Do (Part 4): the 8 pillars in detail. Each pillar uses the same block
 * (heading, description, For, Benefit) and has the anchor given in the copy.
 */
export default function WhatWeDoPage() {
  return (
    <>
      <PageBanner
        image={media.bannerWhatWeDo}
        label="What We Do"
        crumbs={[{ label: "What We Do", href: "/what-we-do" }]}
        title={
          <>
            One Foundation. <Highlight>Eight Ways to Grow Your Idea.</Highlight>
          </>
        }
        intro="Eight connected pillars take you from the first spark of an idea to a venture ready for customers, partners and funding."
      >
        <nav aria-label="Pillars on this page" className="mt-8 flex flex-wrap gap-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`#${s.slug}`}
              className="border-navy/10 text-navy hover:border-navy/30 rounded-full border bg-white px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5"
            >
              <span className="text-muted mr-1.5">{s.number}</span>
              {s.title}
            </Link>
          ))}
        </nav>
      </PageBanner>

      <div className="container-site section-y space-y-6">
        {services.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-heading`}
            className="border-line shadow-card scroll-mt-28 overflow-hidden rounded-[1.75rem] border bg-white"
          >
            <div className="grid lg:grid-cols-12">
              <div className={`relative p-7 sm:p-10 lg:col-span-6 ${tintClass[s.tint]}`}>
                <span
                  aria-hidden="true"
                  data-n={s.number}
                  className="font-display text-navy/[0.07] absolute top-4 right-6 text-7xl font-bold before:content-[attr(data-n)]"
                />
                <IconTile tint={s.tint} className="size-16 bg-white">
                  <Icon name={s.icon} className="size-7" />
                </IconTile>
                <h2 id={`${s.slug}-heading`} className="mt-6 text-3xl">
                  {s.number} {s.title}
                </h2>
                <p className="text-navy/80 mt-4 text-lg leading-relaxed">{s.description}</p>
              </div>
              <dl className="grid content-center gap-6 p-7 sm:grid-cols-2 sm:p-10 lg:col-span-6 lg:grid-cols-1">
                <div>
                  <dt className="font-display text-brand-deep text-xs font-semibold tracking-[0.2em] uppercase">For</dt>
                  <dd className="text-navy mt-2 text-lg">{s.audience}</dd>
                </div>
                <div>
                  <dt className="font-display text-brand-deep text-xs font-semibold tracking-[0.2em] uppercase">Benefit</dt>
                  <dd className="text-navy mt-2 text-lg">{s.benefit}</dd>
                </div>
              </dl>
            </div>
          </section>
        ))}
      </div>

      <CTASection
        note="Innovate • Collaborate • Create • Impact"
        title="How Would You Like to Engage?"
        text="Whether you are building a venture or helping others build theirs, there is a place for you at ASIF."
        primary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
        secondary={{ label: "Apply for Incubation", href: "/apply-for-incubation" }}
      />
    </>
  );
}
