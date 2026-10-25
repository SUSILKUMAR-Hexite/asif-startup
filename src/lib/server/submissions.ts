import "server-only";
import type {
  ContactInput,
  EventRegistrationInput,
  FormKind,
  IdeaInput,
  IncubationInput,
  MentorInput,
  NewsletterInput,
} from "@/lib/forms/schemas";
import { getEvent, getProgramme } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { db } from "./db";
import { recipient, sendMail, type Recipient } from "./mailer";
import { newReference } from "./reference";
import type { StoredFile } from "./storage";

type Ctx = { ipHash: string; file?: StoredFile };
type Result = { reference: string; message: string };

export class SubmissionError extends Error {
  constructor(
    message: string,
    public fieldErrors?: Record<string, string>,
  ) {
    super(message);
  }
}

/** Owner routing (PDF §5 "Forms → Goes to"). */
export const ownerFor: Record<FormKind, Recipient> = {
  idea: "ASIF_TEAM_EMAIL",
  incubation: "INCUBATION_MANAGER_EMAIL",
  mentor: "MENTOR_COORDINATOR_EMAIL",
  event: "EVENT_ORGANISER_EMAIL",
  contact: "GENERAL_INBOX_EMAIL",
  newsletter: "MAILING_LIST_EMAIL",
};

const adminLink = (kind: FormKind) => absoluteUrl(`/admin?form=${kind}`);
const consentAt = () => new Date();

/** Send owner alert + applicant confirmation. Failures are logged, never shown to the applicant. */
async function notify(opts: {
  kind: FormKind;
  reference: string;
  applicant: { name: string; email: string };
  ownerSubject: string;
  rows: [string, string][];
  confirmSubject: string;
  confirmIntro: string;
}) {
  const { kind, reference, applicant, rows } = opts;
  const results = await Promise.allSettled([
    sendMail({
      to: recipient(ownerFor[kind]),
      subject: `[${siteConfig.shortName}] ${opts.ownerSubject} — ${reference}`,
      heading: opts.ownerSubject,
      intro: `A new submission was received through the ASIF website. Reference ${reference}. Review it in the application tracker: ${adminLink(kind)}`,
      rows: [["Reference", reference], ...rows],
      replyTo: applicant.email,
    }),
    sendMail({
      to: applicant.email,
      subject: opts.confirmSubject,
      heading: `Thank you, ${applicant.name.split(" ")[0]}`,
      intro: opts.confirmIntro,
      rows: [["Your reference", reference]],
      footer: `You are receiving this because you submitted a form on ${siteConfig.url}. Your information is handled under our Privacy Policy: ${absoluteUrl("/privacy-policy")}`,
    }),
  ]);
  for (const r of results) if (r.status === "rejected") console.error(`[mail] ${kind} ${reference}:`, r.reason);
}

export async function handleIdea(d: IdeaInput, ctx: Ctx): Promise<Result> {
  const reference = newReference("idea");
  await db.ideaSubmission.create({
    data: {
      reference,
      name: d.name,
      email: d.email,
      mobile: d.mobile,
      institution: d.institution,
      ideaTitle: d.ideaTitle,
      problem: d.problem,
      solution: d.solution,
      stage: d.stage,
      teamSize: d.teamSize,
      sector: d.sector,
      pitchDeckKey: ctx.file?.key,
      pitchDeckName: ctx.file?.originalName,
      consentAt: consentAt(),
      ipHash: ctx.ipHash,
    },
  });
  await notify({
    kind: "idea",
    reference,
    applicant: { name: d.name, email: d.email },
    ownerSubject: `New idea: ${d.ideaTitle}`,
    rows: [
      ["Name", d.name],
      ["Email", d.email],
      ["Mobile", d.mobile],
      ["Institution", d.institution],
      ["Idea title", d.ideaTitle],
      ["Problem", d.problem],
      ["Solution", d.solution],
      ["Stage", d.stage],
      ["Team size", d.teamSize],
      ["Sector", d.sector],
      ["Pitch deck", ctx.file ? `${ctx.file.originalName} (in tracker)` : "Not provided"],
    ],
    confirmSubject: `We've received your idea — ${reference}`,
    confirmIntro: `Thank you for submitting "${d.ideaTitle}" to ASIF. Our team will review it and get in touch about the next step. Please keep your reference number for any follow-up.`,
  });
  return { reference, message: "Your idea has been submitted." };
}

export async function handleIncubation(d: IncubationInput, ctx: Ctx): Promise<Result> {
  if (!ctx.file) throw new SubmissionError("Please upload your pitch deck", { pitchDeck: "A pitch deck is required" });
  const reference = newReference("incubation");
  await db.incubationApplication.create({
    data: {
      reference,
      startupName: d.startupName,
      website: d.website || null,
      sector: d.sector,
      location: d.location,
      description: d.description,
      registration: d.registration,
      founderName: d.founderName,
      founderEmail: d.founderEmail,
      founderMobile: d.founderMobile,
      founderRole: d.founderRole,
      institution: d.institution || null,
      coFounders: d.coFounders || null,
      teamSize: d.teamSize,
      stage: d.stage,
      revenueStatus: d.revenueStatus,
      traction: d.traction,
      supportNeeded: d.supportNeeded.join(", "),
      supportDetails: d.supportDetails || null,
      pitchDeckKey: ctx.file.key,
      pitchDeckName: ctx.file.originalName,
      consentAt: consentAt(),
      ipHash: ctx.ipHash,
    },
  });
  await notify({
    kind: "incubation",
    reference,
    applicant: { name: d.founderName, email: d.founderEmail },
    ownerSubject: `Incubation application: ${d.startupName}`,
    rows: [
      ["Startup", d.startupName],
      ["Website", d.website || "—"],
      ["Sector", d.sector],
      ["Location", d.location],
      ["Registration", d.registration],
      ["Description", d.description],
      ["Founder", `${d.founderName} (${d.founderRole})`],
      ["Email", d.founderEmail],
      ["Mobile", d.founderMobile],
      ["Institution", d.institution || "—"],
      ["Co-founders", d.coFounders || "—"],
      ["Team size", d.teamSize],
      ["Stage", d.stage],
      ["Revenue", d.revenueStatus],
      ["Traction", d.traction],
      ["Support needed", d.supportNeeded.join(", ")],
      ["Support details", d.supportDetails || "—"],
      ["Pitch deck", `${ctx.file.originalName} (in tracker)`],
    ],
    confirmSubject: `Your ASIF incubation application — ${reference}`,
    confirmIntro: `Thank you for applying to incubate ${d.startupName} with ASIF. The incubation team will review your application and pitch deck and contact you about the next stage.`,
  });
  return { reference, message: "Your incubation application has been submitted." };
}

export async function handleMentor(d: MentorInput, ctx: Ctx): Promise<Result> {
  const reference = newReference("mentor");
  await db.mentorApplication.create({
    data: {
      reference,
      name: d.name,
      email: d.email,
      mobile: d.mobile || null,
      organisation: d.organisation,
      designation: d.designation,
      expertise: d.expertise.join(", "),
      experience: d.experience,
      experienceSummary: d.experienceSummary,
      linkedin: d.linkedin,
      availability: d.availability,
      consentAt: consentAt(),
      ipHash: ctx.ipHash,
    },
  });
  await notify({
    kind: "mentor",
    reference,
    applicant: { name: d.name, email: d.email },
    ownerSubject: `Mentor application: ${d.name}`,
    rows: [
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.mobile || "—"],
      ["Organisation", d.organisation],
      ["Role", d.designation],
      ["Expertise", d.expertise.join(", ")],
      ["Experience", d.experience],
      ["Summary", d.experienceSummary],
      ["LinkedIn", d.linkedin],
      ["Availability", d.availability],
    ],
    confirmSubject: `Thank you for offering to mentor with ASIF — ${reference}`,
    confirmIntro:
      "Thank you for your interest in mentoring ASIF founders. Our mentor coordinator will review your profile and reach out to discuss how you would like to contribute.",
  });
  return { reference, message: "Your mentor application has been submitted." };
}

export async function handleEvent(d: EventRegistrationInput, ctx: Ctx): Promise<Result> {
  const event = getEvent(d.event);
  const programme = event ? undefined : getProgramme(d.event);
  if (!event && !programme) throw new SubmissionError("This programme could not be found");
  if (event && event.registration !== "open") throw new SubmissionError("Registration for this event is not open");
  const title = event?.title ?? `${programme!.title} — next edition`;

  const existing = await db.eventRegistration.findUnique({ where: { event_email: { event: d.event, email: d.email } } });
  if (existing) return { reference: existing.reference, message: "You are already registered — we have your details." };

  const reference = newReference("event");
  await db.eventRegistration.create({
    data: {
      reference,
      event: d.event,
      eventTitle: title,
      name: d.name,
      email: d.email,
      mobile: d.mobile,
      institution: d.institution,
      consentAt: consentAt(),
      ipHash: ctx.ipHash,
    },
  });
  await notify({
    kind: "event",
    reference,
    applicant: { name: d.name, email: d.email },
    ownerSubject: `Registration: ${title}`,
    rows: [
      ["Event", title],
      ["Name", d.name],
      ["Email", d.email],
      ["Mobile", d.mobile],
      ["Institution", d.institution],
    ],
    confirmSubject: `Registration received: ${title}`,
    confirmIntro: event
      ? `You're registered for ${title}. We'll email you with any updates and joining details before the event.`
      : `Thank you for registering your interest in ${programme!.title}. We'll email you as soon as dates for the next edition are announced.`,
  });
  return { reference, message: event ? "You're registered." : "Your interest has been registered." };
}

export async function handleContact(d: ContactInput, ctx: Ctx): Promise<Result> {
  const reference = newReference("contact");
  await db.contactEnquiry.create({
    data: {
      reference,
      fullName: d.fullName,
      email: d.email,
      mobile: d.mobile,
      iAmA: d.iAmA,
      message: d.message,
      consentAt: consentAt(),
      ipHash: ctx.ipHash,
    },
  });
  await notify({
    kind: "contact",
    reference,
    applicant: { name: d.fullName, email: d.email },
    ownerSubject: `Website enquiry from a ${d.iAmA.toLowerCase()}`,
    rows: [
      ["Name", d.fullName],
      ["Email", d.email],
      ["Mobile", d.mobile],
      ["I am a", d.iAmA],
      ["Message", d.message],
    ],
    confirmSubject: `We've received your message — ${reference}`,
    confirmIntro: "Thank you for getting in touch with ASIF. A member of our team will reply to you shortly.",
  });
  return { reference, message: "Thank you — your message has been sent." };
}

export async function handleNewsletter(d: NewsletterInput, ctx: Ctx): Promise<Result> {
  const existing = await db.newsletterSubscriber.findUnique({ where: { email: d.email } });
  if (existing?.status === "subscribed") return { reference: existing.reference, message: "You're already subscribed." };

  const reference = existing?.reference ?? newReference("newsletter");
  await db.newsletterSubscriber.upsert({
    where: { email: d.email },
    create: { reference, email: d.email, consentAt: consentAt(), ipHash: ctx.ipHash },
    update: { status: "subscribed", consentAt: consentAt(), unsubscribedAt: null },
  });
  await Promise.allSettled([
    sendMail({
      to: recipient("MAILING_LIST_EMAIL"),
      subject: `[${siteConfig.shortName}] New newsletter subscriber`,
      heading: "New newsletter subscriber",
      intro: "Add this address to the ASIF mailing list.",
      rows: [["Email", d.email]],
    }),
    sendMail({
      to: d.email,
      subject: "You're subscribed to ASIF updates",
      heading: "Welcome to the ASIF community",
      intro:
        "You'll now receive occasional emails about ASIF programmes, open calls and founder resources. You can unsubscribe at any time by replying to any of our emails.",
    }),
  ]);
  return { reference, message: "You're subscribed. Welcome aboard!" };
}
