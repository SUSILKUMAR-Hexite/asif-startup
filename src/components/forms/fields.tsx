"use client";

import { clsx } from "clsx";
import { AlertCircle, Check, FileText, UploadCloud, X } from "lucide-react";
import { useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useFormContext, useController, type FieldValues, type Path } from "react-hook-form";
import Link from "next/link";
import { checkUploadMeta } from "@/lib/forms/schemas";
import { UPLOAD_ACCEPT } from "@/lib/forms/options";

/* ── shared styles ──────────────────────────────────────────── */
const control =
  "block w-full rounded-xl border bg-white px-4 text-[0.97rem] text-navy placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 " +
  "focus:outline-none focus:ring-4 focus:ring-purple/15 focus:border-purple disabled:bg-canvas";
const controlState = (invalid: boolean) => (invalid ? "border-magenta-deep/70" : "border-navy/15 hover:border-navy/30");

function useFieldError(name: string) {
  const {
    formState: { errors },
  } = useFormContext();
  const err = errors[name];
  return typeof err?.message === "string" ? err.message : undefined;
}

type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
  as?: "div" | "fieldset";
};

export function FieldShell({ id, label, required, hint, error, children, className, as = "div" }: FieldShellProps) {
  const LabelTag = as === "fieldset" ? "legend" : "label";
  const Wrapper = as;
  return (
    <Wrapper className={clsx("min-w-0", className)} aria-describedby={as === "fieldset" ? describedBy(id, hint, error) : undefined}>
      <LabelTag {...(as === "div" ? { htmlFor: id } : {})} className="text-navy mb-2 block text-sm font-semibold">
        {label}
        {required ? (
          <span className="text-magenta-deep ml-0.5" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-muted ml-1.5 font-normal">(optional)</span>
        )}
      </LabelTag>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-muted mt-1.5 text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-magenta-deep mt-1.5 flex items-center gap-1.5 text-sm font-medium">
          <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </Wrapper>
  );
}

const describedBy = (id: string, hint?: string, error?: string) =>
  [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;

type BaseProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  required?: boolean;
  hint?: string;
  className?: string;
};

export function TextField<T extends FieldValues>({
  name,
  label,
  required = true,
  hint,
  className,
  ...input
}: BaseProps<T> & Omit<ComponentProps<"input">, "name">) {
  const id = useId();
  const { register } = useFormContext<T>();
  const error = useFieldError(name);
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <input
        id={id}
        {...register(name)}
        {...input}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={clsx(control, controlState(!!error), "h-12")}
      />
    </FieldShell>
  );
}

export function TextAreaField<T extends FieldValues>({
  name,
  label,
  required = true,
  hint,
  className,
  maxLength,
  rows = 5,
  ...rest
}: BaseProps<T> & Omit<ComponentProps<"textarea">, "name">) {
  const id = useId();
  const { register, watch } = useFormContext<T>();
  const error = useFieldError(name);
  const value = (watch(name) as string | undefined) ?? "";
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        {...register(name)}
        {...rest}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={clsx(control, controlState(!!error), "resize-y py-3 leading-relaxed")}
      />
      {maxLength && (
        <p className="text-muted mt-1 text-right text-xs" aria-hidden="true">
          {value.length}/{maxLength}
        </p>
      )}
    </FieldShell>
  );
}

export function SelectField<T extends FieldValues>({
  name,
  label,
  options,
  required = true,
  hint,
  className,
  placeholder = "Select an option",
}: BaseProps<T> & { options: readonly string[]; placeholder?: string }) {
  const id = useId();
  const { register } = useFormContext<T>();
  const error = useFieldError(name);
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          // Start on the placeholder so no option is silently pre-selected; saved drafts still restore.
          defaultValue=""
          {...register(name)}
          aria-invalid={error ? true : undefined}
          aria-required={required || undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={clsx(control, controlState(!!error), "h-12 appearance-none pr-10")}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="text-navy/60 pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
        >
          <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </FieldShell>
  );
}

/** Radio pills — used for short single-choice lists such as "I am a". */
export function ChoiceField<T extends FieldValues>({
  name,
  label,
  options,
  required = true,
  hint,
  className,
}: BaseProps<T> & { options: readonly string[] }) {
  const id = useId();
  const { register } = useFormContext<T>();
  const error = useFieldError(name);
  return (
    <FieldShell as="fieldset" id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="group/choice relative cursor-pointer">
            <input type="radio" value={o} {...register(name)} className="peer sr-only" />
            <span
              className={clsx(
                "text-navy inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all duration-200",
                "peer-checked:bg-navy peer-checked:border-transparent peer-checked:text-white",
                "peer-focus-visible:ring-purple/25 peer-focus-visible:ring-4",
                error ? "border-magenta-deep/60" : "border-navy/15 hover:border-navy/35",
              )}
            >
              {o}
            </span>
          </label>
        ))}
      </div>
    </FieldShell>
  );
}

export function CheckboxGroupField<T extends FieldValues>({
  name,
  label,
  options,
  required = true,
  hint,
  className,
}: BaseProps<T> & { options: readonly string[] }) {
  const id = useId();
  const { register } = useFormContext<T>();
  const error = useFieldError(name);
  return (
    <FieldShell as="fieldset" id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => (
          <label
            key={o}
            className={clsx(
              "text-navy has-[:checked]:border-purple has-[:checked]:bg-tint-lavender has-[:focus-visible]:ring-purple/20 flex cursor-pointer items-center gap-3 rounded-xl border bg-white px-4 py-3 text-sm transition has-[:focus-visible]:ring-4",
              error ? "border-magenta-deep/60" : "border-navy/15 hover:border-navy/30",
            )}
          >
            <input type="checkbox" value={o} {...register(name)} className="peer sr-only" />
            <span
              aria-hidden="true"
              className="border-navy/25 peer-checked:bg-navy flex size-5 shrink-0 items-center justify-center rounded-md border bg-white text-white transition peer-checked:border-transparent [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
            >
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            {o}
          </label>
        ))}
      </div>
    </FieldShell>
  );
}

/** DPDP-aligned consent checkbox shown on every form. */
/** Consent checkbox with the standard wording (Part 5). */
export function ConsentField<T extends FieldValues>({ name = "consent" as Path<T> }: { name?: Path<T> }) {
  const id = useId();
  const { register } = useFormContext<T>();
  const error = useFieldError(name);
  return (
    <div>
      <label htmlFor={id} className="text-body flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          id={id}
          type="checkbox"
          {...register(name)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={clsx(
            "peer-checked:bg-navy peer-focus-visible:ring-purple/25 mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border bg-white text-white transition peer-checked:border-transparent peer-focus-visible:ring-4 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100",
            error ? "border-magenta-deep" : "border-navy/30",
          )}
        >
          <Check className="size-3.5" strokeWidth={3} />
        </span>
        <span>
          I agree that ASIF may contact me about this submission and I accept the{" "}
          <Link href="/privacy-policy" target="_blank" className="text-purple-deep font-medium underline underline-offset-2">
            Privacy Policy
          </Link>
          .
          <span className="text-magenta-deep" aria-hidden="true">
            {" "}
            *
          </span>
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} className="text-magenta-deep mt-1.5 flex items-center gap-1.5 pl-8 text-sm font-medium">
          <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/** Pitch-deck upload with drag & drop; validates type and size immediately. */
export function FileUploadField<T extends FieldValues>({ name, label, required, hint = "PDF, PPT or PPTX · up to 10 MB" }: BaseProps<T>) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const { control: formControl, setError, clearErrors } = useFormContext<T>();
  const { field } = useController({ name, control: formControl });
  const error = useFieldError(name);
  const file = field.value as File | undefined | null;

  const accept = (f: File | undefined) => {
    if (!f) return;
    const problem = checkUploadMeta(f);
    if (problem) {
      field.onChange(undefined);
      setError(name, { type: "validate", message: problem });
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    clearErrors(name);
    field.onChange(f);
  };

  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error}>
      {file ? (
        <div className="border-purple/40 bg-tint-lavender flex items-center gap-4 rounded-xl border px-4 py-4">
          <span className="text-purple flex size-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
            <FileText aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-navy truncate font-medium">{file.name}</p>
            <p className="text-muted text-sm">{(file.size / (1024 * 1024)).toFixed(2)} MB · ready to upload</p>
          </div>
          <button
            type="button"
            onClick={() => {
              field.onChange(undefined);
              if (inputRef.current) inputRef.current.value = "";
            }}
            className="text-navy inline-flex size-9 items-center justify-center rounded-full hover:bg-white"
            aria-label={`Remove ${file.name}`}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            accept(e.dataTransfer.files?.[0]);
          }}
          className={clsx(
            "has-[:focus-visible]:ring-purple/25 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 text-center transition has-[:focus-visible]:ring-4",
            dragging
              ? "border-purple bg-tint-lavender"
              : error
                ? "border-magenta-deep/60"
                : "border-navy/15 hover:border-purple/50 hover:bg-canvas",
          )}
        >
          <UploadCloud aria-hidden="true" className="icon-gradient size-8" strokeWidth={1.5} />
          <span className="text-navy font-medium">
            <span className="text-purple-deep underline underline-offset-2">Choose a file</span> or drag it here
          </span>
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={UPLOAD_ACCEPT}
            className="sr-only"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(id, hint, error)}
            onChange={(e) => accept(e.target.files?.[0])}
            onBlur={field.onBlur}
          />
        </label>
      )}
    </FieldShell>
  );
}

/** Off-screen honeypot. Real users never see or fill it. */
export function Honeypot() {
  const { register } = useFormContext();
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
      </label>
    </div>
  );
}
