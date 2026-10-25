"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { FormKind, FormResponse } from "@/lib/forms/schemas";

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; reference: string; message: string }
  | { status: "error"; message: string };

/** Posts a form to /api/forms/{kind} as multipart (JSON payload + optional file). */
export function useFormSubmit<T extends FieldValues>(kind: FormKind, setError: UseFormSetError<T>) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  // Time the form was first rendered — used by the server-side bot check.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(values: T, file?: File | null) {
    setState({ status: "submitting" });
    const { pitchDeck: _omit, ...rest } = values as Record<string, unknown>;
    void _omit;
    const body = new FormData();
    body.set("payload", JSON.stringify({ ...rest, _startedAt: startedAt.current }));
    if (file) body.set("pitchDeck", file);

    try {
      const res = await fetch(`/api/forms/${kind}`, { method: "POST", body });
      const data = (await res.json().catch(() => null)) as FormResponse | null;
      if (data?.ok) {
        setState({ status: "success", reference: data.reference, message: data.message });
        return data;
      }
      if (data?.fieldErrors) {
        for (const [field, message] of Object.entries(data.fieldErrors)) {
          setError(field as Path<T>, { type: "server", message });
        }
      }
      setState({ status: "error", message: data?.message ?? "We couldn't send your submission. Please try again." });
    } catch {
      setState({ status: "error", message: "Network error — check your connection and try again." });
    }
    return null;
  }

  return { state, submit, reset: () => setState({ status: "idle" }) };
}
