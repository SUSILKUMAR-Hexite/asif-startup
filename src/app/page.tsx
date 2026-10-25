import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { InnovationPillars } from "@/components/home/InnovationPillars";
import { ImpactNumbers } from "@/components/home/ImpactNumbers";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { InnovationJourney } from "@/components/home/InnovationJourney";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { FeaturedAndUpcoming, PartnersSection, TestimonialsSection } from "@/components/home/Highlights";
import { JoinEcosystem } from "@/components/home/JoinEcosystem";
import { ContactSection } from "@/components/home/ContactSection";
import { getFeaturedStartups, getImpactMetrics, getPartners, getProgrammes, getTestimonials, getUpcomingEvents } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  ...buildMetadata({
    title: "ASIF — Startup Incubator in Kumbakonam | Where Ideas Take Flight",
    description:
      "ANNAI Startup & Innovation Foundation (ASIF) is a startup incubator in Kumbakonam and innovation foundation in Thanjavur District, supporting student startups across Tamil Nadu. Submit your idea or apply for incubation.",
    path: "/",
  }),
  title: { absolute: "ASIF — Startup Incubator in Kumbakonam | Where Ideas Take Flight" },
};

/** Home page — PDF §3: sections 1–10 in approved order, plus the recommended additions. */
export default function HomePage() {
  const upcoming = getUpcomingEvents(3);
  return (
    <>
      {/* 1. Header — rendered by the root layout */}
      {/* 2 */}
      <HeroSection />
      {/* 3 */}
      <InnovationPillars />
      {/* + Impact numbers (after pillar strip) */}
      <ImpactNumbers metrics={getImpactMetrics()} />
      {/* 4 */}
      <AboutSection />
      {/* 5 */}
      <ServicesSection />
      {/* 6 */}
      <InnovationJourney />
      {/* 7 */}
      <ProgramsSection programmes={getProgrammes()} upcoming={upcoming} />
      {/* + Featured startups & upcoming events (after Programs) */}
      <FeaturedAndUpcoming startups={getFeaturedStartups(4)} events={upcoming} />
      {/* + Testimonials (before Join) */}
      <TestimonialsSection items={getTestimonials()} />
      {/* 8 */}
      <JoinEcosystem />
      {/* + Partners (before Contact) */}
      <PartnersSection items={getPartners()} />
      {/* 9 */}
      <ContactSection />
      {/* 10. Footer — rendered by the root layout */}
    </>
  );
}
