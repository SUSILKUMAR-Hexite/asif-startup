import "server-only";
import type { FormKind } from "@/lib/forms/schemas";
import { db } from "./db";

export const statuses = ["new", "reviewing", "shortlisted", "accepted", "declined", "archived"] as const;
export const newsletterStatuses = ["subscribed", "unsubscribed"] as const;

type Column = { key: string; label: string };

export const trackers: Record<FormKind, { title: string; columns: Column[] }> = {
  idea: {
    title: "Idea submissions",
    columns: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "mobile", label: "Mobile" },
      { key: "institution", label: "College & department" },
      { key: "yearOfStudy", label: "Year" },
      { key: "ideaTitle", label: "Idea" },
      { key: "stage", label: "Stage" },
      { key: "teamMembers", label: "Team members" },
      { key: "problem", label: "Problem" },
      { key: "solution", label: "Proposed solution" },
    ],
  },
  incubation: {
    title: "Incubation applications",
    columns: [
      { key: "startupName", label: "Venture" },
      { key: "founderName", label: "Founder" },
      { key: "founderEmail", label: "Email" },
      { key: "founderMobile", label: "Phone" },
      { key: "sector", label: "Domain" },
      { key: "stage", label: "Stage" },
      { key: "teamSize", label: "Team size" },
      { key: "supportNeeded", label: "Support needed" },
      { key: "website", label: "Pitch / website link" },
      { key: "description", label: "Problem and solution" },
      { key: "traction", label: "Traction so far" },
    ],
  },
  mentor: {
    title: "Mentor applications",
    columns: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "organisation", label: "Organisation" },
      { key: "designation", label: "Designation" },
      { key: "expertise", label: "Areas of expertise" },
      { key: "experience", label: "Years of experience" },
      { key: "availability", label: "Availability" },
      { key: "linkedin", label: "LinkedIn" },
    ],
  },
  partner: {
    title: "Partner enquiries",
    columns: [
      { key: "organisation", label: "Organisation" },
      { key: "organisationType", label: "Type" },
      { key: "contactPerson", label: "Contact person" },
      { key: "email", label: "Email" },
      { key: "phone", label: "Phone" },
      { key: "areas", label: "Area of collaboration" },
      { key: "message", label: "Message" },
    ],
  },
  event: {
    title: "Event registrations",
    columns: [
      { key: "eventTitle", label: "Event" },
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "mobile", label: "Mobile" },
      { key: "institution", label: "Institution" },
    ],
  },
  contact: {
    title: "Contact enquiries",
    columns: [
      { key: "fullName", label: "Name" },
      { key: "email", label: "Email" },
      { key: "mobile", label: "Mobile" },
      { key: "iAmA", label: "I am a" },
      { key: "message", label: "Message" },
    ],
  },
  newsletter: {
    title: "Newsletter subscribers",
    columns: [{ key: "email", label: "Email" }],
  },
};

/* eslint-disable @typescript-eslint/no-explicit-any */
const delegates: Record<FormKind, any> = {
  idea: db.ideaSubmission,
  incubation: db.incubationApplication,
  mentor: db.mentorApplication,
  partner: db.partnerEnquiry,
  event: db.eventRegistration,
  contact: db.contactEnquiry,
  newsletter: db.newsletterSubscriber,
};

export type Row = Record<string, unknown> & {
  id: string;
  reference: string;
  status: string;
  createdAt: Date;
  pitchDeckKey?: string | null;
  pitchDeckName?: string | null;
};

export async function listRows(kind: FormKind, opts: { status?: string; take?: number } = {}): Promise<Row[]> {
  return delegates[kind].findMany({
    where: opts.status ? { status: opts.status } : undefined,
    orderBy: { createdAt: "desc" },
    take: opts.take ?? 500,
  });
}

export async function countByKind() {
  const entries = await Promise.all(
    (Object.keys(delegates) as FormKind[]).map(
      async (k) => [k, await delegates[k].count({ where: k === "newsletter" ? { status: "subscribed" } : { status: "new" } })] as const,
    ),
  );
  return Object.fromEntries(entries) as Record<FormKind, number>;
}

export async function updateStatus(kind: FormKind, id: string, status: string) {
  const allowed: readonly string[] = kind === "newsletter" ? newsletterStatuses : statuses;
  if (!allowed.includes(status)) throw new Error("Invalid status");
  return delegates[kind].update({
    where: { id },
    data: kind === "newsletter" ? { status, unsubscribedAt: status === "unsubscribed" ? new Date() : null } : { status },
  });
}

export async function findDeck(key: string) {
  const [idea, inc] = await Promise.all([
    db.ideaSubmission.findFirst({ where: { pitchDeckKey: key }, select: { pitchDeckName: true } }),
    db.incubationApplication.findFirst({ where: { pitchDeckKey: key }, select: { pitchDeckName: true } }),
  ]);
  return idea?.pitchDeckName ?? inc?.pitchDeckName ?? null;
}

export function toCsv(kind: FormKind, rows: Row[]) {
  const cols = [
    { key: "reference", label: "Reference" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Submitted" },
    ...trackers[kind].columns,
  ];
  const cell = (v: unknown) => {
    const s = v instanceof Date ? v.toISOString() : v == null ? "" : String(v);
    // Neutralise spreadsheet formula injection, then quote.
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  return [cols.map((c) => cell(c.label)).join(","), ...rows.map((r) => cols.map((c) => cell(r[c.key])).join(","))].join("\r\n");
}
