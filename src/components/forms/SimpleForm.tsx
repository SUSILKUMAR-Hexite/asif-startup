"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { FormProvider, useForm, type DefaultValues, type FieldValues, type Path, type Resolver } from "react-hook-form";
import type { z } from "zod";
import type { FormKind } from "@/lib/forms/schemas";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { FormError } from "./FormFeedback";
import { Honeypot } from "./fields";
import { useFormSubmit } from "./useFormSubmit";

type Props<T extends FieldValues> = {
  kind: FormKind;
  schema: z.ZodType;
  defaultValues: DefaultValues<T>;
  submitLabel: string;
  submitVariant?: ButtonVariant;
  children: ReactNode;
  renderSuccess: (reference: string, message: string) => ReactNode;
  className?: string;
  fullWidthButton?: boolean;
};

/** Single-step form: validation, anti-spam, submission and success state. */
export function SimpleForm<T extends FieldValues>({
  kind,
  schema,
  defaultValues,
  submitLabel,
  submitVariant = "gradient",
  children,
  renderSuccess,
  className,
  fullWidthButton,
}: Props<T>) {
  const methods = useForm<T>({ resolver: zodResolver(schema as never) as unknown as Resolver<T>, defaultValues, mode: "onTouched" });
  const { state, submit } = useFormSubmit<T>(kind, methods.setError);

  if (state.status === "success") return <>{renderSuccess(state.reference, state.message)}</>;

  const submitting = state.status === "submitting";
  return (
    <FormProvider {...methods}>
      <form
        noValidate
        className={className}
        onSubmit={methods.handleSubmit((values) => submit({ ...values, _gotcha: methods.getValues("_gotcha" as Path<T>) ?? "" } as T))}
      >
        <div className="relative grid gap-5">
          <Honeypot />
          {children}
          {state.status === "error" && <FormError message={state.message} />}
          <div>
            <Button
              type="submit"
              size="lg"
              variant={submitVariant}
              disabled={submitting}
              arrow={!submitting}
              className={fullWidthButton ? "w-full" : undefined}
              icon={submitting ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : undefined}
            >
              {submitting ? "Sending…" : submitLabel}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
