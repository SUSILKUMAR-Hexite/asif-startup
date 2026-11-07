import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTASection } from "@/components/layout/CTASection";
import { ResourceCard } from "@/components/content/cards";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { SampleBadge } from "@/components/ui/primitives";
import { getResource, getResources } from "@/lib/content";
import { JsonLd, articleSchema, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return getResources()
    .filter((r) => r.body)
    .map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r?.body) return {};
  return buildMetadata({ title: r.title, description: r.excerpt, path: `/resources/${slug}`, ogType: "article", noIndex: r.isSample });
}

/** Inline **bold** support. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="text-navy font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Renders the markdown-lite body format described in content/types.ts. */
function Body({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  return (
    <div className="space-y-5 text-lg leading-[1.75]">
      {blocks.map((b, i) => {
        if (b.startsWith("## "))
          return (
            <h2 key={i} className="!mt-10 text-2xl sm:text-3xl">
              {b.slice(3)}
            </h2>
          );
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="space-y-2 pl-1">
              {lines.map((l) => (
                <li key={l} className="flex gap-3">
                  <span aria-hidden="true" className="bg-brand mt-3 size-1.5 shrink-0 rounded-full" />
                  <span>{inline(l.slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{inline(b)}</p>;
      })}
    </div>
  );
}

export default async function ResourcePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r?.body) notFound();
  const kindLabel = r.kind === "news" ? "News" : (r.section ?? "Guide");
  const more = getResources()
    .filter((x) => x.slug !== r.slug && x.kind !== "news")
    .slice(0, 3);

  return (
    <>
      <article>
        <header className="bg-canvas relative overflow-hidden pt-28 pb-14 md:pt-36">
          <div
            aria-hidden="true"
            className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
          />
          <div className="container-site relative max-w-4xl">
            <Breadcrumbs
              items={[
                { label: "Resources", href: "/resources" },
                { label: r.title, href: `/resources/${r.slug}` },
              ]}
            />
            <div className="animate-rise mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <SectionLabel>
                  {kindLabel} · {r.category}
                </SectionLabel>
                {r.isSample && <SampleBadge />}
              </div>
              <h1 className="mt-4 text-4xl leading-[1.1] sm:text-5xl">{r.title}</h1>
              <p className="text-body mt-5 text-xl">{r.excerpt}</p>
              <p className="text-muted mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                {r.author && <span>By {r.author}</span>}
                <time dateTime={r.date}>{formatDate(r.date)}</time>
                {r.readingMinutes && (
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden="true" className="size-3.5" />
                    {r.readingMinutes} min read
                  </span>
                )}
              </p>
            </div>
          </div>
        </header>
        <div className="container-site max-w-3xl py-14 md:py-20">
          <Body source={r.body} />
        </div>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-heading" className="container-site pb-6">
          <h2 id="more-heading" className="text-2xl">
            Keep reading
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <ResourceCard resource={m} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <CTASection
        title="Put It into Practice"
        text="Turn what you've learned into a submission — tell ASIF about the problem you want to solve."
        primary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
        secondary={{ label: "More Resources", href: "/resources" }}
      />
      {!r.isSample && <JsonLd data={articleSchema(r)} />}
    </>
  );
}
