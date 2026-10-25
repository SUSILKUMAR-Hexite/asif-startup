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

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  tint: Tint;
  summary: string;
  audience: string;
  benefit: string;
  overview: string;
  whatYouGet: string[];
  eligibility: string[];
  cta: { label: string; href: string };
};

export type Pillar = {
  title: string;
  icon: IconName;
  href: string;
};

export type ProgrammeType = "innovation-challenges" | "startup-bootcamps" | "founder-talks-mentorship" | "startup-showcases-demo-days";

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

export type Resource = Sampleable & {
  slug: string;
  kind: ResourceKind;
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

export type ImpactMetric = { label: string; value: number | null; suffix?: string };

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
  | "heart";
