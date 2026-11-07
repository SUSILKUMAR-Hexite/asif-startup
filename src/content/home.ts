import type { IconName, Tint } from "./types";

/**
 * Homepage copy from Website Copy v2.0, Part 3 (word for word).
 * Rules: no facility claims, no funding promises, no partner names, no statistics.
 */

/** H3 Who We Support. Icons per the copy: graduation cap, teacher, microscope, bulb, rocket, factory, sprout, handshake. */
export const audiences: { title: string; text: string; icon: IconName; tint: Tint }[] = [
  { title: "Students", text: "Turn classroom learning into real projects.", icon: "graduation", tint: "lavender" },
  { title: "Faculty", text: "Guide, co-create and commercialise research ideas.", icon: "presentation", tint: "peach" },
  { title: "Researchers", text: "Take findings from the lab towards real use.", icon: "microscope", tint: "mint" },
  { title: "Innovators", text: "Build solutions to problems you care about.", icon: "lightbulb", tint: "blue" },
  { title: "Startups & Founders", text: "Get structured support for your venture.", icon: "rocket", tint: "lavender" },
  { title: "Industries & MSMEs", text: "Bring real problems and pilots to young talent.", icon: "factory", tint: "peach" },
  { title: "Social & Rural Innovators", text: "Solve problems of communities and villages.", icon: "sprout", tint: "mint" },
  { title: "Institutions & Ecosystem Partners", text: "Collaborate to strengthen the ecosystem.", icon: "handshake", tint: "blue" },
];

/** H6 Innovation Domains: domains ASIF supports and welcomes ideas in (not labs). Custom line icons only. */
export const domains: { title: string; icon: IconName }[] = [
  { title: "Artificial Intelligence & Machine Learning", icon: "brain" },
  { title: "Cyber Security", icon: "shield" },
  { title: "IoT & Smart Technologies", icon: "wifi" },
  { title: "Robotics & Automation", icon: "bot" },
  { title: "Drones & Emerging Technologies", icon: "drone" },
  { title: "Space & Advanced Technologies", icon: "satellite" },
  { title: "Quantum & Advanced Computing", icon: "atom" },
  { title: "Agritech", icon: "wheat" },
  { title: "Healthcare & Medical Innovation", icon: "heartPulse" },
  { title: "AYUSH / Siddha / Traditional Medicine", icon: "leaf" },
  { title: "Renewable & Clean Energy", icon: "sun" },
  { title: "Advanced Manufacturing", icon: "cog" },
  { title: "Rural & Social Innovation", icon: "sprout" },
];

/** H7 "Where we can support you". Name a specific lab, tool or equipment only once it exists and is available to students. */
export const prototypingSupport = [
  "Prototype Development",
  "Electronics & IoT",
  "Hardware Development",
  "Software & AI",
  "Product Design",
  "PoC Development",
  "Testing & Validation",
  "Research Support",
];

/** H8 Build Your Venture. Wording rule: never write "ASIF will provide funding". */
export const ventureSupport: { title: string; icon: IconName; tint: Tint; text: string }[] = [
  {
    title: "Entrepreneurship & Skills",
    icon: "graduation",
    tint: "lavender",
    text: "Entrepreneurship Development Programmes, innovation and startup awareness, technical skills, business models, financial literacy, leadership, employability, workshops, bootcamps, seminars and hackathons.",
  },
  {
    title: "IPR & Technology Transfer",
    icon: "fileBadge",
    tint: "peach",
    text: "Patent, trademark, copyright, industrial design, licensing, technology transfer and commercialisation. Protect. Transfer. Commercialise.",
  },
  {
    title: "Funding Facilitation",
    icon: "coins",
    tint: "mint",
    text: "ASIF can facilitate awareness, guidance and proposal support for eligible government schemes, CSR initiatives, grants, seed funding and other financial support. Funding is subject to each scheme's eligibility and is not guaranteed.",
  },
];

/** H9 Industry & Academic Collaboration items. */
export const collaborationAreas = [
  "Industry Problem Statements",
  "Sponsored Projects",
  "R&D Collaboration",
  "Corporate Innovation",
  "Hackathons",
  "PoC Validation",
  "Market Assessment",
];

/** H10 Our Ecosystem flow, top to bottom, with ASIF at the centre. */
export const ecosystemLayers: { items: string[]; hub?: boolean }[] = [
  { items: ["Annai Group of Institutions"] },
  { items: ["ASIF"], hub: true },
  { items: ["Students", "Faculty", "Researchers", "Innovators"] },
  { items: ["AGI Tech / Technical Ecosystem"] },
  { items: ["Mentors", "Industry", "Universities", "Research Organisations"] },
  { items: ["Government", "CSR", "Funding Ecosystem"] },
  { items: ["Startups", "Products", "Technologies", "Impact"] },
];

/** H15 / Mentors & Partners page: who ASIF welcomes. No names or logos until confirmed in writing. */
export const mentorKinds = ["Industry experts", "Technical experts", "Academic experts", "Entrepreneurs", "Investors"];
export const partnerKinds = [
  "Educational institutions",
  "Universities",
  "Industries",
  "Government departments",
  "Corporate organisations",
  "Research organisations",
];

/** H16 Join ASIF: the four fixed calls to action. */
export const engageOptions: { title: string; text: string; href: string; icon: IconName; tint: Tint }[] = [
  {
    title: "Submit Your Idea",
    text: "For students, faculty and innovators.",
    href: "/submit-your-idea",
    icon: "lightbulb",
    tint: "lavender",
  },
  {
    title: "Apply for Incubation",
    text: "For early-stage ventures and startups with a validated idea or prototype.",
    href: "/apply-for-incubation",
    icon: "rocket",
    tint: "peach",
  },
  { title: "Become a Mentor", text: "For industry and domain experts.", href: "/become-a-mentor", icon: "users", tint: "mint" },
  {
    title: "Partner With ASIF",
    text: "For institutions, industries, corporates and ecosystem partners.",
    href: "/partner-with-asif",
    icon: "handshake",
    tint: "blue",
  },
];
