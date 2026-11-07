import { CheckCircle2 } from "lucide-react";
import { collaborationAreas, prototypingSupport, ventureSupport } from "@/content/home";
import { media } from "@/content/media";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

/** Part 3 H7: Research & Prototyping (Real Photo 2). Names no lab or equipment until it is confirmed. */
export function ResearchPrototyping() {
  return (
    <section aria-labelledby="research-heading" className="section-y bg-canvas">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="shadow-lift relative aspect-[4/3] overflow-hidden rounded-[1.5rem] lg:order-2">
          <PhotoSlot image={media.photoProject} tint="mint" sizes="(min-width: 1024px) 50vw, 100vw" />
        </Reveal>
        <div>
          <SectionHeading
            id="research-heading"
            label="Research & Prototyping"
            title={
              <>
                From Concept <Highlight>to Prototype.</Highlight>
              </>
            }
            intro="ASIF supports research, experimentation, product design, hardware and software development, proof-of-concept creation and technology development."
          />
          <Reveal delay={0.1}>
            <h3 className="mt-8 text-lg">Where we can support you</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {prototypingSupport.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 aria-hidden="true" className="icon-gradient mt-0.5 size-5 shrink-0" />
                  <span className="text-navy font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Part 3 H8: Build Your Venture (Real Photo 3). Funding is facilitation only, never a promise. */
export function BuildYourVenture() {
  return (
    <section aria-labelledby="venture-heading" className="section-y container-site">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <SectionHeading
            id="venture-heading"
            label="Build Your Venture"
            title={
              <>
                Learn. Build. <Highlight>Protect. Fund.</Highlight>
              </>
            }
          />
          <Reveal className="shadow-lift relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.5rem]" delay={0.1}>
            <PhotoSlot image={media.photoTraining} tint="lavender" sizes="(min-width: 1024px) 40vw, 100vw" />
          </Reveal>
        </div>
        <Stagger className="flex flex-col gap-5 lg:col-span-7">
          {ventureSupport.map((v) => (
            <StaggerItem
              key={v.title}
              className="group border-line shadow-card hover:shadow-lift flex flex-col gap-5 rounded-[var(--radius-card-lg)] border bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 sm:flex-row sm:p-8"
            >
              <IconTile tint={v.tint} className="size-14 transition-transform duration-300 group-hover:scale-110">
                <Icon name={v.icon} className="size-6" />
              </IconTile>
              <div>
                <h3 className="text-xl">{v.title}</h3>
                <p className="mt-2.5 leading-relaxed">{v.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Part 3 H9: Industry & Academic Collaboration. */
export function IndustryCollaboration() {
  return (
    <section aria-labelledby="collab-heading" className="container-site pb-20 md:pb-28">
      <div className="bg-navy relative isolate overflow-hidden rounded-[1.75rem] p-7 sm:p-12">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 -z-10 size-96 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_45%,transparent),transparent)]"
        />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              light
              id="collab-heading"
              label="Industry & Academic Collaboration"
              title={
                <>
                  Connecting Academia, <Highlight>Industry &amp; Innovation.</Highlight>
                </>
              }
              intro="For industry: bring real problems to motivated young innovators."
            />
            <ButtonLink href="/partner-with-asif" variant="white" className="mt-8">
              Partner With ASIF
            </ButtonLink>
          </div>
          <ul className="flex flex-wrap gap-2.5 lg:col-span-6">
            {collaborationAreas.map((c) => (
              <li key={c} className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
