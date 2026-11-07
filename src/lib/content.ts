import "server-only";

import { programmes, programmeList, events } from "@/content/programmes";
import { startups, mentors, testimonials, partners, gallery, innovationWall } from "@/content/community";
import { resources } from "@/content/resources";
import type { ProgrammeEvent, ResourceKind } from "@/content/types";

/**
 * Content access layer.
 *
 * Pages read content only through these functions. Today they read the typed
 * files in /src/content; to move to a CMS (e.g. Sanity), re-implement these
 * functions with CMS queries — no page or component needs to change.
 */

/** Sample (layout-preview) entries are off everywhere unless SHOW_SAMPLE_CONTENT=true is set explicitly. */
export const showSampleContent = process.env.SHOW_SAMPLE_CONTENT === "true";

function visible<T extends { isSample?: boolean }>(items: T[]): T[] {
  return showSampleContent ? items : items.filter((i) => !i.isSample);
}

const todayISO = () => new Date().toISOString().slice(0, 10);

/* Programmes & events */
export const getProgrammes = () => programmes;
export const getProgramme = (slug: string) => programmes.find((p) => p.slug === slug);
/** Any of the eight programmes on the Programs page (with or without a subpage). */
export const getProgrammeListing = (slug: string) => programmeList.find((p) => p.slug === slug);

export const getEvents = () => visible(events).toSorted((a, b) => a.startDate.localeCompare(b.startDate));
export const getEvent = (slug: string) => visible(events).find((e) => e.slug === slug);

export const isUpcoming = (e: ProgrammeEvent) => (e.endDate ?? e.startDate).slice(0, 10) >= todayISO();
export const getUpcomingEvents = (limit = 3) => getEvents().filter(isUpcoming).slice(0, limit);
export const getEventsForProgramme = (slug: string) => getEvents().filter((e) => e.type === slug);

/* Startups */
export const getStartups = () => visible(startups);
export const getStartup = (slug: string) => getStartups().find((s) => s.slug === slug);
export const getFeaturedStartups = (limit = 4) =>
  getStartups()
    .filter((s) => s.featured)
    .slice(0, limit);

/* Mentors */
export const getMentors = () => visible(mentors);

/* Resources */
export const getResources = (kind?: ResourceKind) =>
  visible(resources)
    .filter((r) => !kind || r.kind === kind)
    .toSorted((a, b) => b.date.localeCompare(a.date));
export const getResource = (slug: string) => visible(resources).find((r) => r.slug === slug);

/* Social proof — hidden until real entries exist */
export const getTestimonials = () => visible(testimonials);
export const getPartners = () => visible(partners);
/** Real photos only (Part 1 #17): representative stock photos are not published. */
export const getGallery = () => visible(gallery).filter((g) => !g.isStock);
/** Only entries the team has confirmed (Part 1 #8); otherwise the wall shows "Ideas wanted". */
export const getInnovationWall = () => innovationWall.filter((p) => p.confirmed);
