import { NextResponse, type NextRequest } from "next/server";
import { formKinds, type FormKind } from "@/lib/forms/schemas";
import { isAuthorised, unauthorised } from "@/lib/server/admin-auth";
import { updateStatus } from "@/lib/server/admin-data";

export const runtime = "nodejs";

/** POST (form submit from /admin): kind, id, status → redirects back to the tracker. */
export async function POST(req: NextRequest) {
  if (!isAuthorised(req.headers.get("authorization"))) return unauthorised();
  // Basic-auth credentials are sent automatically by browsers, so block cross-site form posts (CSRF).
  const origin = req.headers.get("origin");
  if (!origin || new URL(origin).host !== req.headers.get("host")) return new NextResponse("Forbidden", { status: 403 });
  const data = await req.formData();
  const kind = String(data.get("kind"));
  const id = String(data.get("id"));
  const status = String(data.get("status"));
  if (!formKinds.includes(kind as FormKind)) return new NextResponse("Bad request", { status: 400 });
  try {
    await updateStatus(kind as FormKind, id, status);
  } catch {
    return new NextResponse("Bad request", { status: 400 });
  }
  return NextResponse.redirect(new URL(`/admin?form=${kind}`, req.url), 303);
}
