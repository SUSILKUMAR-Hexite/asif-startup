import type { GalleryItem, InnovationProject, Mentor, Partner, Startup, Testimonial } from "./types";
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
    slug: "manikandan-thangarasu",
    name: "Manikandan Thangarasu",
    role: "Senior Technical Lead",
    organisation: "HCLTech",
    expertise: ["Product & Technology"],
    photo: {
      src: "/images/mentors/manikandan-thangarasu.jpg",
      alt: "Portrait of Manikandan Thangarasu",
      brief: "Mentor headshot (square)",
    },
    linkedin: "https://www.linkedin.com/in/manikandan--t",
  },
  {
    slug: "madhan-kumar",
    name: "Madhan Kumar",
    role: "Founder",
    organisation: "Power Integrated Solutions",
    expertise: ["Product & Technology", "Manufacturing & Operations"],
    photo: {
      src: "/images/mentors/madhan-kumar.jpg",
      alt: "Portrait of Madhan Kumar",
      brief: "Mentor headshot (square)",
    },
    linkedin: "https://www.linkedin.com/in/madhan-kumar-founder-powerintegrated",
  },
  {
    slug: "vigneshwaran-meganathan",
    name: "Vigneshwaran Meganathan",
    role: "Technical Lead",
    organisation: "Bahwan CyberTek",
    expertise: ["Product & Technology"],
    photo: {
      src: "/images/mentors/vigneshwaran-meganathan.jpg",
      alt: "Portrait of Vigneshwaran Meganathan",
      brief: "Mentor headshot (square)",
    },
    linkedin: "https://www.linkedin.com/in/vigneshwaran-meganathan-164010136",
  },
  {
    slug: "arunkumar-ramamurthy",
    name: "Arunkumar Ramamurthy (AKR)",
    role: "Innovation Ambassador",
    organisation: "Anna University",
    expertise: ["Business Strategy", "Social Enterprise"],
    photo: {
      src: "/images/mentors/arunkumar-ramamurthy.jpg",
      alt: "Portrait of Arunkumar Ramamurthy",
      brief: "Mentor headshot (square)",
    },
    linkedin: "https://www.linkedin.com/in/arunkumar-ramamurthy-akr-542977220",
  },
  {
    slug: "sakthivel-shanmugam",
    name: "Sakthivel Shanmugam",
    role: "Startup Ecosystem Enabler",
    organisation: "Makers Lab Consultant",
    expertise: ["Product & Technology", "Business Strategy"],
    photo: {
      src: "/images/mentors/sakthivel-shanmugam.jpg",
      alt: "Portrait of Sakthivel Shanmugam",
      brief: "Mentor headshot (square)",
    },
    linkedin: "https://www.linkedin.com/in/sakthivel-shanmugam-2766674a",
  },
  {
    slug: "vijay-ananth-sivapunniyam",
    name: "Vijay Ananth Sivapunniyam",
    role: "Chief Operating Officer",
    organisation: "LGTG Solutions Pvt. Ltd.",
    expertise: ["Product & Technology", "Business Strategy", "Finance & Fundraising"],
    photo: {
      src: "/images/mentors/vijay-ananth-sivapunniyam.jpg",
      alt: "Portrait of Vijay Ananth Sivapunniyam",
      brief: "Mentor headshot (square)",
    },
    linkedin: "https://www.linkedin.com/in/vijay-ananth-sivapunniyam-27758875",
  },
  {
    slug: "raja-r",
    name: "Raja R",
    role: "Head of Department, EEE",
    organisation: "RR Industries",
    expertise: ["Product & Technology", "Manufacturing & Operations"],
    photo: {
      src: "/images/mentors/raja-r.jpg",
      alt: "Portrait of Raja R",
      brief: "Mentor headshot (square)",
    },
  },
  {
    slug: "girivasan-k",
    name: "K. Girivasan",
    role: "Managing Director",
    organisation: "GK Tech Automation and Solutions",
    expertise: ["Manufacturing & Operations", "Product & Technology", "Business Strategy"],
    photo: {
      src: "/images/mentors/girivasan-k.jpg",
      alt: "Portrait of K. Girivasan",
      brief: "Mentor headshot (square)",
    },
  },
];

/**
 * Student Innovation Wall (Website Copy v2.0, Part 3 H13; Part 1 #8).
 * Card format: Project name | Problem | Solution | Technology | Stage (Idea, Validation, Prototype, Incubation, Startup).
 * An entry is shown ONLY when `confirmed: true`: the team has agreed and the stage label is honest.
 * Until at least one entry is confirmed, the wall shows the "Ideas wanted" placeholder.
 * The two examples from the copy are not yet verified, so they stay unconfirmed.
 */
export const innovationWall: InnovationProject[] = [
  {
    confirmed: false,
    name: "NalamPath",
    problem: "",
    solution: "Village Health Risk Mapper.",
    technology: "",
    stage: "Idea",
  },
  {
    confirmed: false,
    name: "Smart Energy Monitoring",
    problem: "",
    solution: "IoT-based energy monitoring solution.",
    technology: "IoT",
    stage: "Idea",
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
