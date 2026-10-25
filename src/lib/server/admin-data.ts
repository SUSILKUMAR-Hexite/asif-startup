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
      { key: "institution", label: "Institution" },
      { key: "ideaTitle", label: "Idea" },
      { key: "stage", label: "Stage" },
      { key: "sector", label: "Sector" },
      { key: "teamSize", label: "Team" },
      { key: "problem", label: "Problem" },
      { key: "solution", label: "Solution" },
    ],
  },
  incubation: {
    title: "Incubation applications",
    columns: [
      { key: "startupName", label: "Startup" },
      { key: "founderName", label: "Founder" },
      { key: "founderEmail", label: "Email" },
      { key: "founderMobile", label: "Mobile" },
      { key: "sector", label: "Sector" },
      { key: "stage", label: "Stage" },
      { key: "revenueStatus", label: "Revenue" },
      { key: "supportNeeded", label: "Support needed" },
      { key: "location", label: "Location" },
      { key: "website", label: "Website" },
      { key: "registration", label: "Registration" },
      { key: "teamSize", label: "Team" },
      { key: "description", label: "Description" },
      { key: "traction", label: "Traction" },
    ],
  },
  mentor: {
    title: "Mentor applications",
    columns: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "organisation", label: "Organisation" },
      { key: "designation", label: "Role" },
      { key: "expertise", label: "Expertise" },
      { key: "experience", label: "Experience" },
      { key: "availability", label: "Availability" },
      { key: "linkedin", label: "LinkedIn" },
      { key: "experienceSummary", label: "Summary" },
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
