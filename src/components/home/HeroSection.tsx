import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroScenes } from "./HeroScenes";
import { RotatingWord } from "./RotatingWord";

const rise = (ms: number) => ({ animationDelay: `${ms}ms` });

/** One headline line that slides up from behind a mask. */
function RevealLine({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className="animate-reveal-up block" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

/** Circular rotating text badge (frosted, for use over photography) linking to Submit Your Idea. */
function Badge() {
  return (
    <Link
      href="/submit-your-idea"
      aria-label="Submit your idea"
      className="group absolute top-24 right-5 z-10 hidden size-32 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/30 transition hover:bg-white/20 md:flex lg:top-28 lg:right-8 xl:size-36"
    >
      <svg viewBox="0 0 100 100" aria-hidden="true" className="animate-spin-slow absolute inset-0 size-full">
        <defs>
          <path id="badge-circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
        </defs>
        <text className="fill-white font-semibold tracking-[0.18em] uppercase" style={{ fontSize: 8.4 }}>
          <textPath href="#badge-circle">Ideas · People · Possibilities ·</textPath>
        </text>
      </svg>
      <span className="bg-brand-button flex size-12 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)] transition duration-300 group-hover:rotate-45">
        <ArrowUpRight aria-hidden="true" className="size-6" />
      </span>
    </Link>
  );
}

/**
 * Home hero: a full-screen rounded photo frame cycling through four scenes of the
 * ASIF journey with a slow cinematic zoom, a large masked-reveal headline, and a scene navigator.
 */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="bg-[#faf7f2] px-2 pt-2 pb-20 sm:px-3 sm:pt-3 md:pb-24">
      <div className="bg-navy relative isolate flex min-h-[max(620px,calc(100svh-16px))] flex-col overflow-hidden rounded-[22px] sm:rounded-[28px] lg:h-[calc(100svh-24px)] lg:max-h-[1040px] lg:min-h-[680px]">
        {/* readability overlay (one layer: bottom fade, left fade and a purple glow) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_0%_100%,rgb(123_47_247/0.35),transparent_70%),linear-gradient(90deg,rgb(11_27_63/0.7)_0%,rgb(11_27_63/0.2)_55%,transparent_100%),linear-gradient(0deg,#0b1b3f_0%,rgb(11_27_63/0.45)_50%,rgb(11_27_63/0.3)_100%)]"
        />

        <Badge />

        <HeroScenes>
          <div className="max-w-3xl">
            <p
              className="animate-rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-medium text-white backdrop-blur-md"
              style={rise(0)}
            >
              <span className="bg-brand-button inline-flex size-6 items-center justify-center rounded-full">
                <MapPin aria-hidden="true" className="size-3.5" />
              </span>
              <span className="sm:hidden">{siteConfig.shortName}</span>
              <span className="hidden sm:inline">{siteConfig.name}</span> · {siteConfig.contact.locality}
            </p>

            <h1
              id="hero-heading"
              className="mt-6 text-[3.1rem] leading-[0.92] font-extrabold tracking-[-0.045em] text-white sm:text-7xl lg:text-[clamp(4.5rem,min(7.4vw,13vh),8.5rem)]"
            >
              <RevealLine delay={80}>Where Ideas</RevealLine>
              <RevealLine delay={200}>
                Take <span className="text-brand">Flight.</span>
              </RevealLine>
            </h1>

            <div className="animate-rise" style={rise(420)}>
              <p className="font-display mt-6 text-xl font-semibold text-white sm:text-2xl">Big Ideas. Bold Minds. Real Impact.</p>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-white/80">
                The launchpad of the {siteConfig.parentOrganisation} for{" "}
                <RotatingWord words={["students", "founders", "mentors", "partners"]} className="font-semibold text-white" /> ready to turn
                ideas into ventures.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/submit-your-idea" size="lg" variant="white">
                  Submit Your Idea
                </ButtonLink>
                <ButtonLink href="#about" size="lg" variant="outlineLight">
                  Explore ASIF
                </ButtonLink>
              </div>
            </div>
          </div>
        </HeroScenes>
      </div>
    </section>
  );
}
