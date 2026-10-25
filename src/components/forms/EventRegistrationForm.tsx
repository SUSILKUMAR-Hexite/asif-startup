"use client";

import { eventRegistrationSchema, type EventRegistrationInput } from "@/lib/forms/schemas";
import { ButtonLink } from "@/components/ui/Button";
import { ConsentField, TextField } from "./fields";
import { FormSuccess } from "./FormFeedback";
import { SimpleForm } from "./SimpleForm";

export function EventRegistrationForm({ event, eventTitle, interestOnly }: { event: string; eventTitle: string; interestOnly?: boolean }) {
  return (
    <SimpleForm<EventRegistrationInput>
      kind="event"
      schema={eventRegistrationSchema}
      defaultValues={{ name: "", email: "", mobile: "", institution: "", event, consent: false as unknown as true }}
      submitLabel="Register Now"
      fullWidthButton
      renderSuccess={(reference, message) => (
        <FormSuccess
          title={message}
          reference={reference}
          message={
            interestOnly
              ? `We'll email you as soon as dates for the next ${eventTitle} are announced.`
              : `A confirmation for ${eventTitle} is on its way to your inbox.`
          }
        >
          <ButtonLink href="/programs" variant="outline">
            Explore Our Programs
          </ButtonLink>
        </FormSuccess>
      )}
    >
      <TextField<EventRegistrationInput> name="name" label="Name" autoComplete="name" />
      <TextField<EventRegistrationInput> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
      <TextField<EventRegistrationInput> name="mobile" label="Mobile" type="tel" autoComplete="tel" inputMode="tel" />
      <TextField<EventRegistrationInput>
        name="institution"
        label="Institution"
        autoComplete="organization"
        placeholder="College / school / organisation"
      />
      <ConsentField<EventRegistrationInput> purpose={`register me for ${eventTitle} and send me related updates`} />
    </SimpleForm>
  );
}
