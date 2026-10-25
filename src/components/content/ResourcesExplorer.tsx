"use client";

import { clsx } from "clsx";
import { Search, SearchX } from "lucide-react";
import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { GalleryItem, Resource, ResourceKind } from "@/content/types";
import { EmptyState, IconTile } from "@/components/ui/primitives";
import { ResourceCard } from "./cards";
import { FilterChips, ResultCount } from "./FilterChips";
import { Gallery } from "./Gallery";

type Tab = ResourceKind | "gallery";
const tabs: { id: Tab; label: string; empty: string }[] = [
  { id: "news", label: "News", empty: "ASIF announcements and news will be published here." },
  { id: "blog", label: "Blog", empty: "Articles and guides for founders will appear here." },
  { id: "toolkit", label: "Toolkits", empty: "Downloadable templates and worksheets will be added here." },
  { id: "gallery", label: "Gallery", empty: "" },
];

export function ResourcesExplorer({ resources, gallery }: { resources: Resource[]; gallery: GalleryItem[] }) {
  const baseId = useId();
  const [tab, setTab] = useState<Tab>("blog");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const inTab = useMemo(() => (tab === "gallery" ? [] : resources.filter((r) => r.kind === tab)), [resources, tab]);
  const categories = useMemo(() => [...new Set(inTab.map((r) => r.category))].sort(), [inTab]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inTab.filter(
      (r) => (category === "all" || r.category === category) && (!q || `${r.title} ${r.excerpt} ${r.category}`.toLowerCase().includes(q)),
    );
  }, [inTab, query, category]);

  const select = (t: Tab) => {
    setTab(t);
    setCategory("all");
  };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + dir + tabs.length) % tabs.length;
    select(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  const active = tabs.find((t) => t.id === tab)!;

  return (
    <section aria-label="Resources" className="section-y container-site">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Resource types"
          className="border-line bg-canvas inline-flex w-full gap-1 overflow-x-auto rounded-full border p-1.5 sm:w-auto"
        >
          {tabs.map((t, i) => {
            const selected = t.id === tab;
            const count = t.id === "gallery" ? gallery.length : resources.filter((r) => r.kind === t.id).length;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`${baseId}-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(t.id)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={clsx(
                  "font-display relative flex-1 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-200 sm:flex-none",
                  selected ? "text-navy shadow-card bg-white" : "text-navy/65 hover:text-navy",
                )}
              >
                {t.label}
                <span className={clsx("ml-1.5 text-xs", selected ? "text-purple-deep" : "text-muted")}>{count}</span>
              </button>
            );
          })}
        </div>

        {tab !== "gallery" && (
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor={`${baseId}-search`} className="sr-only">
              Search resources
            </label>
            <Search aria-hidden="true" className="text-muted pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
            <input
              id={`${baseId}-search`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${active.label.toLowerCase()}…`}
              className="border-navy/15 text-navy placeholder:text-muted focus:border-purple focus:ring-purple/15 h-12 w-full rounded-full border bg-white pr-4 pl-11 focus:ring-4 focus:outline-none"
            />
          </div>
        )}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab}`} className="mt-10">
        <h2 className="sr-only">{active.label}</h2>
        {tab === "gallery" ? (
          <Gallery items={gallery} />
        ) : (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              {categories.length > 1 ? (
                <FilterChips
                  label="Category"
                  options={[{ value: "all", label: "All" }, ...categories.map((c) => ({ value: c, label: c }))]}
                  value={category}
                  onChange={setCategory}
                />
              ) : (
                <span />
              )}
              <ResultCount
                count={visible.length}
                noun={active.id === "news" ? "news item" : active.id === "blog" ? "article" : "toolkit"}
              />
            </div>
            {visible.length > 0 ? (
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((r) => (
                  <li key={r.slug}>
                    <ResourceCard resource={r} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                className="mt-8"
                icon={
                  <IconTile tint="lavender" className="size-14">
                    <SearchX aria-hidden="true" className="icon-gradient size-6" />
                  </IconTile>
                }
                title={inTab.length === 0 ? `No ${active.label.toLowerCase()} yet` : "Nothing matches your search"}
              >
                {inTab.length === 0 ? active.empty : "Try a different keyword or category."}
              </EmptyState>
            )}
          </>
        )}
      </div>
    </section>
  );
}
