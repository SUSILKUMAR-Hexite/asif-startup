import "server-only";
import { createHash } from "node:crypto";

/** Minimum time (ms) a human needs to fill a form. Bots usually submit instantly. */
const MIN_FILL_MS = 2500;
const MAX_FORM_AGE_MS = 1000 * 60 * 60 * 24;

export function looksAutomated({ gotcha, startedAt }: { gotcha?: string; startedAt?: number }) {
  if (gotcha) return true;
  if (!startedAt) return true;
  const elapsed = Date.now() - startedAt;
  return elapsed < MIN_FILL_MS || elapsed > MAX_FORM_AGE_MS;
}

/**
 * Simple in-memory sliding-window rate limiter (per server instance).
 * For multi-instance / serverless production, swap for a shared store
 * such as Upstash Redis — see README "Spam protection".
 */
const hits = new Map<string, number[]>();

export function rateLimited(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t > windowMs)) hits.delete(k);
  }
  return recent.length > limit;
}

export function clientIp(headers: Headers) {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}

/** Store only a salted hash of the IP (data minimisation, DPDP Act). */
export function hashIp(ip: string) {
  const salt = process.env.IP_HASH_SALT || "asif";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}
