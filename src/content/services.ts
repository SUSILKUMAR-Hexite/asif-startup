import type { IconName, Service } from "./types";

/**
 * The eight ASIF pillars, word for word from Website Copy v2.0:
 * `summary` = Part 3 H4 (homepage card), `description` / `audience` / `benefit` = Part 4 "What We Do".
 * Wording rules: no facility claims; funding is facilitation only, never a promise.
 */
export const services: Service[] = [
  {
    slug: "innovation-ideation",
    number: "01",
    title: "Innovation & Ideation",
    icon: "lightbulb",
    tint: "lavender",
    summary: "Problem identification, idea generation, validation and innovation awareness.",
    description: "Structured sessions that move you from a vague hunch to a clearly defined problem worth solving.",
    audience: "Students, faculty and first-time innovators from any department.",
    benefit: "A sharper problem statement and the confidence to pitch it.",
    cta: { label: "Submit Your Idea", href: "/submit-your-idea" },
  },
  {
    slug: "startup-incubation",
    number: "02",
    title: "Incubation & Startup Development",
    icon: "rocket",
    tint: "peach",
    summary: "Pre-incubation, incubation, acceleration, business planning and startup development.",
    description: "A supported home for early-stage ventures with guidance and a clear plan for the months ahead.",
    audience: "Early-stage founders with a validated idea or working prototype.",
    benefit: "Focused support to reach your next milestone faster.",
    cta: { label: "Apply for Incubation", href: "/apply-for-incubation" },
  },
  {
    slug: "research-prototyping",
    number: "03",
    title: "Research, Prototyping & Technology Development",
    icon: "microscope",
    tint: "mint",
    summary: "Research, experimentation, proof of concept, hardware and software prototyping.",
    description: "Turn sketches into something people can hold, click or test, and learn from real users early.",
    audience: "Students, faculty and researchers ready to build a first version.",
    benefit: "A working prototype or proof of concept and real user feedback.",
    cta: { label: "Submit Your Idea", href: "/submit-your-idea" },
  },
  {
    slug: "entrepreneurship-development",
    number: "04",
    title: "Entrepreneurship & Skill Development",
    icon: "graduation",
    tint: "blue",
    summary: "Workshops, bootcamps, technical training, business skills and employability.",
    description: "Workshops and bootcamps on the everyday skills founders need, from customer interviews to cash flow.",
    audience: "Students and aspiring founders.",
    benefit: "Practical founder and employability skills you can apply immediately.",
    cta: { label: "Submit Your Idea", href: "/submit-your-idea" },
  },
  {
    slug: "ipr-technology-transfer",
    number: "05",
    title: "IPR & Technology Transfer",
    icon: "fileBadge",
    tint: "lavender",
    summary: "Awareness and guidance on patents, trademarks, copyright, designs and licensing.",
    description: "Awareness and guidance on protecting and commercialising original work.",
    audience: "Innovators, researchers and faculty with original work.",
    benefit: "Clarity on patents, trademarks, copyright, designs and licensing options.",
    cta: { label: "Submit Your Idea", href: "/submit-your-idea" },
  },
  {
    slug: "funding-facilitation",
    number: "06",
    title: "Funding & Grant Facilitation",
    icon: "coins",
    tint: "peach",
    summary: "Awareness of government schemes, CSR and grants, with proposal support.",
    description:
      "Awareness of eligible government schemes, CSR and grants, with proposal support. Funding depends on each scheme and is not guaranteed.",
    audience: "Eligible ventures and project teams.",
    benefit: "Know what is available and prepare stronger proposals.",
    cta: { label: "Apply for Incubation", href: "/apply-for-incubation" },
  },
  {
    slug: "industry-collaboration",
    number: "07",
    title: "Industry & Institutional Collaboration",
    icon: "handshake",
    tint: "mint",
    summary: "Industry partnerships, academic collaboration, R&D and corporate innovation.",
    description: "Bringing real industry problems, pilots and expertise into the innovation process.",
    audience: "Industries, MSMEs, institutions and research organisations.",
    benefit: "Real-world problems and routes to market.",
    cta: { label: "Partner With ASIF", href: "/partner-with-asif" },
  },
  {
    slug: "deep-tech-social-innovation",
    number: "08",
    title: "Deep-Tech & Social Innovation",
    icon: "sprout",
    tint: "blue",
    summary: "Emerging technology and community-focused innovation, from AI to rural solutions.",
    description:
      "Support for emerging technology and community-focused ideas, from AI and IoT to agritech, healthcare and rural innovation.",
    audience: "Teams working on emerging technology or community problems.",
    benefit: "Domain guidance and a path from a local problem to a scalable solution.",
    cta: { label: "Submit Your Idea", href: "/submit-your-idea" },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export type JourneyPhase = "Discover" | "Build" | "Grow" | "Launch";

/** Innovation Journey (Part 3 H5): eight steps grouped into four phases. */
export const journey: { phase: JourneyPhase; step: string; title: string; text: string; icon: IconName }[] = [
  { phase: "Discover", step: "01", title: "Identify", text: "Find a real-world problem worth solving.", icon: "search" },
  { phase: "Discover", step: "02", title: "Ideate", text: "Generate and shape innovative solutions.", icon: "lightbulb" },
  { phase: "Build", step: "03", title: "Validate", text: "Test the problem, the users and the solution.", icon: "check" },
  { phase: "Build", step: "04", title: "Prototype", text: "Build a working proof of concept or prototype.", icon: "wrench" },
  { phase: "Grow", step: "05", title: "Incubate", text: "Mentoring, workspace, business model and market support.", icon: "rocket" },
  { phase: "Grow", step: "06", title: "Fund", text: "Grant awareness, seed funding guidance and investor readiness.", icon: "coins" },
  { phase: "Launch", step: "07", title: "Launch", text: "Start the venture, product or service.", icon: "trophy" },
  { phase: "Launch", step: "08", title: "Scale", text: "Market access, industry collaboration and growth.", icon: "globe" },
];

export const journeyPhases: JourneyPhase[] = ["Discover", "Build", "Grow", "Launch"];
