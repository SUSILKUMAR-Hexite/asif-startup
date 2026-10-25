import { timingSafeEqual } from "node:crypto";

/** HTTP Basic auth check for the admin tracker. Disabled entirely when ADMIN_PASSWORD is unset. */
export function adminEnabled() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function isAuthorised(authorization: string | null) {
  if (!adminEnabled() || !authorization?.startsWith("Basic ")) return false;
  const decoded = Buffer.from(authorization.slice(6), "base64").toString("utf8");
  const sep = decoded.indexOf(":");
  if (sep < 0) return false;
  const user = decoded.slice(0, sep);
  const pass = decoded.slice(sep + 1);
  return safeEqual(user, process.env.ADMIN_USERNAME || "admin") && safeEqual(pass, process.env.ADMIN_PASSWORD!);
}

export const unauthorised = () =>
  new Response("Authentication required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="ASIF admin", charset="UTF-8"' } });
