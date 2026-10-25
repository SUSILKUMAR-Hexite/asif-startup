"use client";

import { ideaSchema, type IdeaInput } from "@/lib/forms/schemas";
import { ideaStageOptions, sectorOptions, teamSizeOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { ConsentField, FileUploadField, SelectField, TextAreaField, TextField } from "./fields";
import { FormSuccess } from "./FormFeedback";
import { MultiStepForm, type Step } from "./MultiStepForm";

type V = IdeaInput & { pitchDeck?: File };

const steps: Step[] = [
  {
    id: "applicant",
    title: "Applicant Details",
    description: "Tell us who you are so we can follow up on your idea.",
    fields: ["name", "email", "mobile", "institution"],
    content: (
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField<V> name="name" label="Name" autoComplete="name" className="sm:col-span-2" />
        <TextField<V> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
        <TextField<V> name="mobile" label="Mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" />
        <TextField<V>
          name="institution"
          label="Institution"
          autoComplete="organization"
          placeholder="College / department or organisation"
          className="sm:col-span-2"
        />
      </div>
    ),
  },
  {
    id: "idea",
    title: "Idea Details",
    description: "Describe the problem first — a clear problem is the strongest start an idea can have.",
    fields: ["ideaTitle", "problem", "solution"],
    content: (
      <>
        <TextField<V> name="ideaTitle" label="Idea Title" placeholder="A short, descriptive name for your idea" maxLength={120} />
        <TextAreaField<V>
          name="problem"
          label="Problem"
          maxLength={1500}
          hint="Who faces this problem, how often, and what does it cost them today?"
        />
        <TextAreaField<V>
          name="solution"
          label="Solution"
          maxLength={1500}
          hint="How does your idea solve it, and what makes it better than what people do now?"
        />
      </>
    ),
  },
  {
    id: "startup",
    title: "Startup Information",
    description: "Help us understand where your idea is today.",
    fields: ["stage", "teamSize", "sector"],
    content: (
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField<V> name="stage" label="Stage" options={ideaStageOptions} className="sm:col-span-2" />
        <SelectField<V> name="teamSize" label="Team Size" options={teamSizeOptions} />
        <SelectField<V> name="sector" label="Sector" options={sectorOptions} />
      </div>
    ),
  },
  {
    id: "deck",
    title: "Pitch Deck",
    description: "Have a deck? Upload it — it helps reviewers understand your idea faster. No deck yet? You can skip this step.",
    fields: ["pitchDeck"],
    content: (
      <>
        <FileUploadField<V> name="pitchDeck" label="Pitch Deck Upload" required={false} />
        <p className="text-muted text-sm">
          Not sure what to include? Read{" "}
          <a
            href="/resources/building-your-first-pitch-deck"
            target="_blank"
            className="text-purple-deep font-medium underline underline-offset-2"
          >
            Building Your First Pitch Deck
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "consent",
    title: "Review & Consent",
    description: "Check your details, then confirm your consent to submit.",
    fields: ["consent"],
    content: <ConsentField<V> purpose="review my idea, contact me about it and include it in ASIF's application records" />,
  },
];

export function IdeaSubmissionForm() {
  return (
    <MultiStepForm<V>
      kind="idea"
      schema={ideaSchema}
      steps={steps}
      upload={{ field: "pitchDeck", required: false }}
      submitLabel="Submit Your Idea"
      defaultValues={{
        name: "",
        email: "",
        mobile: "",
        institution: "",
        ideaTitle: "",
        problem: "",
        solution: "",
        consent: false as unknown as true,
      }}
      review={(v) => [
        {
          stepIndex: 0,
          items: [
            ["Name", String(v.name ?? "")],
            ["Email", String(v.email ?? "")],
            ["Mobile", String(v.mobile ?? "")],
            ["Institution", String(v.institution ?? "")],
          ],
        },
        { stepIndex: 1, items: [["Idea", String(v.ideaTitle ?? "")]] },
        {
          stepIndex: 2,
          items: [
            ["Stage", String(v.stage ?? "")],
            ["Team", String(v.teamSize ?? "")],
            ["Sector", String(v.sector ?? "")],
          ],
        },
        { stepIndex: 3, items: [["Deck", v.pitchDeck instanceof File ? v.pitchDeck.name : "Not attached"]] },
      ]}
      renderSuccess={(reference) => (
        <FormSuccess
          title="Your idea is on its way"
          reference={reference}
          message="Thank you for submitting your idea to ASIF. We've emailed you a confirmation, and our team will review your submission and contact you about the next step."
        >
          <ButtonLink href="/programs">Explore Our Programs</ButtonLink>
          <ButtonLink href="/resources" variant="outline">
            Founder Resources
          </ButtonLink>
        </FormSuccess>
      )}
    />
  );
}
