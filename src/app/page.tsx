import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { WhoWeSupport } from "@/components/home/WhoWeSupport";
import { ServicesSection } from "@/components/home/ServicesSection";
import { InnovationJourney } from "@/components/home/InnovationJourney";
import { InnovationDomains } from "@/components/home/InnovationDomains";
import { BuildYourVenture, IndustryCollaboration, ResearchPrototyping } from "@/components/home/BuildSections";
import { EcosystemSection } from "@/components/home/Ecosystem";
import { InAction } from "@/components/home/InAction";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { InnovationWall } from "@/components/home/InnovationWall";
import { MentorsPartners, StartupsVentures } from "@/components/home/CommunitySections";
import { JoinEcosystem } from "@/components/home/JoinEcosystem";
import { getFeaturedStartups, getInnovationWall, getProgrammes, getUpcomingEvents } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

/** SEO (Part 6). */
export const metadata: Metadata = buildMetadata({
  title: "ASIF | Innovation & Startup Foundation, Kumbakonam",
  absoluteTitle: true,
  description:
    "ASIF, the innovation, incubation and entrepreneurship foundation of Annai Group of Institutions, Kumbakonam. Submit your idea or apply for incubation.",
  path: "/",
});

/**
 * Homepage (Part 3), 16 sections in the copy's FLOW: Hero, About, Who We Support, What We Do, Journey,
 * Domains, Research & Prototyping, Build Your Venture, Industry & Academic Collaboration, Ecosystem,
 * ASIF in Action, Programmes, Student Innovation Wall, Startups, Mentors & Partners, Join ASIF.
 */
export default function HomePage() {
  const upcoming = getUpcomingEvents(3);
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhoWeSupport />
      <ServicesSection />
      <InnovationJourney />
      <InnovationDomains />
      <ResearchPrototyping />
      <BuildYourVenture />
      <IndustryCollaboration />
      <EcosystemSection />
      <InAction />
      <ProgramsSection programmes={getProgrammes()} upcoming={upcoming} />
      <InnovationWall projects={getInnovationWall()} />
      <StartupsVentures startups={getFeaturedStartups(4)} />
      <MentorsPartners />
      <JoinEcosystem />
    </>
  );
}
