import type { ReactNode } from "react";
import { Scale } from "lucide-react";
import { PageBanner } from "./PageBanner";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  label,
  title,
  path,
  updated,
  intro,
  sections,
}: {
  label: string;
  title: string;
  path: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageBanner label={label} title={title} crumbs={[{ label: title, href: path }]} intro={<p>Last updated: {updated}</p>} />
      <div className="container-site grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <aside className="lg:col-span-4">
          <nav aria-label="On this page" className="lg:sticky lg:top-28">
            <p className="text-muted text-xs font-semibold tracking-[0.16em] uppercase">On this page</p>
            <ol className="border-line mt-4 space-y-2 border-l">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-body hover:border-purple hover:text-navy -ml-px block border-l-2 border-transparent py-1 pl-4 text-sm transition"
                  >
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div className="lg:col-span-8">
          <div role="note" className="border-orange-deep/30 bg-tint-peach text-navy flex gap-3 rounded-2xl border p-5 text-sm">
            <Scale aria-hidden="true" className="text-orange-deep mt-0.5 size-5 shrink-0" />
            <p>
              <strong>Draft for legal review.</strong> This document was prepared as a working draft and must be reviewed and approved by
              qualified legal counsel on behalf of ASIF before it is relied upon. Items in [square brackets] are to be confirmed.
            </p>
          </div>
          <div className="mt-8 text-lg leading-relaxed">{intro}</div>
          <div className="mt-10 space-y-12">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
                <h2 id={`${s.id}-h`} className="text-2xl sm:text-[1.7rem]">
                  {i + 1}. {s.title}
                </h2>
                <div className="[&_strong]:text-navy mt-4 space-y-4 leading-relaxed [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
