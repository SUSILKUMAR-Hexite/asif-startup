import { NextResponse, type NextRequest } from "next/server";
import { isAuthorised, unauthorised } from "@/lib/server/admin-auth";
import { findDeck } from "@/lib/server/admin-data";
import { readUpload } from "@/lib/server/storage";

export const runtime = "nodejs";

/** GET /api/admin/file?key=… — authenticated pitch-deck download. */
export async function GET(req: NextRequest) {
  if (!isAuthorised(req.headers.get("authorization"))) return unauthorised();
  const key = req.nextUrl.searchParams.get("key") ?? "";
  const name = await findDeck(key);
  if (!name) return new NextResponse("Not found", { status: 404 });
  try {
    const { body, contentType } = await readUpload(key);
    return new NextResponse(Buffer.from(body), {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${name.replace(/"/g, "")}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
