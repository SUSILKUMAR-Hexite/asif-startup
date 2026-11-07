import type { Metadata } from "next";
import { createElement } from "react";
import { activeSocialLinks, siteConfig } from "@/config/site";
import type { ProgrammeEvent } from "@/content/types";

export const absoluteUrl = (path = "/") => `${siteConfig.url}${path === "/" ? "" : path}`;

type MetaInput = {
  title: string;
  /** Use `title` as the full page title, without the " | ASIF" suffix (the Part 6 titles already include it). */
  absoluteTitle?: boolean;
  description: string;
  path: string;
  /** Exclude from search (e.g. form confirmation, admin) */
  noIndex?: boolean;
  ogType?: "website" | "article";
};

/** Builds unique title / description / canonical / Open Graph / robots for a page. */
export function buildMetadata({ title, absoluteTitle, description, path, noIndex, ogType = "website" }: MetaInput): Metadata {
  const url = absoluteUrl(path);
  const shareTitle = absoluteTitle ? title : `${title} | ${siteConfig.shortName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      url,
      title: shareTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
    },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

/** Renders a JSON-LD script tag. `<` is escaped so content can never close the tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  });
}

function postalAddress() {
  const c = siteConfig.contact;
  return {
    "@type": "PostalAddress",
    ...(c.streetAddress && { streetAddress: c.streetAddress }),
    addressLocality: c.locality,
    addressRegion: c.region,
    ...(c.postalCode && { postalCode: c.postalCode }),
    addressCountry: c.countryCode,
  };
}

/** Organization schema — contains only confirmed facts; optional fields appear once configured. */
export function organizationSchema() {
  const c = siteConfig.contact;
  const sameAs = activeSocialLinks().map((s) => s.href);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: absoluteUrl("/brand/asif-logo.png"),
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    address: postalAddress(),
    areaServed: "Tamil Nadu, India",
    parentOrganization: { "@type": "Organization", name: siteConfig.parentOrganisation },
    ...(c.email && { email: c.email }),
    ...(c.phone && { telephone: c.phone }),
    ...(sameAs.length && { sameAs }),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
}

/** Event schema for real, dated events only (never for sample content). */
export function eventSchema(e: ProgrammeEvent) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.summary,
    startDate: e.startDate,
    ...(e.endDate && { endDate: e.endDate }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: e.venue, address: postalAddress() },
    organizer: { "@id": `${siteConfig.url}/#organization`, "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    url: absoluteUrl(`/programs/${e.slug}`),
    ...(e.image.src && { image: absoluteUrl(e.image.src) }),
    ...(e.speakers.length && { performer: e.speakers.map((s) => ({ "@type": "Person", name: s.name })) }),
  };
}

export function articleSchema(a: { title: string; excerpt: string; date: string; slug: string; author?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    author: { "@type": "Organization", name: a.author ?? siteConfig.name },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: absoluteUrl(`/resources/${a.slug}`),
  };
}
