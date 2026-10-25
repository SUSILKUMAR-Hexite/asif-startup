import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { clsx } from "clsx";
import { Download, FileText } from "lucide-react";
import { formKinds, type FormKind } from "@/lib/forms/schemas";
import { countByKind, listRows, newsletterStatuses, statuses, trackers } from "@/lib/server/admin-data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Application Tracker", robots: { index: false, follow: false } };

/**
 * Minimal application tracker (protected by HTTP Basic auth in src/proxy.ts).
 * Lists submissions per form, lets staff update status and export CSV.
 */
export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  await connection();
  const sp = await searchParams;
  const kind = (formKinds.includes(sp.form as FormKind) ? sp.form : "idea") as FormKind;
  const statusFilter = typeof sp.status === "string" ? sp.status : undefined;
  const [rows, counts] = await Promise.all([listRows(kind, { status: statusFilter, take: 200 }), countByKind()]);
  const tracker = trackers[kind];
  const statusList: readonly string[] = kind === "newsletter" ? newsletterStatuses : statuses;
  const preview = tracker.columns.slice(0, 5);

  return (
    <div className="container-site pt-28 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase">ASIF admin</p>
          <h1 className="mt-2 text-3xl">Application Tracker</h1>
        </div>
        <a
          href={`/api/admin/export?form=${kind}`}
          className="bg-navy hover:bg-navy-800 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Download aria-hidden="true" className="size-4" /> Export CSV
        </a>
      </div>

      <nav aria-label="Forms" className="mt-8 flex flex-wrap gap-2">
        {formKinds.map((k) => (
          <Link
            key={k}
            href={`/admin?form=${k}`}
            aria-current={k === kind ? "page" : undefined}
            className={clsx(
              "rounded-full border px-4 py-2 text-sm font-medium",
              k === kind ? "border-navy bg-navy text-white" : "border-line text-navy hover:border-navy/30 bg-white",
            )}
          >
            {trackers[k].title}
            <span className={clsx("ml-2 rounded-full px-1.5 text-xs", k === kind ? "bg-white/20" : "bg-tint-lavender text-purple-deep")}>
              {counts[k]} {k === "newsletter" ? "" : "new"}
            </span>
          </Link>
        ))}
      </nav>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <span className="text-muted">Status:</span>
        {[undefined, ...statusList].map((s) => (
          <Link
            key={s ?? "all"}
            href={`/admin?form=${kind}${s ? `&status=${s}` : ""}`}
            className={clsx("rounded-full px-3 py-0.5", s === statusFilter ? "bg-navy text-white" : "bg-canvas text-navy hover:bg-line")}
          >
            {s ?? "all"}
          </Link>
        ))}
      </div>

      <div className="border-line mt-6 overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-canvas text-muted text-xs tracking-wider uppercase">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Submitted</th>
              {preview.map((c) => (
                <th key={c.key} className="px-4 py-3">
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3">Deck</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={preview.length + 4} className="text-muted px-4 py-10 text-center">
                  No submissions yet.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className="border-line border-t align-top">
                <td className="px-4 py-3">
                  <details>
                    <summary className="text-navy cursor-pointer font-mono text-xs font-semibold">{r.reference}</summary>
                    <dl className="mt-3 w-[min(70vw,640px)] space-y-2">
                      {tracker.columns.map((c) => (
                        <div key={c.key}>
                          <dt className="text-muted text-xs">{c.label}</dt>
                          <dd className="text-navy whitespace-pre-wrap">{String(r[c.key] ?? "—")}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                </td>
                <td className="text-muted px-4 py-3 whitespace-nowrap">{formatDate(r.createdAt.toISOString())}</td>
                {preview.map((c) => (
                  <td key={c.key} className="max-w-[220px] truncate px-4 py-3" title={String(r[c.key] ?? "")}>
                    {String(r[c.key] ?? "—")}
                  </td>
                ))}
                <td className="px-4 py-3">
                  {r.pitchDeckKey ? (
                    <a
                      href={`/api/admin/file?key=${encodeURIComponent(r.pitchDeckKey)}`}
                      className="text-purple-deep inline-flex items-center gap-1 underline"
                    >
                      <FileText aria-hidden="true" className="size-4" /> Download
                    </a>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <form action="/api/admin/status" method="post" className="flex items-center gap-2">
                    <input type="hidden" name="kind" value={kind} />
                    <input type="hidden" name="id" value={r.id} />
                    <label className="sr-only" htmlFor={`status-${r.id}`}>
                      Status for {r.reference}
                    </label>
                    <select id={`status-${r.id}`} name="status" defaultValue={r.status} className="border-line rounded-lg border px-2 py-1">
                      {statusList.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <button className="bg-canvas text-navy hover:bg-line rounded-lg px-2.5 py-1 font-medium">Save</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted mt-3 text-xs">Showing the latest {rows.length} entries. Export CSV for the full list.</p>
    </div>
  );
}
