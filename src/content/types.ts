/**
 * Content models. These interfaces are the contract between the pages and
 * whatever content source backs them (the typed files in /src/content today,
 * a CMS such as Sanity tomorrow). Pages only ever import from `@/lib/content`.
 */

export type ImageAsset = {
  /** Path under /public or a remote URL allowed in next.config. `null` = not yet supplied. */
  src: string | null;
  alt: string;
  /** What the photo should show — used as the placeholder caption until `src` is set. */
  brief: string;
  width?: number;
  height?: number;
};

export type Tint = "blue" | "peach" | "mint" | "lavender";

/** Marks demo entries. Sample content is only rendered when SHOW_SAMPLE_CONTENT is on. */
type Sampleable = { isSample?: boolean };

/** One of the eight ASIF pillars (Website Copy v2.0, Part 3 H4 and Part 4 "What We Do"). */
export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: IconName;
  tint: Tint;
  /** Homepage card line (Part 3 H4). */
  summary: string;
  /** What We Do page description (Part 4). */
  description: string;
  audience: string;
  benefit: string;
  cta: { label: string; href: string };
};

/** The four programmes that have their own subpage (Part 2: "Programs (+ 4 subpages)"). */
export type ProgrammeType = "innovation-challenges" | "startup-bootcamps" | "founder-talks-mentorship" | "startup-showcases-demo-days";

/** A programme listed on the Programs page without its own subpage. */
export type ProgrammeListing = { slug: string; title: string; summary: string };

export type Speaker = {
  name: string;
  role: string;
  organisation: string;
  photo?: ImageAsset;
};

export type AgendaItem = { time: string; title: string; detail?: string };

/** A recurring programme format (always present) — e.g. "Startup Bootcamps". */
export type Programme = {
  slug: ProgrammeType;
  title: string;
  tint: Tint;
  image: ImageAsset;
  summary: string;
  about: string[];
  format: string[];
  audience: string;
  outcomes: string[];
};

/** A dated edition / event. Only real, confirmed events belong here. */
export type ProgrammeEvent = Sampleable & {
  slug: string;
  title: string;
  type: ProgrammeType;
  /** ISO date (YYYY-MM-DD) or ISO date-time. */
  startDate: string;
  endDate?: string;
  venue: string;
  summary: string;
  about: string[];
  agenda: AgendaItem[];
  speakers: Speaker[];
  registration: "open" | "closed" | "coming-soon";
  image: ImageAsset;
};

export type StartupStage = "Ideation" | "Validation" | "Prototype / MVP" | "Early Traction" | "Growth";

export type Startup = Sampleable & {
  slug: string;
  name: string;
  logo: ImageAsset;
  tagline: string;
  sector: string;
  stage: StartupStage;
  problem: string;
  solution: string;
  founders: { name: string; role: string; linkedin?: string }[];
  milestones: { date: string; title: string }[];
  website?: string;
  featured?: boolean;
};

export type Mentor = Sampleable & {
  slug: string;
  name: string;
  role: string;
  organisation: string;
  expertise: string[];
  photo: ImageAsset;
  linkedin?: string;
};

export type Person = Sampleable & {
  name: string;
  role: string;
  bio?: string;
  photo: ImageAsset;
  linkedin?: string;
};

export type ResourceKind = "news" | "blog" | "toolkit";

/** Resources page sections (Website Copy v2.0, Part 4), in the copy's order. Only sections with content are shown. */
export const resourceSections = [
  "Idea canvas and templates",
  "How to write a problem statement",
  "Pitch deck guide",
  "Funding schemes overview",
  "IPR basics",
  "FAQs",
] as const;
export type ResourceSection = (typeof resourceSections)[number];

export type Resource = Sampleable & {
  slug: string;
  kind: ResourceKind;
  /** Which Resources page section this belongs to (Part 4). */
  section?: ResourceSection;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date */
  date: string;
  author?: string;
  readingMinutes?: number;
  image?: ImageAsset;
  /** Markdown-lite body: paragraphs separated by blank lines; "## " for headings; "- " for list items. */
  body?: string;
  /** Downloadable file under /public for toolkits */
  download?: { href: string; label: string; format: string; size?: string };
};

export type GalleryItem = Sampleable & {
  /** Representative stock photo, not an actual ASIF event. */
  isStock?: boolean;
  image: ImageAsset;
  caption: string;
  event?: string;
  date?: string;
};

export type Testimonial = Sampleable & {
  quote: string;
  name: string;
  role: "Student" | "Founder" | "Mentor" | "Partner";
  context: string;
  photo?: ImageAsset;
};

export type Partner = Sampleable & {
  name: string;
  kind: "Institution" | "Industry" | "Funder";
  logo: ImageAsset;
  href?: string;
};

/** Student Innovation Wall entry (Part 3 H13). Publish only with the team's consent and an honest stage label. */
export type InnovationProject = {
  /** Set to true only once the team has agreed and the stage label is honest. Unconfirmed entries are never shown. */
  confirmed: boolean;
  name: string;
  problem: string;
  solution: string;
  technology: string;
  stage: "Idea" | "Validation" | "Prototype" | "Incubation" | "Startup";
};

/** Icon names map to lucide-react components in components/ui/Icon.tsx */
export type IconName =
  | "lightbulb"
  | "rocket"
  | "users"
  | "factory"
  | "briefcase"
  | "globe"
  | "cpu"
  | "handshake"
  | "graduation"
  | "target"
  | "compass"
  | "flask"
  | "building"
  | "trophy"
  | "mic"
  | "presentation"
  | "search"
  | "check"
  | "heart"
  | "microscope"
  | "sprout"
  | "brain"
  | "shield"
  | "wifi"
  | "bot"
  | "drone"
  | "satellite"
  | "atom"
  | "wheat"
  | "heartPulse"
  | "leaf"
  | "sun"
  | "cog"
  | "coins"
  | "fileBadge"
  | "wrench";
