import { NextResponse, type NextRequest } from "next/server";
import { adminEnabled, isAuthorised, unauthorised } from "@/lib/server/admin-auth";

/** Protects the application tracker. Admin API routes re-check credentials themselves. */
export function proxy(request: NextRequest) {
  if (!adminEnabled()) return new NextResponse("Not found", { status: 404 });
  if (!isAuthorised(request.headers.get("authorization"))) return unauthorised();
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
