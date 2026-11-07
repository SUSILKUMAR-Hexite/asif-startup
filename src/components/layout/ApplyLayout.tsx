import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { applyNav } from "@/config/site";
import { Breadcrumbs } from "./Breadcrumbs";
import { SectionLabel } from "@/components/ui/SectionHeading";

type Props = {
  label: string;
  title: ReactNode;
  intro: string;
  path: string;
  crumb: string;
  steps: string[];
  time: string;
  children: ReactNode;
  aside?: ReactNode;
};

/** Shared layout for the application forms: context on the left, form on the right. */
export function ApplyLayout({ label, title, intro, path, crumb, steps, time, children, aside }: Props) {
  return (
    <section className="bg-canvas relative overflow-hidden pt-28 pb-20 md:pt-36">
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-x-0 top-0 h-96 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
      />
      <div className="container-site relative">
        <Breadcrumbs items={[{ label: crumb, href: path }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="animate-rise lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel>{label}</SectionLabel>
              <h1 className="mt-4 text-4xl leading-[1.08] sm:text-5xl lg:text-[2.75rem]">{title}</h1>
              <p className="text-body mt-5 text-lg">{intro}</p>

              <div className="border-line mt-8 rounded-[var(--radius-card)] border bg-white p-6">
                <h2 className="text-lg">What happens next</h2>
                <ol className="mt-4 space-y-3">
                  {steps.map((s, i) => (
                    <li key={s} className="flex gap-3 text-[0.95rem]">
                      <span className="bg-tint-lavender font-display text-purple-deep flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
                <ul className="border-line text-muted mt-5 space-y-2 border-t pt-5 text-sm">
                  <li className="flex items-center gap-2">
                    <Clock aria-hidden="true" className="text-purple size-4" />
                    {time}
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck aria-hidden="true" className="text-purple size-4" />
                    Your data is handled under our{" "}
                    <Link href="/privacy-policy" className="underline underline-offset-2">
                      Privacy Policy
                    </Link>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 aria-hidden="true" className="text-purple size-4" />
                    Your progress is saved in this browser tab
                  </li>
                </ul>
              </div>
              {aside}
              <nav aria-label="Other applications" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {applyNav
                  .filter((a) => a.href !== path)
                  .map((a) => (
                    <Link
                      key={a.href}
                      href={a.href}
                      className="text-purple-deep inline-flex items-center gap-1 font-medium underline-offset-2 hover:underline"
                    >
                      {a.label}
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  ))}
              </nav>
            </div>
          </div>
          <div className="lg:col-span-8">{children}</div>
        </div>
      </div>
    </section>
  );
}
