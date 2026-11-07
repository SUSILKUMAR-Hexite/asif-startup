"use client";

import { partnerSchema, type PartnerInput } from "@/lib/forms/schemas";
import { collaborationOptions, partnerTypeOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { CheckboxGroupField, ConsentField, SelectField, TextAreaField, TextField } from "./fields";
import { FormSuccess, SUCCESS_MESSAGE } from "./FormFeedback";
import { SimpleForm } from "./SimpleForm";

/**
 * Partner With ASIF (Part 5, new). Fields: organisation, type (institution, industry, government,
 * research, other), contact person, email, phone, area of collaboration, message, consent.
 */
export function PartnerForm() {
  return (
    <div className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-5 sm:p-8 lg:p-10">
      <SimpleForm<PartnerInput>
        kind="partner"
        schema={partnerSchema}
        defaultValues={{
          organisation: "",
          contactPerson: "",
          email: "",
          phone: "",
          areas: [],
          message: "",
          consent: false as unknown as true,
        }}
        submitLabel="Partner With ASIF"
        renderSuccess={(reference) => (
          <FormSuccess title="Thank you" reference={reference} message={SUCCESS_MESSAGE}>
            <ButtonLink href="/mentors" variant="outline">
              Mentors &amp; Partners
            </ButtonLink>
          </FormSuccess>
        )}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField<PartnerInput> name="organisation" label="Organisation" autoComplete="organization" />
          <SelectField<PartnerInput> name="organisationType" label="Type" options={partnerTypeOptions} />
          <TextField<PartnerInput> name="contactPerson" label="Contact Person" autoComplete="name" />
          <TextField<PartnerInput> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
          <TextField<PartnerInput> name="phone" label="Phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" />
        </div>
        <CheckboxGroupField<PartnerInput>
          name="areas"
          label="Area of Collaboration"
          options={collaborationOptions}
          hint="Choose all that apply"
        />
        <TextAreaField<PartnerInput> name="message" label="Message" maxLength={2000} />
        <ConsentField<PartnerInput> />
      </SimpleForm>
    </div>
  );
}
