"use client";

import { clsx } from "clsx";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import type { FormResponse } from "@/lib/forms/schemas";

/**
 * Compact newsletter form (footer, Resources page).
 * Deliberately dependency-free — it ships on every page — and validated again on the server.
 */
export function NewsletterForm({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const id = useId();
  const startedAt = useRef(0);
  const [state, setState] = useState<{
    status: "idle" | "submitting" | "error" | "success";
    message?: string;
    field?: "email" | "consent";
  }>({
    status: "idle",
  });
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const dark = tone === "dark";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setState({ status: "error", field: "email", message: "Enter a valid email address" });
    if (!data.get("consent")) return setState({ status: "error", field: "consent", message: "Please confirm your consent to continue" });

    setState({ status: "submitting" });
    const body = new FormData();
    body.set(
      "payload",
      JSON.stringify({ email, consent: true, _gotcha: String(data.get("_gotcha") ?? ""), _startedAt: startedAt.current }),
    );
    try {
      const res = await fetch("/api/forms/newsletter", { method: "POST", body });
      const json = (await res.json().catch(() => null)) as FormResponse | null;
      if (json?.ok) return setState({ status: "success", message: json.message });
      setState({ status: "error", message: json?.fieldErrors?.email ?? json?.message ?? "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "Network error — check your connection and try again." });
    }
  }

  if (state.status === "success") {
    return (
      <p role="status" className={clsx("flex items-center gap-2 font-semibold", dark ? "text-white" : "text-navy", className)}>
        <CheckCircle2 aria-hidden="true" className="size-5 text-[#2fd39a]" />
        {state.message}
      </p>
    );
  }

  const error = state.status === "error" ? state.message : undefined;
  const submitting = state.status === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} className={clsx("relative", className)}>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div
        className={clsx(
          "flex w-full items-center gap-1 rounded-full border p-1.5 transition focus-within:ring-4 max-[359px]:flex-col max-[359px]:items-stretch max-[359px]:gap-1.5 max-[359px]:rounded-2xl",
          dark ? "border-white/15 bg-white/5 focus-within:ring-white/15" : "border-navy/15 focus-within:ring-purple/15 bg-white",
        )}
      >
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Your email address"
          aria-invalid={state.field === "email" || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={clsx(
            "h-10 w-0 min-w-0 flex-1 bg-transparent px-4 text-[0.95rem] outline-none max-[359px]:w-full max-[359px]:flex-none",
            dark ? "text-white placeholder:text-white/50" : "text-navy placeholder:text-muted",
          )}
        />
        <button
          type="submit"
          disabled={submitting}
          className="bg-brand-button inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-white transition hover:shadow-[var(--shadow-glow)] active:scale-[0.97] disabled:opacity-70"
        >
          {submitting ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <Send aria-hidden="true" className="size-4" />}
          Subscribe
        </button>
      </div>
      <label
        className={clsx("mt-3 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed", dark ? "text-white/70" : "text-muted")}
      >
        <input
          type="checkbox"
          name="consent"
          aria-invalid={state.field === "consent" || undefined}
          className={clsx("mt-0.5 size-4 shrink-0 rounded", dark ? "accent-orange" : "accent-purple")}
        />
        <span>
          I agree to receive ASIF emails and accept the{" "}
          <Link href="/privacy-policy" className={clsx("underline underline-offset-2", dark ? "text-white" : "text-navy")}>
            Privacy Policy
          </Link>
          . Unsubscribe anytime.
        </span>
      </label>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className={clsx("mt-2 flex items-center gap-1.5 text-sm font-medium", dark ? "text-[#ffb3cd]" : "text-magenta-deep")}
        >
          <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </form>
  );
}
