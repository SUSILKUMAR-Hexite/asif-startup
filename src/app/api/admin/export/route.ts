import { NextResponse, type NextRequest } from "next/server";
import { formKinds, type FormKind } from "@/lib/forms/schemas";
import { isAuthorised, unauthorised } from "@/lib/server/admin-auth";
import { listRows, toCsv } from "@/lib/server/admin-data";

export const runtime = "nodejs";

/** GET /api/admin/export?form=idea — CSV export (opens in Excel / Google Sheets). */
export async function GET(req: NextRequest) {
  if (!isAuthorised(req.headers.get("authorization"))) return unauthorised();
  const kind = req.nextUrl.searchParams.get("form") as FormKind;
  if (!formKinds.includes(kind)) return new NextResponse("Bad request", { status: 400 });
  const csv = toCsv(kind, await listRows(kind, { take: 10000 }));
  return new NextResponse(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="asif-${kind}-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
