"use client";

import { ideaSchema, type IdeaInput } from "@/lib/forms/schemas";
import { ideaStageOptions, yearOfStudyOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { ConsentField, SelectField, TextAreaField, TextField } from "./fields";
import { FormSuccess, SUCCESS_MESSAGE } from "./FormFeedback";
import { MultiStepForm, type Step } from "./MultiStepForm";

type V = IdeaInput;

/**
 * Submit Your Idea (Part 5). Fields: name, email, phone, college and department, year, idea title,
 * problem, proposed solution, stage (Idea, Validation, Prototype), team members, consent.
 */
const steps: Step[] = [
  {
    id: "applicant",
    title: "About You",
    fields: ["name", "email", "mobile", "institution", "yearOfStudy"],
    content: (
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField<V> name="name" label="Name" autoComplete="name" className="sm:col-span-2" />
        <TextField<V> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
        <TextField<V> name="mobile" label="Phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" />
        <TextField<V> name="institution" label="College and Department" autoComplete="organization" />
        <SelectField<V> name="yearOfStudy" label="Year" options={yearOfStudyOptions} />
      </div>
    ),
  },
  {
    id: "idea",
    title: "Your Idea",
    fields: ["ideaTitle", "problem", "solution"],
    content: (
      <>
        <TextField<V> name="ideaTitle" label="Idea Title" maxLength={120} />
        <TextAreaField<V> name="problem" label="Problem" maxLength={1500} />
        <TextAreaField<V> name="solution" label="Proposed Solution" maxLength={1500} />
      </>
    ),
  },
  {
    id: "team",
    title: "Stage & Team",
    fields: ["stage", "teamMembers"],
    content: (
      <>
        <SelectField<V> name="stage" label="Stage" options={ideaStageOptions} />
        <TextAreaField<V> name="teamMembers" label="Team Members" required={false} maxLength={600} rows={3} />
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

export function IdeaSubmissionForm() {
  return (
    <MultiStepForm<V>
      kind="idea"
      schema={ideaSchema}
      steps={steps}
      submitLabel="Submit Your Idea"
      defaultValues={{
        name: "",
        email: "",
        mobile: "",
        institution: "",
        ideaTitle: "",
        problem: "",
        solution: "",
        teamMembers: "",
        consent: false as unknown as true,
      }}
      review={(v) => [
        {
          stepIndex: 0,
          items: [
            ["Name", String(v.name ?? "")],
            ["Email", String(v.email ?? "")],
            ["Phone", String(v.mobile ?? "")],
            ["College and department", String(v.institution ?? "")],
            ["Year", String(v.yearOfStudy ?? "")],
          ],
        },
        { stepIndex: 1, items: [["Idea title", String(v.ideaTitle ?? "")]] },
        {
          stepIndex: 2,
          items: [
            ["Stage", String(v.stage ?? "")],
            ["Team members", String(v.teamMembers || "—")],
          ],
        },
      ]}
      renderSuccess={(reference) => (
        <FormSuccess title="Thank you" reference={reference} message={SUCCESS_MESSAGE}>
          <ButtonLink href="/programs">Explore Our Programs</ButtonLink>
        </FormSuccess>
      )}
    />
  );
}
