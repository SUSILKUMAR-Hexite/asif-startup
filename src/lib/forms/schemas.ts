import { z } from "zod";
import {
  availabilityOptions,
  collaborationOptions,
  experienceOptions,
  iAmAOptions,
  ideaStageOptions,
  mentorExpertiseOptions,
  partnerTypeOptions,
  sectorOptions,
  startupStageOptions,
  supportOptions,
  teamSizeOptions,
  UPLOAD_EXTENSIONS,
  UPLOAD_MAX_BYTES,
  yearOfStudyOptions,
} from "./options";

/**
 * Validation schemas shared by the browser (react-hook-form) and the
 * API route (server-side re-validation). File fields are validated
 * separately with `checkUploadMeta` (both sides) + magic-byte sniffing (server).
 */

const req = (label: string, max = 120) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be ${max} characters or fewer`);

const longText = (label: string, min = 20, max = 2000) =>
  z
    .string()
    .trim()
    .min(min, `Please give a little more detail (at least ${min} characters)`)
    .max(max, `${label} must be ${max} characters or fewer`);

export const email = z.string().trim().min(1, "Email is required").max(254).pipe(z.email("Enter a valid email address"));

/** Indian mobile numbers: optional +91 / 0 prefix, 10 digits starting 6–9. Spaces and dashes allowed. */
export const mobile = z
  .string()
  .trim()
  .min(1, "Mobile number is required")
  .refine((v) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, "")), "Enter a valid 10-digit Indian mobile number");

const linkedinUrl = z
  .string()
  .trim()
  .min(1, "LinkedIn profile is required")
  .refine(
    (v) => /^https?:\/\/([a-z]{2,3}\.)?linkedin\.com\/.+/i.test(v),
    "Enter your LinkedIn profile URL (https://www.linkedin.com/in/…)",
  );

const choice = <T extends readonly [string, ...string[]]>(options: T, message: string) => z.enum(options, { error: message });

export const consent = z.literal(true, { error: "Please confirm your consent to continue" });

/** Anti-spam fields added by every form. */
export const antiSpam = z.object({
  _gotcha: z.string().max(0).optional().default(""),
  _startedAt: z.number().int().positive(),
});

/* ── Contact enquiry ─────────────────────────────────────────── */
export const contactSchema = z.object({
  fullName: req("Full name", 100),
  email,
  mobile,
  iAmA: choice(iAmAOptions, "Please tell us who you are"),
  message: longText("Message", 10, 2000),
  consent,
});

/* ── Newsletter ──────────────────────────────────────────────── */
export const newsletterSchema = z.object({ email, consent });

/* ── Event / programme registration ─────────────────────────── */
export const eventRegistrationSchema = z.object({
  name: req("Name", 100),
  email,
  mobile,
  institution: req("Institution", 160),
  event: z.string().trim().min(1).max(120),
  consent,
});

/* ── Become a Mentor (Part 5) ─────────────────────────────────
   Name, email, organisation, designation, areas of expertise, years of experience, availability, LinkedIn, consent */
export const mentorSchema = z.object({
  name: req("Name", 100),
  email,
  organisation: req("Organisation", 160),
  designation: req("Designation", 120),
  expertise: z.array(z.enum(mentorExpertiseOptions)).min(1, "Choose at least one area of expertise"),
  experience: choice(experienceOptions, "Select your years of experience"),
  availability: choice(availabilityOptions, "Select your availability"),
  linkedin: linkedinUrl,
  consent,
});

/* ── Partner With ASIF (Part 5) ────────────────────────────────
   Organisation, type, contact person, email, phone, area of collaboration, message, consent */
export const partnerSchema = z.object({
  organisation: req("Organisation", 160),
  organisationType: choice(partnerTypeOptions, "Select the type of organisation"),
  contactPerson: req("Contact person", 100),
  email,
  phone: z
    .string()
    .trim()
    .min(1, "Phone is required")
    .refine((v) => /^\+?[\d\s()-]{8,18}$/.test(v), "Enter a valid phone number"),
  areas: z.array(z.enum(collaborationOptions)).min(1, "Choose at least one area of collaboration"),
  message: longText("Message", 20, 2000),
  consent,
});

/* ── Submit Your Idea (Part 5) ─────────────────────────────────
   Name, email, phone, college and department, year, idea title, problem, proposed solution,
   stage (Idea, Validation, Prototype), team members, consent */
export const ideaSteps = {
  applicant: z.object({
    name: req("Name", 100),
    email,
    mobile,
    institution: req("College and department", 160),
    yearOfStudy: choice(yearOfStudyOptions, "Select your year"),
  }),
  idea: z.object({
    ideaTitle: req("Idea title", 120),
    problem: longText("Problem", 30, 1500),
    solution: longText("Proposed solution", 30, 1500),
  }),
  team: z.object({
    stage: choice(ideaStageOptions, "Select the current stage"),
    teamMembers: z.string().trim().max(600).optional().default(""),
  }),
  consent: z.object({ consent }),
};

export const ideaSchema = ideaSteps.applicant.extend(ideaSteps.idea.shape).extend(ideaSteps.team.shape).extend(ideaSteps.consent.shape);

/* ── Apply for Incubation (Part 5) ──────────────────────────────
   Founder name, email, phone, venture name, domain, stage, team size, problem and solution,
   traction so far, support needed, pitch or website link, consent */
export const incubationSteps = {
  founder: z.object({
    founderName: req("Founder name", 100),
    founderEmail: email,
    founderMobile: mobile,
  }),
  venture: z.object({
    startupName: req("Venture name", 120),
    sector: choice(sectorOptions, "Select a domain"),
    stage: choice(startupStageOptions, "Select your stage"),
    teamSize: choice(teamSizeOptions, "Select your team size"),
  }),
  details: z.object({
    description: longText("Problem and solution", 30, 1500),
    traction: longText("Traction so far", 20, 1500),
  }),
  support: z.object({
    supportNeeded: z.array(z.enum(supportOptions)).min(1, "Choose at least one type of support"),
    website: z
      .string()
      .trim()
      .min(1, "Add a link to your pitch or website")
      .max(300)
      .refine((v) => /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v), "Enter a full URL starting with https://"),
  }),
  consent: z.object({ consent }),
};

export const incubationSchema = incubationSteps.founder
  .extend(incubationSteps.venture.shape)
  .extend(incubationSteps.details.shape)
  .extend(incubationSteps.support.shape)
  .extend(incubationSteps.consent.shape);

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;
export type MentorInput = z.infer<typeof mentorSchema>;
export type IdeaInput = z.infer<typeof ideaSchema>;
export type IncubationInput = z.infer<typeof incubationSchema>;
export type PartnerInput = z.infer<typeof partnerSchema>;

export const formKinds = ["idea", "incubation", "mentor", "partner", "event", "contact", "newsletter"] as const;
export type FormKind = (typeof formKinds)[number];

export const schemaFor: Record<FormKind, z.ZodObject> = {
  idea: ideaSchema,
  incubation: incubationSchema,
  mentor: mentorSchema,
  partner: partnerSchema,
  event: eventRegistrationSchema,
  contact: contactSchema,
  newsletter: newsletterSchema,
};

/** Which forms accept a pitch deck, and whether it is required. */
export const uploadRule: Partial<Record<FormKind, { field: "pitchDeck"; required: boolean }>> = {
  // None of the Part 5 forms take a file upload (incubation asks for a pitch or website link instead).
};

/** Size + extension check usable in the browser and on the server. Returns an error message or null. */
export function checkUploadMeta(file: { name: string; size: number }): string | null {
  const lower = file.name.toLowerCase();
  if (!UPLOAD_EXTENSIONS.some((ext) => lower.endsWith(ext))) return "Upload a PDF, PPT or PPTX file";
  if (file.size === 0) return "The selected file is empty";
  if (file.size > UPLOAD_MAX_BYTES) return "File is larger than 10 MB";
  return null;
}

/** Standard API response shape. */
export type FormResponse =
  { ok: true; reference: string; message: string } | { ok: false; message: string; fieldErrors?: Record<string, string> };
