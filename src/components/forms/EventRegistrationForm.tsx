"use client";

import { eventRegistrationSchema, type EventRegistrationInput } from "@/lib/forms/schemas";
import { ButtonLink } from "@/components/ui/Button";
import { ConsentField, TextField } from "./fields";
import { FormSuccess, SUCCESS_MESSAGE } from "./FormFeedback";
import { SimpleForm } from "./SimpleForm";

export function EventRegistrationForm({ event, eventTitle, interestOnly }: { event: string; eventTitle: string; interestOnly?: boolean }) {
  return (
    <SimpleForm<EventRegistrationInput>
      kind="event"
      schema={eventRegistrationSchema}
      defaultValues={{ name: "", email: "", mobile: "", institution: "", event, consent: false as unknown as true }}
      submitLabel={interestOnly ? "Register Interest" : "Register Now"}
      fullWidthButton
      renderSuccess={(reference, message) => (
        <FormSuccess title={interestOnly ? `Interest registered: ${eventTitle}` : message} reference={reference} message={SUCCESS_MESSAGE}>
          <ButtonLink href="/programs" variant="outline">
            Explore Our Programs
          </ButtonLink>
        </FormSuccess>
      )}
    >
      <TextField<EventRegistrationInput> name="name" label="Name" autoComplete="name" />
      <TextField<EventRegistrationInput> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
      <TextField<EventRegistrationInput> name="mobile" label="Phone" type="tel" autoComplete="tel" inputMode="tel" />
      <TextField<EventRegistrationInput>
        name="institution"
        label="Institution"
        autoComplete="organization"
        placeholder="College / school / organisation"
      />
      <ConsentField<EventRegistrationInput> />
    </SimpleForm>
  );
}
