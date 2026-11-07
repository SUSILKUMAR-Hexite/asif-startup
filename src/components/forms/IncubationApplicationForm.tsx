"use client";

import { incubationSchema, type IncubationInput } from "@/lib/forms/schemas";
import { sectorOptions, startupStageOptions, supportOptions, teamSizeOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { CheckboxGroupField, ConsentField, SelectField, TextAreaField, TextField } from "./fields";
import { FormSuccess, SUCCESS_MESSAGE } from "./FormFeedback";
import { MultiStepForm, type Step } from "./MultiStepForm";

type V = IncubationInput;

/**
 * Apply for Incubation (Part 5). Fields: founder name, email, phone, venture name, domain, stage,
 * team size, problem and solution, traction so far, support needed, pitch or website link, consent.
 */
const steps: Step[] = [
  {
    id: "founder",
    title: "Founder",
    fields: ["founderName", "founderEmail", "founderMobile"],
    content: (
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField<V> name="founderName" label="Founder Name" autoComplete="name" className="sm:col-span-2" />
        <TextField<V> name="founderEmail" label="Email" type="email" autoComplete="email" inputMode="email" />
        <TextField<V> name="founderMobile" label="Phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" />
      </div>
    ),
  },
  {
    id: "venture",
    title: "Venture",
    fields: ["startupName", "sector", "stage", "teamSize"],
    content: (
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField<V> name="startupName" label="Venture Name" autoComplete="organization" className="sm:col-span-2" />
        <SelectField<V> name="sector" label="Domain" options={sectorOptions} />
        <SelectField<V> name="stage" label="Stage" options={startupStageOptions} />
        <SelectField<V> name="teamSize" label="Team Size" options={teamSizeOptions} />
      </div>
    ),
  },
  {
    id: "details",
    title: "Details",
    fields: ["description", "traction"],
    content: (
      <>
        <TextAreaField<V> name="description" label="Problem and Solution" maxLength={1500} />
        <TextAreaField<V> name="traction" label="Traction So Far" maxLength={1500} />
      </>
    ),
  },
  {
    id: "support",
    title: "Support & Link",
    fields: ["supportNeeded", "website"],
    content: (
      <>
        <CheckboxGroupField<V> name="supportNeeded" label="Support Needed" options={supportOptions} hint="Choose all that apply" />
        <TextField<V> name="website" label="Pitch or Website Link" type="url" inputMode="url" placeholder="https://" />
      </>
    ),
  },
  {
    id: "consent",
    title: "Review & Consent",
    fields: ["consent"],
    content: <ConsentField<V> />,
  },
];

export function IncubationApplicationForm() {
  return (
    <MultiStepForm<V>
      kind="incubation"
      schema={incubationSchema}
      steps={steps}
      submitLabel="Apply for Incubation"
      defaultValues={{
        founderName: "",
        founderEmail: "",
        founderMobile: "",
        startupName: "",
        description: "",
        traction: "",
        supportNeeded: [],
        website: "",
        consent: false as unknown as true,
      }}
      review={(v) => [
        {
          stepIndex: 0,
          items: [
            ["Founder", String(v.founderName ?? "")],
            ["Email", String(v.founderEmail ?? "")],
            ["Phone", String(v.founderMobile ?? "")],
          ],
        },
        {
          stepIndex: 1,
          items: [
            ["Venture", String(v.startupName ?? "")],
            ["Domain", String(v.sector ?? "")],
            ["Stage", String(v.stage ?? "")],
            ["Team size", String(v.teamSize ?? "")],
          ],
        },
        {
          stepIndex: 3,
          items: [
            ["Support needed", Array.isArray(v.supportNeeded) ? v.supportNeeded.join(", ") : ""],
            ["Pitch or website link", String(v.website ?? "")],
          ],
        },
      ]}
      renderSuccess={(reference) => (
        <FormSuccess title="Thank you" reference={reference} message={SUCCESS_MESSAGE}>
          <ButtonLink href="/what-we-do#startup-incubation" variant="outline">
            Incubation &amp; Startup Development
          </ButtonLink>
        </FormSuccess>
      )}
    />
  );
}
