import type { GalleryItem, ImpactMetric, Mentor, Partner, Startup, Testimonial } from "./types";
import { representativeGallery } from "./media";

/**
 * Community content: startups, mentors, testimonials, partners, gallery, impact.
 *
 * Only real, approved entries may be added without `isSample`.
 * Entries flagged `isSample: true` exist purely to preview layouts and are
 * hidden whenever SHOW_SAMPLE_CONTENT is off (the production default).
 */

export { sectorOptions as startupSectors, startupStageOptions as startupStages } from "@/lib/forms/options";

export const startups: Startup[] = [
  {
    isSample: true,
    featured: true,
    slug: "sample-agritech-venture",
    name: "Sample Venture A",
    logo: { src: null, alt: "Sample startup logo", brief: "Startup logo (square)" },
    tagline: "Layout preview — replace with a real ASIF startup",
    sector: "Agritech",
    stage: "Prototype / MVP",
    problem: "Placeholder problem statement. Replace with the startup's own description of the problem it addresses.",
    solution: "Placeholder solution summary. Replace with the startup's approved description of its product or service.",
    founders: [{ name: "Founder name", role: "Co-founder" }],
    milestones: [{ date: "YYYY-MM", title: "Milestone to be supplied" }],
  },
  {
    isSample: true,
    featured: true,
    slug: "sample-healthtech-venture",
    name: "Sample Venture B",
    logo: { src: null, alt: "Sample startup logo", brief: "Startup logo (square)" },
    tagline: "Layout preview — replace with a real ASIF startup",
    sector: "Healthtech",
    stage: "Validation",
    problem: "Placeholder problem statement.",
    solution: "Placeholder solution summary.",
    founders: [{ name: "Founder name", role: "Founder" }],
    milestones: [],
  },
  {
    isSample: true,
    featured: true,
    slug: "sample-edtech-venture",
    name: "Sample Venture C",
    logo: { src: null, alt: "Sample startup logo", brief: "Startup logo (square)" },
    tagline: "Layout preview — replace with a real ASIF startup",
    sector: "Edtech",
    stage: "Early Traction",
    problem: "Placeholder problem statement.",
    solution: "Placeholder solution summary.",
    founders: [{ name: "Founder name", role: "Founder" }],
    milestones: [],
  },
];

export { mentorExpertiseOptions as mentorExpertise } from "@/lib/forms/options";

export const mentors: Mentor[] = [
  {
    isSample: true,
    slug: "sample-mentor-1",
    name: "Mentor Name",
    role: "Role / Designation",
    organisation: "Organisation",
    expertise: ["Product & Technology", "Business Strategy"],
    photo: { src: null, alt: "Mentor photo", brief: "Mentor headshot (square)" },
  },
  {
    isSample: true,
    slug: "sample-mentor-2",
    name: "Mentor Name",
    role: "Role / Designation",
    organisation: "Organisation",
    expertise: ["Finance & Fundraising"],
    photo: { src: null, alt: "Mentor photo", brief: "Mentor headshot (square)" },
  },
  {
    isSample: true,
    slug: "sample-mentor-3",
    name: "Mentor Name",
    role: "Role / Designation",
    organisation: "Organisation",
    expertise: ["Marketing & Sales", "Design & UX"],
    photo: { src: null, alt: "Mentor photo", brief: "Mentor headshot (square)" },
  },
];

/** Real quotes only, with the person's consent. Section is hidden while empty. */
export const testimonials: Testimonial[] = [];

/** Real partner logos only, with permission. Section is hidden while empty. */
export const partners: Partner[] = [];

/**
 * Past events gallery. Currently representative photos (flagged `isStock`, shown with a
 * "Representative photo" note). Replace with real ASIF event photos and captions.
 */
export const gallery: GalleryItem[] = representativeGallery.map((image) => ({ image, caption: image.alt, isStock: true }));

/**
 * Impact numbers (PDF "recommended additions"). Set real values when available.
 * The section is hidden until at least one value is non-null.
 */
export const impactMetrics: ImpactMetric[] = [
  { label: "Ideas received", value: null, suffix: "+" },
  { label: "Startups incubated", value: null },
  { label: "Mentors", value: null, suffix: "+" },
  { label: "Events held", value: null, suffix: "+" },
];
