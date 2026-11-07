import "server-only";
import type {
  ContactInput,
  EventRegistrationInput,
  FormKind,
  IdeaInput,
  IncubationInput,
  MentorInput,
  NewsletterInput,
  PartnerInput,
} from "@/lib/forms/schemas";
import { getEvent, getProgrammeListing } from "@/lib/content";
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
  partner: "PARTNERSHIPS_EMAIL",
  event: "EVENT_ORGANISER_EMAIL",
  contact: "GENERAL_INBOX_EMAIL",
  newsletter: "MAILING_LIST_EMAIL",
};

/** On-screen success line for every form (Website Copy v2.0, Part 5). */
const SUCCESS_MESSAGE = "Thank you. Your submission has reached the ASIF team. We will get back to you soon.";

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
      yearOfStudy: d.yearOfStudy,
      ideaTitle: d.ideaTitle,
      problem: d.problem,
      solution: d.solution,
      stage: d.stage,
      teamMembers: d.teamMembers || null,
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
      ["Phone", d.mobile],
      ["College and department", d.institution],
      ["Year", d.yearOfStudy],
      ["Idea title", d.ideaTitle],
      ["Problem", d.problem],
      ["Proposed solution", d.solution],
      ["Stage", d.stage],
      ["Team members", d.teamMembers || "—"],
    ],
    confirmSubject: `We've received your idea — ${reference}`,
    confirmIntro: SUCCESS_MESSAGE,
  });
  return { reference, message: SUCCESS_MESSAGE };
}

export async function handleIncubation(d: IncubationInput, ctx: Ctx): Promise<Result> {
  const reference = newReference("incubation");
  await db.incubationApplication.create({
    data: {
      reference,
      founderName: d.founderName,
      founderEmail: d.founderEmail,
      founderMobile: d.founderMobile,
      startupName: d.startupName,
      sector: d.sector,
      stage: d.stage,
      teamSize: d.teamSize,
      description: d.description,
      traction: d.traction,
      supportNeeded: d.supportNeeded.join(", "),
      website: d.website,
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
      ["Founder", d.founderName],
      ["Email", d.founderEmail],
      ["Phone", d.founderMobile],
      ["Venture", d.startupName],
      ["Domain", d.sector],
      ["Stage", d.stage],
      ["Team size", d.teamSize],
      ["Problem and solution", d.description],
      ["Traction so far", d.traction],
      ["Support needed", d.supportNeeded.join(", ")],
      ["Pitch or website link", d.website],
    ],
    confirmSubject: `Your ASIF incubation application — ${reference}`,
    confirmIntro: SUCCESS_MESSAGE,
  });
  return { reference, message: SUCCESS_MESSAGE };
}

export async function handleMentor(d: MentorInput, ctx: Ctx): Promise<Result> {
  const reference = newReference("mentor");
  await db.mentorApplication.create({
    data: {
      reference,
      name: d.name,
      email: d.email,
      organisation: d.organisation,
      designation: d.designation,
      expertise: d.expertise.join(", "),
      experience: d.experience,
      availability: d.availability,
      linkedin: d.linkedin,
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
      ["Organisation", d.organisation],
      ["Designation", d.designation],
      ["Areas of expertise", d.expertise.join(", ")],
      ["Years of experience", d.experience],
      ["Availability", d.availability],
      ["LinkedIn", d.linkedin],
    ],
    confirmSubject: `Thank you for offering to mentor with ASIF — ${reference}`,
    confirmIntro: SUCCESS_MESSAGE,
  });
  return { reference, message: SUCCESS_MESSAGE };
}

export async function handlePartner(d: PartnerInput, ctx: Ctx): Promise<Result> {
  const reference = newReference("partner");
  await db.partnerEnquiry.create({
    data: {
      reference,
      organisation: d.organisation,
      organisationType: d.organisationType,
      contactPerson: d.contactPerson,
      email: d.email,
      phone: d.phone,
      areas: d.areas.join(", "),
      message: d.message,
      consentAt: consentAt(),
      ipHash: ctx.ipHash,
    },
  });
  await notify({
    kind: "partner",
    reference,
    applicant: { name: d.contactPerson, email: d.email },
    ownerSubject: `Partner With ASIF: ${d.organisation}`,
    rows: [
      ["Organisation", d.organisation],
      ["Type", d.organisationType],
      ["Contact person", d.contactPerson],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Area of collaboration", d.areas.join(", ")],
      ["Message", d.message],
    ],
    confirmSubject: `Thank you for your interest in partnering with ASIF — ${reference}`,
    confirmIntro: SUCCESS_MESSAGE,
  });
  return { reference, message: SUCCESS_MESSAGE };
}

export async function handleEvent(d: EventRegistrationInput, ctx: Ctx): Promise<Result> {
  const event = getEvent(d.event);
  const programme = event ? undefined : getProgrammeListing(d.event);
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
    confirmIntro: SUCCESS_MESSAGE,
  });
  return { reference, message: SUCCESS_MESSAGE };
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
