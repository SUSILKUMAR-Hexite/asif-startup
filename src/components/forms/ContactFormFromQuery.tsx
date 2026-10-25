"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";

/** Pre-selects "I am a" from ?enquiry=Partner (used by "Partner with us" links). */
export function ContactFormFromQuery() {
  const params = useSearchParams();
  return <ContactForm key={params.get("enquiry") ?? ""} defaultIAmA={params.get("enquiry") ?? undefined} />;
}
