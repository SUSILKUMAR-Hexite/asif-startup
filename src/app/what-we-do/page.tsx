import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { journey, services } from "@/content/services";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile, tintClass } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "What We Do — Incubation, Mentorship & Innovation Programmes",
  description:
    "Explore ASIF's six services for student startups in Tamil Nadu: innovation & ideation, startup incubation, mentorship, prototyping, entrepreneurship development and industry collaboration.",
  path: "/what-we-do",
});

export default function WhatWeDoPage() {
  return (
    <>
      <PageBanner
        image={media.bannerWhatWeDo}
        label="What We Do"
        crumbs={[{ label: "What We Do", href: "/what-we-do" }]}
        title={
          <>
            Your Idea. <Highlight>Our Ecosystem.</Highlight>
          </>
        }
        intro="Six connected services cover every stage of an early venture. Start wherever you are — and move to the next stage when you're ready."
      >
        <nav aria-label="Services on this page" className="mt-8 flex flex-wrap gap-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`#${s.slug}`}
              className="border-navy/10 text-navy hover:border-navy/30 rounded-full border bg-white px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5"
            >
              {s.title}
            </Link>
          ))}
        </nav>
      </PageBanner>

      {/* Overview */}
      <section aria-labelledby="overview-heading" className="section-y container-site">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="overview-heading" label="Overview" title="One Pathway, Many Entry Points" />
          </div>
          <Reveal className="space-y-4 text-lg leading-relaxed lg:col-span-7">
            <p>
              ASIF is designed around the way ventures actually grow. A student might begin with an innovation challenge, sharpen an idea in
              a bootcamp, test it with users through prototyping support and then apply for incubation. A founder with a working product
              might join directly at the incubation stage and draw on mentors and industry partners from day one.
            </p>
            <p>
              Whichever route you take, each service is connected to the next — so the progress you make in one carries into the others.
            </p>
          </Reveal>
        </div>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((j) => (
            <li key={j.step} className="border-line bg-canvas flex items-center gap-4 rounded-2xl border px-5 py-4">
              <span className="font-display text-brand text-2xl font-bold">{j.step}</span>
              <span className="font-display text-navy text-lg font-semibold">{j.title}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Six service blocks */}
      <div className="container-site space-y-8 pb-8">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-heading`}
            className="border-line shadow-card scroll-mt-28 overflow-hidden rounded-[1.75rem] border bg-white"
          >
            <div className="grid lg:grid-cols-12">
              <div className={`relative p-7 sm:p-10 lg:col-span-5 ${tintClass[s.tint]}`}>
                {/* Decorative step number via CSS content, so it is not treated as page text */}
                <span
                  aria-hidden="true"
                  data-n={`0${i + 1}`}
                  className="font-display text-navy/[0.06] absolute top-4 right-6 text-7xl font-bold before:content-[attr(data-n)]"
                />
                <IconTile tint={s.tint} className="size-16 bg-white">
                  <Icon name={s.icon} className="size-7" />
                </IconTile>
                <h2 id={`${s.slug}-heading`} className="mt-6 text-3xl">
                  {s.title}
                </h2>
                <p className="text-navy/80 mt-4 text-lg leading-relaxed">{s.overview}</p>
                <dl className="mt-6 space-y-3 text-[0.95rem]">
                  <div>
                    <dt className="font-display text-navy font-semibold">Who it&apos;s for</dt>
                    <dd>{s.audience}</dd>
                  </div>
                  <div>
                    <dt className="font-display text-navy font-semibold">Key benefit</dt>
                    <dd>{s.benefit}</dd>
                  </div>
                </dl>
              </div>
              <div className="grid gap-8 p-7 sm:p-10 md:grid-cols-2 lg:col-span-7">
                <div>
                  <h3 className="text-lg">What you get</h3>
                  <ul className="mt-4 space-y-3">
                    {s.whatYouGet.map((w) => (
                      <li key={w} className="flex gap-3">
                        <CheckCircle2 aria-hidden="true" className="icon-gradient mt-0.5 size-5 shrink-0" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-lg">Eligibility</h3>
                  <ul className="mt-4 space-y-3">
                    {s.eligibility.map((e) => (
                      <li key={e} className="flex gap-3">
                        <span aria-hidden="true" className="bg-brand mt-2.5 size-1.5 shrink-0 rounded-full" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <ButtonLink href={s.cta.href} variant={i % 2 ? "navy" : "gradient"}>
                      {s.cta.label}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
        <p className="text-muted px-1 text-sm">
          Eligibility criteria are indicative and may vary by programme cohort. Contact the ASIF team if you are unsure which service fits
          your stage.
        </p>
      </div>

      <CTASection
        note="Innovate · Collaborate · Create · Impact"
        title="Ready to Build Your Startup with ASIF?"
        text="If you have a validated idea or an early prototype, apply for incubation and tell us where you need support."
        primary={{ label: "Apply for Incubation", href: "/apply-for-incubation" }}
        secondary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
      />
    </>
  );
}
