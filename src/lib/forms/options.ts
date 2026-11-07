/** Option lists shared by forms (client) and content (server). Keep free of server-only imports. */

export const iAmAOptions = ["Student", "Founder", "Mentor", "Partner"] as const;

export const sectorOptions = [
  "Agritech",
  "Healthtech",
  "Edtech",
  "Cleantech & Sustainability",
  "Fintech",
  "Manufacturing & Hardware",
  "IT & SaaS",
  "Consumer & Retail",
  "Social Impact",
  "Other",
] as const;

/** Submit Your Idea stage (Part 5): Idea, Validation, Prototype. */
export const ideaStageOptions = ["Idea", "Validation", "Prototype"] as const;

/** Submit Your Idea "year". */
export const yearOfStudyOptions = ["1st year", "2nd year", "3rd year", "4th year", "5th year", "Postgraduate", "Faculty", "Other"] as const;

export const startupStageOptions = ["Ideation", "Validation", "Prototype / MVP", "Early Traction", "Growth"] as const;

export const teamSizeOptions = ["Just me", "2", "3", "4", "5", "6–10", "More than 10"] as const;

export const registrationStatusOptions = [
  "Not yet registered",
  "Registration in progress",
  "Registered (Pvt Ltd / LLP / Partnership / Proprietorship)",
] as const;

export const revenueStatusOptions = ["Pre-revenue", "Pilots / paid trials", "Recurring revenue"] as const;

export const supportOptions = [
  "Incubation workspace",
  "Mentorship",
  "Prototyping support",
  "Funding guidance & investor readiness",
  "Legal & compliance",
  "Market access & pilots",
  "Technical guidance",
] as const;

export const mentorExpertiseOptions = [
  "Product & Technology",
  "Business Strategy",
  "Marketing & Sales",
  "Finance & Fundraising",
  "Legal & Compliance",
  "Design & UX",
  "Manufacturing & Operations",
  "Agriculture & Food",
  "Healthcare",
  "Social Enterprise",
] as const;

export const experienceOptions = ["Under 5 years", "5–10 years", "10–20 years", "20+ years"] as const;

export const availabilityOptions = [
  "1–2 hours a month",
  "3–5 hours a month",
  "For specific events / demo days",
  "Flexible — discuss with ASIF",
] as const;

/** Partner With ASIF type (Part 5): institution, industry, government, research, other. */
export const partnerTypeOptions = ["Institution", "Industry", "Government", "Research", "Other"] as const;

/** Partner With ASIF "area of collaboration" (the Part 3 H9 items, plus Other). */
export const collaborationOptions = [
  "Industry Problem Statements",
  "Sponsored Projects",
  "R&D Collaboration",
  "Corporate Innovation",
  "Hackathons",
  "PoC Validation",
  "Market Assessment",
  "Other",
] as const;

/** Upload rules shared by the browser check and the server check. */
export const UPLOAD_MAX_BYTES = 10 * 1024 * 1024;
export const UPLOAD_EXTENSIONS = [".pdf", ".ppt", ".pptx"] as const;
export const UPLOAD_ACCEPT =
  ".pdf,.ppt,.pptx,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation";
