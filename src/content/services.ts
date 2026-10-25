import type { Pillar, Service } from "./types";

/**
 * The six ASIF services (PDF §3 row 5 and §4 "What We Do").
 * Copy is original draft text for ASIF review — see CONTENT-NEEDED.md.
 */
export const services: Service[] = [
  {
    slug: "innovation-ideation",
    title: "Innovation & Ideation",
    icon: "lightbulb",
    tint: "lavender",
    summary: "Structured sessions that help you move from a vague hunch to a clearly defined problem worth solving.",
    audience: "Students and first-time innovators from any department",
    benefit: "A sharper problem statement and the confidence to pitch it",
    overview:
      "Most strong ventures start with a well-understood problem rather than a clever product. Our ideation track gives students a repeatable way to spot problems in classrooms, farms, clinics and local businesses around them, question them properly and shape them into ideas that can be tested.",
    whatYouGet: [
      "Problem-discovery and design-thinking workshops",
      "Guided feedback on your problem statement and target user",
      "Access to innovation challenges and hackathons run by ASIF",
      "A pathway to submit your idea for validation support",
    ],
    eligibility: [
      "Open to students of the Annai Group of Institutions",
      "No prior startup experience or team required",
      "Individuals and teams of up to five members can participate",
    ],
    cta: { label: "Submit Your Idea", href: "/submit-your-idea" },
  },
  {
    slug: "startup-incubation",
    title: "Startup Incubation",
    icon: "rocket",
    tint: "peach",
    summary: "A supported home for early-stage ventures — workspace, guidance and a clear plan for the months ahead.",
    audience: "Early-stage founders with a validated idea or working prototype",
    benefit: "Focused support to reach your next milestone faster",
    overview:
      "Incubation at ASIF is built for founders who have moved past the idea stage and need structure to keep momentum. Each incubated team works towards agreed milestones with regular reviews, so progress is measured in customers, prototypes and evidence rather than slide decks.",
    whatYouGet: [
      "Shared incubation workspace on campus",
      "Milestone planning and periodic progress reviews",
      "Introductions to mentors aligned with your sector",
      "Guidance on company registration, compliance and funding readiness",
    ],
    eligibility: [
      "Student, alumni or early-stage founding teams",
      "A validated problem with an early prototype, pilot or clear build plan",
      "At least one founder able to commit regular time to the venture",
    ],
    cta: { label: "Apply for Incubation", href: "/apply-for-incubation" },
  },
  {
    slug: "mentorship-networking",
    title: "Mentorship & Networking",
    icon: "users",
    tint: "mint",
    summary: "Honest, practical advice from people who have built, scaled or invested in ventures.",
    audience: "Student innovators and incubated founders",
    benefit: "Faster decisions, fewer avoidable mistakes",
    overview:
      "A good mentor saves a founder months. ASIF connects teams with practitioners from industry, academia and the startup community for one-to-one guidance, office hours and peer circles where founders learn from one another's progress and setbacks.",
    whatYouGet: [
      "One-to-one mentor sessions matched to your stage and sector",
      "Office hours on product, go-to-market, finance and legal topics",
      "Founder peer circles and community meet-ups",
      "Warm introductions to the wider ASIF network",
    ],
    eligibility: ["Teams enrolled in an ASIF programme or incubation", "Clear questions or goals for each mentoring session"],
    cta: { label: "Become a Mentor", href: "/become-a-mentor" },
  },
  {
    slug: "prototyping-product-development",
    title: "Prototyping & Product Development",
    icon: "cpu",
    tint: "blue",
    summary: "Turn sketches into something people can hold, click or test — and learn from real users early.",
    audience: "Teams ready to build a first version of their product",
    benefit: "A working prototype and real user feedback",
    overview:
      "An idea becomes far more convincing when users can try it. Our prototyping support helps teams decide what to build first, use institutional labs and tools to build it, and run small tests that show whether the product actually solves the problem.",
    whatYouGet: [
      "Guidance on scoping a minimum viable product",
      "Access to institutional labs and equipment, subject to availability",
      "Technical reviews with faculty and industry mentors",
      "Support planning user tests and pilots",
    ],
    eligibility: ["Teams with a defined problem and proposed solution", "A prototype plan reviewed by the ASIF team"],
    cta: { label: "Submit Your Idea", href: "/submit-your-idea" },
  },
  {
    slug: "entrepreneurship-development",
    title: "Entrepreneurship Development",
    icon: "graduation",
    tint: "lavender",
    summary: "Bootcamps and workshops that build the everyday skills founders need — from customer interviews to cash flow.",
    audience: "Students exploring entrepreneurship as a career path",
    benefit: "Practical founder skills you can apply immediately",
    overview:
      "Entrepreneurship can be learned. Our development programmes cover the practical side of starting up — talking to customers, pricing, basic finance, pitching and building a team — through hands-on sessions rather than lectures, so participants leave with skills they can use the following week.",
    whatYouGet: [
      "Startup bootcamps and skill-building workshops",
      "Founder talks with entrepreneurs and practitioners",
      "Pitch practice with structured feedback",
      "Toolkits and templates to keep using after each session",
    ],
    eligibility: [
      "Open to all students, regardless of discipline",
      "Some advanced workshops may require completion of a foundation session",
    ],
    cta: { label: "Explore Our Programs", href: "/programs" },
  },
  {
    slug: "industry-collaboration",
    title: "Industry Collaboration",
    icon: "handshake",
    tint: "peach",
    summary: "Bringing real industry problems, pilots and expertise into the innovation process.",
    audience: "Industry partners, institutions, funders and the startups they work with",
    benefit: "Real-world problems and routes to market",
    overview:
      "Some of the best startup ideas come from problems industry already knows it has. ASIF works with companies, institutions and funders to frame challenge statements, host pilots and give student teams exposure to how products are bought and used in the real world.",
    whatYouGet: [
      "Industry-sponsored challenge statements and hackathons",
      "Pilot and proof-of-concept opportunities for startups",
      "Guest sessions and site visits with partner organisations",
      "Collaboration on research-led innovation",
    ],
    eligibility: ["Organisations interested in partnering with ASIF", "Startups whose solution fits a partner's challenge or pilot"],
    cta: { label: "Partner with Us", href: "/contact?enquiry=Partner" },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Pillar strip (PDF §3 row 3). Each icon links to its service. */
export const pillars: Pillar[] = [
  { title: "Ideation & Innovation", icon: "lightbulb", href: "/what-we-do#innovation-ideation" },
  { title: "Incubation & Support", icon: "rocket", href: "/what-we-do#startup-incubation" },
  { title: "Mentorship & Networking", icon: "users", href: "/what-we-do#mentorship-networking" },
  { title: "Industry Collaboration", icon: "handshake", href: "/what-we-do#industry-collaboration" },
  { title: "Entrepreneurship Development", icon: "graduation", href: "/what-we-do#entrepreneurship-development" },
  { title: "Real World Impact", icon: "globe", href: "/about#focus" },
];

/** Innovation journey (PDF §3 row 6). */
export const journey = [
  {
    step: "01",
    title: "Ideate",
    text: "Spot a real problem, understand who faces it and shape a first idea for solving it.",
    icon: "lightbulb",
  },
  {
    step: "02",
    title: "Validate",
    text: "Test your assumptions with real users, refine the solution and gather evidence it works.",
    icon: "search",
  },
  {
    step: "03",
    title: "Incubate",
    text: "Build with workspace, mentors and milestones that keep your venture moving forward.",
    icon: "rocket",
  },
  {
    step: "04",
    title: "Launch",
    text: "Take the product to market, find your first customers and prepare for funding.",
    icon: "trophy",
  },
] as const;
