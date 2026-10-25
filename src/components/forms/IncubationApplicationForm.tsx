"use client";

import { incubationSchema, type IncubationInput } from "@/lib/forms/schemas";
import {
  registrationStatusOptions,
  revenueStatusOptions,
  sectorOptions,
  startupStageOptions,
  supportOptions,
  teamSizeOptions,
} from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { CheckboxGroupField, ConsentField, FileUploadField, SelectField, TextAreaField, TextField } from "./fields";
import { FormSuccess } from "./FormFeedback";
import { MultiStepForm, type Step } from "./MultiStepForm";

type V = IncubationInput & { pitchDeck?: File };

const steps: Step[] = [
  {
    id: "startup",
    title: "Startup Details",
    description: "The basics about your venture.",
    fields: ["startupName", "website", "sector", "location", "registration", "description"],
    content: (
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField<V> name="startupName" label="Startup Name" autoComplete="organization" />
        <TextField<V> name="website" label="Website" type="url" inputMode="url" placeholder="https://" required={false} />
        <SelectField<V> name="sector" label="Sector" options={sectorOptions} />
        <TextField<V> name="location" label="City / Town" autoComplete="address-level2" placeholder="e.g. Kumbakonam" />
        <SelectField<V> name="registration" label="Company Registration" options={registrationStatusOptions} className="sm:col-span-2" />
        <TextAreaField<V>
          name="description"
          label="What does your startup do?"
          maxLength={1200}
          rows={4}
          hint="The problem you solve, for whom, and how."
          className="sm:col-span-2"
        />
      </div>
    ),
  },
  {
    id: "founders",
    title: "Founder Information",
    description: "Who is building this venture?",
    fields: ["founderName", "founderEmail", "founderMobile", "founderRole", "institution", "teamSize", "coFounders"],
    content: (
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField<V> name="founderName" label="Lead Founder Name" autoComplete="name" />
        <TextField<V> name="founderRole" label="Role" placeholder="e.g. CEO, CTO" autoComplete="organization-title" />
        <TextField<V> name="founderEmail" label="Email" type="email" autoComplete="email" inputMode="email" />
        <TextField<V> name="founderMobile" label="Mobile" type="tel" autoComplete="tel" inputMode="tel" />
        <TextField<V> name="institution" label="Institution / Alumni of" required={false} />
        <SelectField<V> name="teamSize" label="Team Size" options={teamSizeOptions} />
        <TextAreaField<V>
          name="coFounders"
          label="Co-founders & key team members"
          required={false}
          maxLength={1200}
          rows={3}
          hint="Name, role and relevant background for each person."
          className="sm:col-span-2"
        />
      </div>
    ),
  },
  {
    id: "traction",
    title: "Stage & Traction",
    description: "Evidence matters more than projections — share what you've learned and achieved so far.",
    fields: ["stage", "revenueStatus", "traction"],
    content: (
      <>
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField<V> name="stage" label="Startup Stage" options={startupStageOptions} />
          <SelectField<V> name="revenueStatus" label="Revenue Status" options={revenueStatusOptions} />
        </div>
        <TextAreaField<V>
          name="traction"
          label="Traction"
          maxLength={1500}
          hint="Users, pilots, customer interviews, letters of intent, revenue, awards or other evidence."
        />
      </>
    ),
  },
  {
    id: "support",
    title: "Support Needed",
    description: "Tell us where ASIF can make the biggest difference.",
    fields: ["supportNeeded", "supportDetails"],
    content: (
      <>
        <CheckboxGroupField<V> name="supportNeeded" label="Support Needed" options={supportOptions} hint="Choose all that apply" />
        <TextAreaField<V> name="supportDetails" label="Anything else we should know?" required={false} maxLength={1200} rows={3} />
      </>
    ),
  },
  {
    id: "deck",
    title: "Pitch Deck & Consent",
    description: "Upload your pitch deck, review your details and submit.",
    fields: ["pitchDeck", "consent"],
    content: (
      <>
        <FileUploadField<V> name="pitchDeck" label="Pitch Deck Upload" required />
        <ConsentField<V> purpose="assess my startup for incubation, share it with ASIF reviewers and mentors, and contact me about my application" />
      </>
    ),
  },
];

export function IncubationApplicationForm() {
  return (
    <MultiStepForm<V>
      kind="incubation"
      schema={incubationSchema}
      steps={steps}
      upload={{ field: "pitchDeck", required: true }}
      submitLabel="Apply for Incubation"
      defaultValues={{
        startupName: "",
        website: "",
        location: "",
        description: "",
        founderName: "",
        founderEmail: "",
        founderMobile: "",
        founderRole: "",
        institution: "",
        coFounders: "",
        traction: "",
        supportNeeded: [],
        supportDetails: "",
        consent: false as unknown as true,
      }}
      review={(v) => [
        {
          stepIndex: 0,
          items: [
            ["Startup", String(v.startupName ?? "")],
            ["Sector", String(v.sector ?? "")],
            ["Location", String(v.location ?? "")],
          ],
        },
        {
          stepIndex: 1,
          items: [
            ["Founder", String(v.founderName ?? "")],
            ["Email", String(v.founderEmail ?? "")],
            ["Team", String(v.teamSize ?? "")],
          ],
        },
        {
          stepIndex: 2,
          items: [
            ["Stage", String(v.stage ?? "")],
            ["Revenue", String(v.revenueStatus ?? "")],
          ],
        },
        { stepIndex: 3, items: [["Support", Array.isArray(v.supportNeeded) ? v.supportNeeded.join(", ") : ""]] },
      ]}
      renderSuccess={(reference) => (
        <FormSuccess
          title="Application received"
          reference={reference}
          message="Thank you for applying to ASIF incubation. Our incubation manager will review your application and pitch deck and contact you about the next stage. A confirmation is on its way to your inbox."
        >
          <ButtonLink href="/what-we-do#startup-incubation">What Incubation Includes</ButtonLink>
          <ButtonLink href="/mentors" variant="outline">
            Meet Our Mentors
          </ButtonLink>
        </FormSuccess>
      )}
    />
  );
}
