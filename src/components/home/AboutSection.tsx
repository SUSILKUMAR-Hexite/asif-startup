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
            {/* initiative card, sitting inside the photo along its bottom edge */}
            <div className="shadow-lift absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-white/95 p-4 backdrop-blur sm:inset-x-5 sm:bottom-5">
              <Image src={mark} alt="" width={48} height={48} unoptimized className="size-12 shrink-0" />
              <p className="text-body text-sm leading-snug">
                An initiative of the <strong className="text-navy font-semibold">{siteConfig.parentOrganisation}</strong>, Kumbakonam
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-6">
          <SectionHeading
            id="about-heading"
            label="About ASIF"
            title={
              <>
                More Than an Incubator. <Highlight>An Innovation &amp; Entrepreneurship Ecosystem.</Highlight>
              </>
            }
          />
          <Reveal className="mt-6 space-y-4 text-lg leading-relaxed" delay={0.1}>
            {aboutIntro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
            {vmvf.slice(0, 2).map((c) => (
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
            <ButtonLink href="/about" variant="navy">
              Our Story
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
