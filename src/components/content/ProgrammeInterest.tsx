"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { clsx } from "clsx";
import type { ProgrammeListing } from "@/content/types";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";

/**
 * Register Interest for the programmes that have no subpage (Part 2: only 4 subpages).
 * The card's "Register Interest" link (?interest=<slug>#register-interest) pre-selects the programme.
 */
export function ProgrammeInterest({ options }: { options: ProgrammeListing[] }) {
  const params = useSearchParams();
  const fromLink = options.find((o) => o.slug === params.get("interest"))?.slug;
  const [chosen, setChosen] = useState<string | null>(null);
  const slug = chosen ?? fromLink ?? options[0].slug;
  const current = options.find((o) => o.slug === slug)!;

  return (
    <div>
      <fieldset>
        <legend className="font-display text-navy text-sm font-semibold">Programme</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o.slug}
              type="button"
              onClick={() => setChosen(o.slug)}
              aria-pressed={o.slug === slug}
              className={clsx(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                o.slug === slug ? "border-navy bg-navy text-white" : "border-line text-navy hover:border-navy/30 bg-white",
              )}
            >
              {o.title}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-8">
        <EventRegistrationForm key={current.slug} event={current.slug} eventTitle={current.title} interestOnly />
      </div>
    </div>
  );
}
