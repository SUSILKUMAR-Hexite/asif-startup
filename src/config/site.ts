/**
 * Central site configuration.
 *
 * Every value set to `null` is information that has NOT been supplied yet.
 * The UI shows a neutral "to be announced" state for nulls and never invents
 * a value. Fill these in once ASIF confirms them (see CONTENT-NEEDED.md).
 */

export const siteConfig = {
  name: "ANNAI Startup & Innovation Foundation",
  shortName: "ASIF",
  tagline: "Where Ideas Take Flight.",
  supportingTagline: "Big Ideas. Bold Minds. Real Impact.",
  parentOrganisation: "Annai Group of Institutions",
  description:
    "ANNAI Startup & Innovation Foundation (ASIF) is the startup incubator and innovation foundation of the Annai Group of Institutions in Kumbakonam, Thanjavur District — helping students and early-stage founders in Tamil Nadu turn ideas into ventures.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_IN",

  contact: {
    /** Street address of the ASIF / Annai campus — not yet supplied. */
    streetAddress: null as string | null,
    locality: "Kumbakonam",
    district: "Thanjavur District",
    region: "Tamil Nadu",
    postalCode: null as string | null,
    country: "India",
    countryCode: "IN",
    phone: null as string | null,
    email: null as string | null,
    /** Google Maps search used for the embedded map until an exact address is set. */
    mapQuery: "Kumbakonam, Thanjavur District, Tamil Nadu",
    officeHours: null as string | null,
  },

  /** Social profiles — only non-null entries are rendered. */
  social: {
    linkedin: null as string | null,
    instagram: null as string | null,
    x: null as string | null,
    youtube: null as string | null,
    facebook: null as string | null,
  },
} as const;

export type SocialKey = keyof typeof siteConfig.social;

export const socialLabels: Record<SocialKey, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  x: "X (Twitter)",
  youtube: "YouTube",
  facebook: "Facebook",
};

export function activeSocialLinks() {
  return (Object.keys(siteConfig.social) as SocialKey[])
    .filter((key) => Boolean(siteConfig.social[key]))
    .map((key) => ({ key, label: socialLabels[key], href: siteConfig.social[key] as string }));
}

export const fullAddressLine = [
  siteConfig.contact.streetAddress,
  siteConfig.contact.locality,
  siteConfig.contact.district,
  siteConfig.contact.region,
  siteConfig.contact.postalCode,
]
  .filter(Boolean)
  .join(", ");

/** Primary navigation (PDF §5: header menu). */
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Programs", href: "/programs" },
  { label: "Startups", href: "/startups" },
  { label: "Mentors", href: "/mentors" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;

export const applyNav = [
  { label: "Submit Your Idea", href: "/submit-your-idea" },
  { label: "Apply for Incubation", href: "/apply-for-incubation" },
  { label: "Become a Mentor", href: "/become-a-mentor" },
] as const;

/** Footer tag links (PDF §3 row 10). Each points to the page that best represents it. */
export const tagLinks = [
  { label: "Ideas", href: "/submit-your-idea" },
  { label: "Innovation", href: "/what-we-do#innovation-ideation" },
  { label: "Entrepreneurship", href: "/what-we-do#entrepreneurship-development" },
  { label: "Impact", href: "/about#focus" },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
] as const;
