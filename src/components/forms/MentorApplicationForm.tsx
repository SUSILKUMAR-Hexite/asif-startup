"use client";

import { mentorSchema, type MentorInput } from "@/lib/forms/schemas";
import { availabilityOptions, experienceOptions, mentorExpertiseOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { CheckboxGroupField, ConsentField, SelectField, TextAreaField, TextField } from "./fields";
import { FormSuccess } from "./FormFeedback";
import { SimpleForm } from "./SimpleForm";

export function MentorApplicationForm() {
  return (
    <div className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-5 sm:p-8 lg:p-10">
      <SimpleForm<MentorInput>
        kind="mentor"
        schema={mentorSchema}
        defaultValues={{
          name: "",
          email: "",
          mobile: "",
          organisation: "",
          designation: "",
          expertise: [],
          experienceSummary: "",
          linkedin: "",
          consent: false as unknown as true,
        }}
        submitLabel="Become a Mentor"
        renderSuccess={(reference) => (
          <FormSuccess
            title="Thank you for offering your time"
            reference={reference}
            message="Our mentor coordinator will review your profile and reach out to discuss how you'd like to contribute. A confirmation is on its way to your inbox."
          >
            <ButtonLink href="/mentors" variant="outline">
              Back to Mentors
            </ButtonLink>
          </FormSuccess>
        )}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField<MentorInput> name="name" label="Name" autoComplete="name" />
          <TextField<MentorInput> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
          <TextField<MentorInput> name="organisation" label="Organisation" autoComplete="organization" />
          <TextField<MentorInput> name="designation" label="Role / Designation" autoComplete="organization-title" />
          <TextField<MentorInput> name="mobile" label="Phone" type="tel" autoComplete="tel" inputMode="tel" required={false} />
          <TextField<MentorInput>
            name="linkedin"
            label="LinkedIn"
            type="url"
            inputMode="url"
            placeholder="https://www.linkedin.com/in/your-profile"
          />
        </div>
        <CheckboxGroupField<MentorInput> name="expertise" label="Expertise" options={mentorExpertiseOptions} hint="Choose all that apply" />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField<MentorInput> name="experience" label="Experience" options={experienceOptions} />
          <SelectField<MentorInput> name="availability" label="Availability" options={availabilityOptions} />
        </div>
        <TextAreaField<MentorInput>
          name="experienceSummary"
          label="Tell us about your experience"
          maxLength={1500}
          hint="Roles you've held, ventures you've built or backed, and where you can help founders most."
        />
        <ConsentField<MentorInput> purpose="assess my mentor application and contact me about mentoring opportunities" />
      </SimpleForm>
    </div>
  );
}
