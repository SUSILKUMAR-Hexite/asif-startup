import type { MetadataRoute } from "next";
import { getEvents, getProgrammes, getResources, getStartups } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/about", 0.8, "monthly"],
    ["/what-we-do", 0.8, "monthly"],
    ["/programs", 0.9, "weekly"],
    ["/startups", 0.7, "weekly"],
    ["/mentors", 0.7, "weekly"],
    ["/resources", 0.7, "weekly"],
    ["/contact", 0.6, "yearly"],
    ["/submit-your-idea", 0.9, "monthly"],
    ["/apply-for-incubation", 0.9, "monthly"],
    ["/become-a-mentor", 0.7, "monthly"],
    ["/partner-with-asif", 0.7, "monthly"],
    ["/privacy-policy", 0.2, "yearly"],
    ["/terms-of-use", 0.2, "yearly"],
  ];
  return [
    ...staticRoutes.map(([path, priority, changeFrequency]) => ({ url: absoluteUrl(path), lastModified: now, priority, changeFrequency })),
    ...getProgrammes().map((p) => ({ url: absoluteUrl(`/programs/${p.slug}`), lastModified: now, priority: 0.7 })),
    ...getEvents()
      .filter((e) => !e.isSample)
      .map((e) => ({ url: absoluteUrl(`/programs/${e.slug}`), lastModified: now, priority: 0.7 })),
    ...getStartups()
      .filter((s) => !s.isSample)
      .map((s) => ({ url: absoluteUrl(`/startups/${s.slug}`), lastModified: now, priority: 0.6 })),
    ...getResources()
      .filter((r) => r.body && !r.isSample)
      .map((r) => ({ url: absoluteUrl(`/resources/${r.slug}`), lastModified: new Date(r.date), priority: 0.5 })),
  ];
}
