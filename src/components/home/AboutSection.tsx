import Image from "next/image";
import { aboutIntro, vmvf } from "@/content/about";
import { media } from "@/content/media";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import mark from "../../../public/brand/asif-mark.webp";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y container-site">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative self-start lg:sticky lg:top-28 lg:col-span-5">
          <div className="shadow-lift relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <PhotoSlot image={media.aboutCampus} tint="peach" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="border-line shadow-lift absolute right-4 -bottom-6 left-4 flex items-center gap-4 rounded-2xl border bg-white p-4 sm:right-[-1rem] sm:left-auto sm:w-72">
            <Image src={mark} alt="" width={48} height={48} className="size-12 shrink-0" />
            <p className="text-body text-sm leading-snug">
              An initiative of the <strong className="text-navy font-semibold">{siteConfig.parentOrganisation}</strong>, Kumbakonam
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-6">
          <SectionHeading
            id="about-heading"
            label="About ASIF"
            title={
              <>
                More Than an Incubator. <Highlight>A Launchpad for Possibilities.</Highlight>
              </>
            }
          />
          <Reveal className="mt-6 space-y-4 text-lg leading-relaxed" delay={0.1}>
            {aboutIntro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
            {vmvf.map((c) => (
              <StaggerItem
                key={c.key}
                className="group border-line shadow-card hover:shadow-lift rounded-[var(--radius-card)] border bg-white p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <IconTile tint={c.tint} className="size-11 transition-transform duration-300 group-hover:scale-110">
                    <Icon name={c.icon} className="size-5" />
                  </IconTile>
                  <h3 className="text-lg">{c.title}</h3>
                </div>
                <p className="mt-3 text-[0.95rem] leading-relaxed">{c.text}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-10" delay={0.1}>
            <ButtonLink href="/about#our-story" variant="navy">
              Our Story
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
