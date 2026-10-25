"use client";

import { contactSchema, type ContactInput } from "@/lib/forms/schemas";
import { iAmAOptions } from "@/lib/forms/options";
import { ButtonLink } from "@/components/ui/Button";
import { ChoiceField, ConsentField, TextAreaField, TextField } from "./fields";
import { FormSuccess } from "./FormFeedback";
import { SimpleForm } from "./SimpleForm";

type IAmA = (typeof iAmAOptions)[number];

export function ContactForm({ defaultIAmA }: { defaultIAmA?: string }) {
  const preset = iAmAOptions.includes(defaultIAmA as IAmA) ? (defaultIAmA as IAmA) : undefined;
  return (
    <SimpleForm<ContactInput>
      kind="contact"
      schema={contactSchema}
      defaultValues={{ fullName: "", email: "", mobile: "", iAmA: preset, message: "", consent: false as unknown as true }}
      submitLabel="Let's Connect"
      renderSuccess={(reference) => (
        <FormSuccess
          title="Message received"
          reference={reference}
          message="Thank you for reaching out. We've sent a confirmation to your email and a member of the ASIF team will reply shortly."
        >
          <ButtonLink href="/programs" variant="outline">
            Explore Our Programs
          </ButtonLink>
        </FormSuccess>
      )}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField<ContactInput> name="fullName" label="Full Name" autoComplete="name" className="sm:col-span-2" />
        <TextField<ContactInput> name="email" label="Email" type="email" autoComplete="email" inputMode="email" />
        <TextField<ContactInput> name="mobile" label="Mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" />
      </div>
      <ChoiceField<ContactInput> name="iAmA" label="I am a" options={iAmAOptions} />
      <TextAreaField<ContactInput> name="message" label="Message" maxLength={2000} rows={5} placeholder="Tell us how we can help" />
      <ConsentField<ContactInput> purpose="respond to my enquiry" />
    </SimpleForm>
  );
}
