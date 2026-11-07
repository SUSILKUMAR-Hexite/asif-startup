"use client";

import { mentorSchema, type MentorInput } from "@/lib/forms/schemas";
import { availabilityOptions, experienceOptions, mentorExpertiseOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { CheckboxGroupField, ConsentField, SelectField, TextField } from "./fields";
import { FormSuccess, SUCCESS_MESSAGE } from "./FormFeedback";
import { SimpleForm } from "./SimpleForm";

/**
 * Become a Mentor (Part 5). Fields: name, email, organisation, designation, areas of expertise,
 * years of experience, availability, LinkedIn, consent.
 */
export function MentorApplicationForm() {
  return (
    <div className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-5 sm:p-8 lg:p-10">
      <SimpleForm<MentorInput>
        kind="mentor"
        schema={mentorSchema}
        defaultValues={{
          name: "",
          email: "",
          organisation: "",
          designation: "",
          expertise: [],
          linkedin: "",
          consent: false as unknown as true,
        }}
        submitLabel="Become a Mentor"
        renderSuccess={(reference) => (
          <FormSuccess title="Thank you" reference={reference} message={SUCCESS_MESSAGE}>
            <ButtonLink href="/mentors" variant="outline">
              Mentors &amp; Partners
            </ButtonLink>
          </FormSuccess>
        )}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField<MentorInput> name="name" label="Name" autoComplete="name" />
          <TextField<MentorInput> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
          <TextField<MentorInput> name="organisation" label="Organisation" autoComplete="organization" />
          <TextField<MentorInput> name="designation" label="Designation" autoComplete="organization-title" />
        </div>
        <CheckboxGroupField<MentorInput>
          name="expertise"
          label="Areas of Expertise"
          options={mentorExpertiseOptions}
          hint="Choose all that apply"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField<MentorInput> name="experience" label="Years of Experience" options={experienceOptions} />
          <SelectField<MentorInput> name="availability" label="Availability" options={availabilityOptions} />
        </div>
        <TextField<MentorInput>
          name="linkedin"
          label="LinkedIn"
          type="url"
          inputMode="url"
          placeholder="https://www.linkedin.com/in/your-profile"
        />
        <ConsentField<MentorInput> />
      </SimpleForm>
    </div>
  );
}
