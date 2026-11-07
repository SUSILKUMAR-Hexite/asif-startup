import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { antiSpam, formKinds, schemaFor, uploadRule, type FormKind, type FormResponse } from "@/lib/forms/schemas";
import { clientIp, hashIp, looksAutomated, rateLimited } from "@/lib/server/spam";
import { storeUpload, UploadError, type StoredFile } from "@/lib/server/storage";
import {
  handleContact,
  handleEvent,
  handleIdea,
  handleIncubation,
  handleMentor,
  handleNewsletter,
  handlePartner,
  SubmissionError,
} from "@/lib/server/submissions";

export const runtime = "nodejs";

const handlers = {
  idea: handleIdea,
  incubation: handleIncubation,
  mentor: handleMentor,
  partner: handlePartner,
  event: handleEvent,
  contact: handleContact,
  newsletter: handleNewsletter,
} as const;

const json = (body: FormResponse, status = 200) => NextResponse.json(body, { status });

/**
 * POST /api/forms/{idea|incubation|mentor|partner|event|contact|newsletter}
 * Body: multipart/form-data with `payload` (JSON string) and optional `pitchDeck` file.
 */
export async function POST(req: NextRequest, ctx: RouteContext<"/api/forms/[form]">) {
  const { form } = await ctx.params;
  if (!formKinds.includes(form as FormKind)) return json({ ok: false, message: "Unknown form" }, 404);
  const kind = form as FormKind;

  const ip = clientIp(req.headers);
  if (rateLimited(`${kind}:${ip}`, kind === "newsletter" ? 5 : 8)) {
    return json({ ok: false, message: "Too many submissions. Please wait a few minutes and try again." }, 429);
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return json({ ok: false, message: "Invalid submission" }, 400);
  }

  let raw: unknown;
  try {
    raw = JSON.parse(String(formData.get("payload") ?? ""));
  } catch {
    return json({ ok: false, message: "Invalid submission" }, 400);
  }

  // Spam checks — respond with a generic success so bots learn nothing.
  const spam = antiSpam.safeParse(raw);
  if (!spam.success || looksAutomated({ gotcha: spam.data._gotcha, startedAt: spam.data._startedAt })) {
    return json({ ok: true, reference: "RECEIVED", message: "Thank you." });
  }

  const parsed = schemaFor[kind].safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return json({ ok: false, message: "Please correct the highlighted fields.", fieldErrors }, 422);
  }

  try {
    let stored: StoredFile | undefined;
    const rule = uploadRule[kind];
    if (rule) {
      const file = formData.get(rule.field);
      if (file instanceof File && file.size > 0) stored = await storeUpload(file, kind);
      else if (rule.required)
        return json({ ok: false, message: "Please upload your pitch deck.", fieldErrors: { pitchDeck: "A pitch deck is required" } }, 422);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await (handlers[kind] as (d: any, c: any) => Promise<{ reference: string; message: string }>)(parsed.data, {
      ipHash: hashIp(ip),
      file: stored,
    });
    return json({ ok: true, ...result }, 201);
  } catch (err) {
    if (err instanceof UploadError) return json({ ok: false, message: err.message, fieldErrors: { pitchDeck: err.message } }, 422);
    if (err instanceof SubmissionError) return json({ ok: false, message: err.message, fieldErrors: err.fieldErrors }, 422);
    if (err instanceof z.ZodError) return json({ ok: false, message: "Invalid submission" }, 400);
    console.error(`[forms:${kind}]`, err);
    return json({ ok: false, message: "Something went wrong on our side. Please try again in a moment." }, 500);
  }
}
