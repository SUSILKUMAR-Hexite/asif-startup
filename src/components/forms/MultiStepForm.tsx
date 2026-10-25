"use client";

import { AnimatePresence, m } from "framer-motion";
import { clsx } from "clsx";
import { ArrowLeft, Check, Loader2, Pencil } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FormProvider, useForm, type DefaultValues, type FieldValues, type Path, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import type { FormKind } from "@/lib/forms/schemas";
import { Button } from "@/components/ui/Button";
import { EASE } from "@/components/ui/motion";
import { FormError } from "./FormFeedback";
import { Honeypot } from "./fields";
import { useFormSubmit } from "./useFormSubmit";

export type Step = {
  id: string;
  title: string;
  description?: string;
  /** Field names validated before leaving this step. */
  fields: string[];
  content: ReactNode;
};

type Props<T extends FieldValues> = {
  kind: FormKind;
  schema: z.ZodType;
  defaultValues: DefaultValues<T>;
  steps: Step[];
  /** Upload field (kept in memory only — files cannot be persisted to sessionStorage). */
  upload?: { field: string; required: boolean };
  submitLabel: string;
  renderSuccess: (reference: string) => ReactNode;
  /** Render a review of entered values for a given step on the final step. */
  review?: (values: Record<string, unknown>) => { stepIndex: number; items: [string, string][] }[];
};

const storageKey = (kind: string) => `asif-form:${kind}`;

export function FormProgress({ steps, current, onJump }: { steps: Step[]; current: number; onJump: (i: number) => void }) {
  const pct = Math.round(((current + 1) / steps.length) * 100);
  return (
    <div>
      {/* Mobile: compact bar */}
      <div className="md:hidden">
        <div className="flex items-baseline justify-between text-sm">
          <p className="font-display text-navy font-semibold">
            Step {current + 1} of {steps.length}: {steps[current].title}
          </p>
          <p className="text-muted">{pct}%</p>
        </div>
        <div
          className="bg-navy/[0.07] mt-3 h-2 overflow-hidden rounded-full"
          role="progressbar"
          aria-label="Form progress"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={current + 1}
          aria-valuetext={`Step ${current + 1} of ${steps.length}`}
        >
          <div
            className="bg-brand h-full rounded-full transition-[width] duration-500 ease-[var(--ease-out-soft)]"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Desktop: numbered steps */}
      <ol className="hidden items-center md:flex" aria-label="Form steps">
        {steps.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s.id} className={clsx("flex items-center", i < steps.length - 1 && "flex-1")}>
              <button
                type="button"
                disabled={!done}
                onClick={() => onJump(i)}
                aria-current={active ? "step" : undefined}
                className="group flex items-center gap-3 text-left disabled:cursor-default"
              >
                <span
                  className={clsx(
                    "font-display flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300",
                    done && "bg-navy group-hover:bg-navy-800 text-white",
                    active && "bg-brand-button text-white shadow-[var(--shadow-glow)]",
                    !done && !active && "border-navy/15 text-muted border bg-white",
                  )}
                >
                  {done ? <Check aria-hidden="true" className="size-4" strokeWidth={3} /> : i + 1}
                </span>
                <span className={clsx("hidden text-sm font-medium lg:block", active ? "text-navy" : "text-muted")}>
                  {s.title}
                  {done && <span className="sr-only"> (completed — edit)</span>}
                </span>
              </button>
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="bg-navy/10 mx-3 h-0.5 flex-1 overflow-hidden rounded-full">
                  <span
                    className={clsx(
                      "bg-brand block h-full origin-left transition-transform duration-500",
                      done ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function MultiStepForm<T extends FieldValues>({
  kind,
  schema,
  defaultValues,
  steps,
  upload,
  submitLabel,
  renderSuccess,
  review,
}: Props<T>) {
  const methods = useForm<T>({
    resolver: zodResolver(schema as never) as unknown as Resolver<T>,
    defaultValues,
    mode: "onTouched",
    shouldUnregister: false,
  });
  const { state, submit } = useFormSubmit<T>(kind, methods.setError);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [restored, setRestored] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  /** Last step written to storage, so effect re-runs (e.g. React Strict Mode) don't rewrite it. */
  const savedStep = useRef(0);
  /** Only steps changed by the visitor move focus and scroll; mount and restore leave the page at the top. */
  const userNavigated = useRef(false);
  const isLast = current === steps.length - 1;

  // Restore an in-progress application (same browser tab session).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storageKey(kind));
      if (saved) {
        const { values, step } = JSON.parse(saved) as { values: Partial<T>; step: number };
        methods.reset({ ...defaultValues, ...values } as T);
        setCurrent(Math.min(Math.max(0, step), steps.length - 1));
        setRestored(true);
      }
    } catch {
      /* storage unavailable — continue without persistence */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist values on every change (files excluded).
  useEffect(() => {
    const sub = methods.watch((values) => {
      try {
        const { _gotcha: _g, ...rest } = values as Record<string, unknown>;
        void _g;
        if (upload) delete rest[upload.field];
        sessionStorage.setItem(storageKey(kind), JSON.stringify({ values: rest, step: current }));
      } catch {
        /* ignore */
      }
    });
    return () => sub.unsubscribe();
  }, [methods, kind, current, upload]);

  // Keep the saved step index in sync. Only runs when the step actually changes, so it never
  // overwrites the step that the restore effect above is about to apply.
  useEffect(() => {
    if (savedStep.current === current) return;
    savedStep.current = current;
    try {
      const saved = sessionStorage.getItem(storageKey(kind));
      if (saved) sessionStorage.setItem(storageKey(kind), JSON.stringify({ values: JSON.parse(saved).values, step: current }));
    } catch {
      /* ignore */
    }
    if (!userNavigated.current) return;
    userNavigated.current = false;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.closest("[data-form-root]")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current, kind]);

  const go = (i: number) => {
    userNavigated.current = true;
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  async function next() {
    const step = steps[current];
    const ok = await methods.trigger(step.fields.filter((f) => f !== upload?.field) as Path<T>[], { shouldFocus: true });
    let fileOk = true;
    if (upload && step.fields.includes(upload.field)) {
      const file = methods.getValues(upload.field as Path<T>);
      if (upload.required && !file) {
        methods.setError(upload.field as Path<T>, { type: "required", message: "Please upload your pitch deck" });
        fileOk = false;
      } else if (methods.getFieldState(upload.field as Path<T>).error?.type === "validate") {
        fileOk = false;
      }
    }
    if (ok && fileOk) go(current + 1);
  }

  const onSubmit = methods.handleSubmit(async (values) => {
    const file = upload ? (methods.getValues(upload.field as Path<T>) as File | undefined) : undefined;
    const result = await submit({ ...values, _gotcha: methods.getValues("_gotcha" as Path<T>) ?? "" } as T, file);
    if (result) {
      try {
        sessionStorage.removeItem(storageKey(kind));
      } catch {
        /* ignore */
      }
    } else {
      // Jump back to the first step that has a server-side error.
      const errors = methods.formState.errors;
      const idx = steps.findIndex((s) => s.fields.some((f) => f in errors));
      if (idx >= 0 && idx !== current) go(idx);
    }
  });

  if (state.status === "success") return <>{renderSuccess(state.reference)}</>;

  const step = steps[current];
  const reviewData = isLast && review ? review(methods.getValues() as Record<string, unknown>) : null;

  return (
    <FormProvider {...methods}>
      <form
        data-form-root
        noValidate
        onSubmit={(e) => {
          if (!isLast) {
            e.preventDefault();
            void next();
            return;
          }
          void onSubmit(e);
        }}
        className="border-line shadow-card relative scroll-mt-28 rounded-[var(--radius-card-lg)] border bg-white p-5 sm:p-8 lg:p-10"
      >
        <Honeypot />
        <FormProgress steps={steps} current={current} onJump={go} />

        {restored && current > 0 && (
          <p className="bg-tint-blue text-navy mt-6 rounded-xl px-4 py-2.5 text-sm">
            We restored the details you entered earlier in this session.
            {upload ? " Please re-attach your pitch deck if you had added one." : ""}
          </p>
        )}

        <div className="relative mt-8 overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <m.fieldset
              key={step.id}
              custom={direction}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 32 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -32 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: EASE }}
              className="min-w-0"
            >
              <legend className="sr-only">{step.title}</legend>
              <h2 ref={headingRef} tabIndex={-1} className="text-2xl outline-none sm:text-[1.7rem]">
                {step.title}
              </h2>
              {step.description && <p className="text-body mt-2">{step.description}</p>}

              {reviewData && reviewData.length > 0 && (
                <div className="mt-6 space-y-3">
                  {reviewData.map((group) => (
                    <div key={group.stepIndex} className="bg-canvas rounded-xl p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-display text-navy text-sm font-semibold">{steps[group.stepIndex].title}</p>
                        <button
                          type="button"
                          onClick={() => go(group.stepIndex)}
                          className="text-purple-deep inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm font-medium hover:bg-white"
                        >
                          <Pencil aria-hidden="true" className="size-3.5" /> Edit
                          <span className="sr-only"> {steps[group.stepIndex].title}</span>
                        </button>
                      </div>
                      <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                        {group.items.map(([k, v]) => (
                          <div key={k} className="flex min-w-0 gap-2">
                            <dt className="text-muted shrink-0">{k}:</dt>
                            <dd className="text-navy truncate">{v || "—"}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 grid gap-5">{step.content}</div>
            </m.fieldset>
          </AnimatePresence>
        </div>

        {state.status === "error" && (
          <div className="mt-6">
            <FormError message={state.message} />
          </div>
        )}

        <div className="border-line mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          {current > 0 ? (
            <Button variant="outline" onClick={() => go(current - 1)} icon={<ArrowLeft aria-hidden="true" className="size-4" />}>
              Previous
            </Button>
          ) : (
            <span className="hidden sm:block" />
          )}
          {isLast ? (
            <Button
              type="submit"
              size="lg"
              disabled={state.status === "submitting"}
              icon={state.status === "submitting" ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : undefined}
              arrow={state.status !== "submitting"}
            >
              {state.status === "submitting" ? "Submitting…" : submitLabel}
            </Button>
          ) : (
            <Button type="submit" variant="navy" size="lg" arrow>
              Next<span className="hidden sm:inline">: {steps[current + 1].title}</span>
            </Button>
          )}
        </div>
        <p className="sr-only" aria-live="polite">
          {`Step ${current + 1} of ${steps.length}: ${step.title}`}
        </p>
      </form>
    </FormProvider>
  );
}
