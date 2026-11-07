import "server-only";
import { randomBytes } from "node:crypto";
import type { FormKind } from "@/lib/forms/schemas";

const prefix: Record<FormKind, string> = {
  idea: "IDEA",
  incubation: "INC",
  mentor: "MEN",
  partner: "PAR",
  event: "EVT",
  contact: "ENQ",
  newsletter: "NEWS",
};

/** Human-friendly reference, e.g. IDEA-2026-7K3QZP. Unambiguous alphabet (no 0/O/1/I). */
export function newReference(kind: FormKind) {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = randomBytes(6);
  const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `${prefix[kind]}-${new Date().getFullYear()}-${code}`;
}
