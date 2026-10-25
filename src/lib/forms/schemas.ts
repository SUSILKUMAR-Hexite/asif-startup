import { z } from "zod";
import {
  availabilityOptions,
  experienceOptions,
  iAmAOptions,
  ideaStageOptions,
  mentorExpertiseOptions,
  registrationStatusOptions,
  revenueStatusOptions,
  sectorOptions,
  startupStageOptions,
  supportOptions,
  teamSizeOptions,
  UPLOAD_EXTENSIONS,
  UPLOAD_MAX_BYTES,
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

const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .refine((v) => v === "" || /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v), "Enter a full URL starting with https://")
  .optional()
  .default("");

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

/* ── Become a Mentor ─────────────────────────────────────────── */
export const mentorSchema = z.object({
  name: req("Name", 100),
  email,
  mobile: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\+?[\d\s()-]{8,18}$/.test(v), "Enter a valid phone number")
    .optional()
    .default(""),
  organisation: req("Organisation", 160),
  designation: req("Role / designation", 120),
  expertise: z.array(z.enum(mentorExpertiseOptions)).min(1, "Choose at least one area of expertise"),
  experience: choice(experienceOptions, "Select your years of experience"),
  experienceSummary: longText("Experience summary", 30, 1500),
  linkedin: linkedinUrl,
  availability: choice(availabilityOptions, "Select your availability"),
  consent,
});

/* ── Submit Your Idea (5 steps) ──────────────────────────────── */
export const ideaSteps = {
  applicant: z.object({
    name: req("Name", 100),
    email,
    mobile,
    institution: req("Institution", 160),
  }),
  idea: z.object({
    ideaTitle: req("Idea title", 120),
    problem: longText("Problem", 30, 1500),
    solution: longText("Solution", 30, 1500),
  }),
  startup: z.object({
    stage: choice(ideaStageOptions, "Select the current stage"),
    teamSize: choice(teamSizeOptions, "Select your team size"),
    sector: choice(sectorOptions, "Select a sector"),
  }),
  consent: z.object({ consent }),
};

export const ideaSchema = ideaSteps.applicant.extend(ideaSteps.idea.shape).extend(ideaSteps.startup.shape).extend(ideaSteps.consent.shape);

/* ── Apply for Incubation (5 steps) ─────────────────────────── */
export const incubationSteps = {
  startup: z.object({
    startupName: req("Startup name", 120),
    website: optionalUrl,
    sector: choice(sectorOptions, "Select a sector"),
    location: req("City / town", 80),
    description: longText("Description", 30, 1200),
    registration: choice(registrationStatusOptions, "Select the registration status"),
  }),
  founders: z.object({
    founderName: req("Founder name", 100),
    founderEmail: email,
    founderMobile: mobile,
    founderRole: req("Role", 80),
    institution: z.string().trim().max(160).optional().default(""),
    coFounders: z.string().trim().max(1200).optional().default(""),
    teamSize: choice(teamSizeOptions, "Select your team size"),
  }),
  traction: z.object({
    stage: choice(startupStageOptions, "Select your startup stage"),
    revenueStatus: choice(revenueStatusOptions, "Select your revenue status"),
    traction: longText("Traction", 20, 1500),
  }),
  support: z.object({
    supportNeeded: z.array(z.enum(supportOptions)).min(1, "Choose at least one type of support"),
    supportDetails: z.string().trim().max(1200).optional().default(""),
  }),
  consent: z.object({ consent }),
};

export const incubationSchema = incubationSteps.startup
  .extend(incubationSteps.founders.shape)
  .extend(incubationSteps.traction.shape)
  .extend(incubationSteps.support.shape)
  .extend(incubationSteps.consent.shape);

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;
export type MentorInput = z.infer<typeof mentorSchema>;
export type IdeaInput = z.infer<typeof ideaSchema>;
export type IncubationInput = z.infer<typeof incubationSchema>;

export const formKinds = ["idea", "incubation", "mentor", "event", "contact", "newsletter"] as const;
export type FormKind = (typeof formKinds)[number];

export const schemaFor: Record<FormKind, z.ZodObject> = {
  idea: ideaSchema,
  incubation: incubationSchema,
  mentor: mentorSchema,
  event: eventRegistrationSchema,
  contact: contactSchema,
  newsletter: newsletterSchema,
};

/** Which forms accept a pitch deck, and whether it is required. */
export const uploadRule: Partial<Record<FormKind, { field: "pitchDeck"; required: boolean }>> = {
  idea: { field: "pitchDeck", required: false },
  incubation: { field: "pitchDeck", required: true },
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
