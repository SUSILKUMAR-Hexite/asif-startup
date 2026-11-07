# ASIF — ANNAI Startup & Innovation Foundation website

The website for **ANNAI Startup & Innovation Foundation (ASIF)**, an initiative of the Annai Group of Institutions, Kumbakonam, Thanjavur District, Tamil Nadu.

> **Where Ideas Take Flight.** · Big Ideas. Bold Minds. Real Impact.

The site follows the approved _ASIF Website Structure Plan_. It has a 10-section homepage plus the recommended additions, 9 main pages, 2 primary application forms (Submit Your Idea, Apply for Incubation) and 4 more forms (Become a Mentor, Event Registration, Contact, Newsletter). All forms work end to end, with server-side validation, database storage, file uploads, email notifications and an admin tracker.

Photo slots currently use **representative Unsplash stock photos** (see `public/images/CREDITS.md`) until ASIF supplies its own. Other content that has **not yet been supplied** (photos, contact details, people, events, startups and so on) is **never invented**. It appears as clearly labelled placeholders or empty states. See [`CONTENT-NEEDED.md`](CONTENT-NEEDED.md) for the full checklist.

---

## Stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, static generation + ISR), React 19, TypeScript |
| Styling | Tailwind CSS v4 (design tokens in `src/app/globals.css`) |
| Motion | Framer Motion (lazy-loaded features, `prefers-reduced-motion` respected) + CSS keyframes |
| Icons | lucide-react (line icons with a shared brand-gradient stroke) |
| Forms | react-hook-form + Zod; the same schemas validate in the browser and on the server |
| Data | Prisma ORM: SQLite for local development, PostgreSQL recommended for production |
| Uploads | Private local storage (dev) or any S3-compatible bucket (AWS S3, Cloudflare R2, …) |
| Email | Nodemailer over SMTP (Google Workspace, Microsoft 365, SES, Brevo, Postmark, …) |
| Fonts | Outfit (headings), Inter (body), Caveat (decorative notes only), self-hosted via `next/font` |

## Quick start

```bash
npm install                 # also runs `prisma generate`
cp .env.example .env        # then edit values (see below)
npx prisma migrate dev      # creates prisma/dev.db
npm run dev                 # http://localhost:3000
```

Useful scripts:

| Script | Purpose |
|---|---|
| `npm run dev` | Development server (shows **sample** startups/mentors/events, badged "Sample content") |
| `npm run build` / `npm start` | Production build / server (sample content hidden) |
| `npm run lint` · `npm run typecheck` · `npm run format` | Code quality |
| `npm run db:migrate` | Apply migrations in production (`prisma migrate deploy`) |
| `npm run db:studio` | Browse submissions in Prisma Studio |

> Don't run `next dev` and `next start` from the same folder at the same time. Both use `.next/`, and the dev server can overwrite production build output.

## Environment variables

All configuration lives in environment variables. Nothing secret is hard-coded. See [`.env.example`](.env.example).

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes (prod)** | Public URL for canonical links, sitemap, Open Graph, emails. On Vercel it falls back to the project's production domain; set it once a custom domain is live |
| `DATABASE_URL` | Yes | SQLite file locally; Postgres connection string in production |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | For email | If `SMTP_HOST` is empty, emails are printed to the server log instead |
| `ASIF_TEAM_EMAIL` | For email | Receives **Submit Your Idea** alerts |
| `INCUBATION_MANAGER_EMAIL` | For email | Receives **Apply for Incubation** alerts |
| `MENTOR_COORDINATOR_EMAIL` | For email | Receives **Become a Mentor** alerts |
| `PARTNERSHIPS_EMAIL` | For email | Receives **Partner With ASIF** enquiries |
| `EVENT_ORGANISER_EMAIL` | For email | Receives **Event Registration** alerts |
| `GENERAL_INBOX_EMAIL` | For email | Receives **Contact** enquiries (also the fallback for any unset recipient) |
| `MAILING_LIST_EMAIL` | Optional | Notified of new **Newsletter** subscribers |
| `STORAGE_DRIVER` | Yes | `local` (default) or `s3` |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | If `s3` | Private bucket for pitch decks |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Optional | Enables the `/admin` tracker; leave the password empty to disable it entirely |
| `IP_HASH_SALT` | Recommended | Salt for the one-way IP hash stored with submissions |
| `SHOW_SAMPLE_CONTENT` | Optional | `true` to show badged sample entries in a preview deployment |

Every recipient variable accepts a comma-separated list.

## Project structure

```
src/
  app/                    Routes (App Router)
    page.tsx              Home: all 10 approved sections + additions, in PDF order
    about/ what-we-do/ programs/ programs/[slug]/ startups/ startups/[slug]/
    mentors/ resources/ resources/[slug]/ contact/
    submit-your-idea/ apply-for-incubation/ become-a-mentor/
    privacy-policy/ terms-of-use/ admin/
    api/forms/[form]/     One secure endpoint for all six forms
    api/admin/*           Tracker: status update, CSV export, pitch-deck download
    sitemap.ts robots.ts opengraph-image.tsx not-found.tsx
  components/
    layout/               SiteHeader, MobileNavigation, SiteFooter, PageBanner, CTASection, Breadcrumbs, ApplyLayout, LegalPage
    home/                 HeroSection, InnovationPillars, ImpactNumbers, AboutSection, ServicesSection,
                          InnovationJourney, ProgramsSection, Highlights (Featured/Upcoming/Testimonials/Partners), JoinEcosystem, ContactSection
    content/              Cards (Service/Program/Event/Startup/Mentor/Resource), explorers with filters, Gallery, MapEmbed
    forms/                MultiStepForm (+ FormProgress), fields (incl. FileUpload), the six forms, submit hook
    ui/                   Button, Icon, PhotoSlot, SectionHeading, primitives, motion helpers
  config/site.ts          Name, taglines, contact details, social links, navigation
  content/*.ts            All editable content (typed): services, about, programmes/events, community, resources, media
  lib/content.ts          Content access layer (the only thing pages read from)
  lib/forms/              Zod schemas + option lists shared by client and server
  lib/server/             db, mailer, storage, spam protection, submissions, admin
  proxy.ts                HTTP Basic auth for /admin
prisma/schema.prisma      One table per form, each with reference + status
toolkits-src/             HTML sources of the downloadable toolkit PDFs
public/brand/             Logo (colour, white, mark) · public/downloads/ toolkit PDFs
```

## Editing content

All content is typed TypeScript in `src/content/`, and pages only read it through `src/lib/content.ts`.

- **Add a photo:** convert it to WebP (about 1600 px wide for full-width photos, 1200 px for cards), put it in `public/images/` and set `src: "/images/your-file.webp"` on the entry in `src/content/media.ts` (or on the programme, startup or mentor). Then run `npm run images` to generate the smaller copies (`public/images/_w/`) and blur previews (`src/content/image-blur.ts`) and commit them. Images are served as static files through a custom loader (`src/lib/image-loader.ts`), so they work on any host without an image-optimisation service.
- **Add an event:** append to `events` in `src/content/programmes.ts` with a real date, venue and `registration: "open"`. It appears on the homepage (next 3), on the Programs calendar and filters, gets its own `/programs/<slug>` page with a registration form, and is added to the sitemap and Event schema.
- **Add a startup or mentor:** append to `startups` / `mentors` in `src/content/community.ts` (no `isSample`). Set `featured: true` to show a startup on the homepage.
- **Testimonials, partners, impact numbers, gallery:** these sections stay hidden until you add real entries.
- **Contact details and social links:** edit `src/config/site.ts`.
- **Leadership and advisory board:** `leadership` / `advisoryBoard` in `src/content/about.ts`.
- **Remove sample entries:** delete the objects marked `isSample: true` once real content exists.

Content is re-rendered on each deploy. Date-sensitive pages (home, programs, event pages) also revalidate hourly, so events move from "upcoming" to "past" on their own.

### Moving to a CMS

The structure plan recommends a CMS (Sanity, Strapi or WordPress) for events, startups, mentors and news. The interfaces in `src/content/types.ts` are the content models. To switch, re-implement the functions in `src/lib/content.ts` with CMS queries (for example, Sanity GROQ with `next: { revalidate }`). No page or component needs to change.

## Forms

| Form | Route | Stored in | Alert goes to | Upload |
|---|---|---|---|---|
| Submit Your Idea (4 steps) | `/submit-your-idea` | `IdeaSubmission` | `ASIF_TEAM_EMAIL` | — |
| Apply for Incubation (5 steps) | `/apply-for-incubation` | `IncubationApplication` | `INCUBATION_MANAGER_EMAIL` | — (asks for a pitch or website link) |
| Become a Mentor | `/become-a-mentor` | `MentorApplication` | `MENTOR_COORDINATOR_EMAIL` | — |
| Partner With ASIF | `/partner-with-asif` | `PartnerEnquiry` | `PARTNERSHIPS_EMAIL` | — |
| Event / programme registration | `/programs/<slug>#register` | `EventRegistration` | `EVENT_ORGANISER_EMAIL` | — |
| Contact enquiry | `/contact` | `ContactEnquiry` | `GENERAL_INBOX_EMAIL` | — |
| Newsletter | Footer, `/resources` | `NewsletterSubscriber` | `MAILING_LIST_EMAIL` | — |

Every submission:

- is **validated on the server** with the same Zod schema the browser uses;
- receives a **reference number** (e.g. `IDEA-2026-7K3QZP`) and status `new`;
- sends a **confirmation email** to the applicant and an **alert** to the right owner;
- records the **consent timestamp** (DPDP Act) and a salted one-way IP hash, never the raw IP.

Multi-step forms validate each step, show a progress bar, keep answers when moving between steps, and save progress to `sessionStorage`, so a reload doesn't lose work. Uploaded files are held in memory only and must be re-attached after a reload.

**Uploads:** PDF, PPT or PPTX up to 10 MB. Files are checked by extension, size and their actual leading bytes on the server, given random names, and stored outside `public/`. They can be downloaded only through the authenticated admin tracker.

**Spam protection:** a hidden honeypot field, a minimum fill time (bots receive a fake success response), and per-IP rate limiting. The rate limiter is in-memory, which is fine on a single server. For serverless or multi-instance hosting, swap it for a shared store such as Upstash Redis in `src/lib/server/spam.ts`, and consider adding Cloudflare Turnstile.

### Application tracker (`/admin`)

Set `ADMIN_PASSWORD` to enable it. It's protected by HTTP Basic auth, which is checked in `src/proxy.ts` and again in every admin API route. The tracker lists submissions per form with status filters, lets staff update status (`new → reviewing → shortlisted → accepted / declined / archived`), downloads pitch decks and exports CSV for Excel or Google Sheets. It's served `noindex`, and status updates reject cross-site requests. If ASIF later adopts a CRM, the CSV export or the Prisma tables are the integration point.

## Deploying

**Recommended:** Vercel or any Node host with a managed PostgreSQL database, an S3-compatible bucket and an SMTP provider.

1. **Database:** in `prisma/schema.prisma` change `provider = "sqlite"` to `"postgresql"`, set `DATABASE_URL`, delete `prisma/migrations/` (they are SQLite migrations), run `npx prisma migrate dev --name init` once against an empty dev Postgres, commit the new migrations, then run `npm run db:migrate` on deploy.
2. **Storage:** `STORAGE_DRIVER=s3` plus the `S3_*` variables. Keep the bucket **private**. Local storage doesn't persist on serverless hosts.
3. **Email:** set the `SMTP_*` variables and all the recipient addresses. Use a verified sending domain (SPF/DKIM) for `MAIL_FROM`.
4. Set `NEXT_PUBLIC_SITE_URL` to the final domain (e.g. `https://asif.annaicolleges.com`).
5. Set `ADMIN_PASSWORD` (long and random) and `IP_HASH_SALT`.
6. After launch, submit `/sitemap.xml` in Google Search Console. Google Analytics 4 is **not** installed yet. If you add it, update the cookie section of the Privacy Policy and add a consent banner where required.

## SEO, accessibility and performance

- **SEO:** a unique title, description, canonical URL and Open Graph/Twitter tags on every page, plus a generated branded Open Graph image, `sitemap.xml`, `robots.txt` and breadcrumbs (with BreadcrumbList schema) on inner pages. Organization and WebSite schema contain only confirmed facts. Event schema is added only for real, dated events, and Article schema for guides. The target keywords (startup incubator Kumbakonam, innovation foundation Thanjavur, student startups Tamil Nadu) appear naturally in titles and copy.
- **Accessibility (WCAG 2.1 AA):** semantic landmarks and a skip link, logical heading order, visible focus states, AA-contrast gradient variants for small text and buttons, labelled form controls with linked error messages, live regions for status, a keyboard-operable mobile menu (focus trap, Esc), tabs (arrow keys), filters and lightbox, and `prefers-reduced-motion` support.
- **Performance:** static generation with hourly ISR, Server Components by default, Framer Motion features loaded asynchronously, the homepage contact form loaded only when it nears the viewport, a dependency-free newsletter form, self-hosted fonts (decorative font not preloaded), pre-optimised WebP images served as static files, and a click-to-load Google Map. The hero uses a single one-time photo zoom and text entrance; nothing animates continuously.

### Measured results

Measured on 24 Oct 2026 with Lighthouse 12 against a local production build (`next start`). Real-world numbers depend on hosting and CDN.

| Page | Mobile (Perf / A11y / BP / SEO) | Desktop |
|---|---|---|
| Home | 84 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| About | 94 / 100 / 100 / 100 | — |
| What We Do | 96 / 100 / 100 / 100 | — |
| Programs | 91 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Programme detail | 91 / 100 / 100 / 100 | — |
| Startups · Mentors · Resources | 95 · 92 · 93 / 100 / 100 / 100 | — |
| Contact | 90 / 100 / 100 / 100 | — |
| Submit Your Idea · Apply for Incubation | 95 · 95 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

CLS is 0 on every page. Lighthouse's simulated mobile LCP is about 2.6–4.1 s. Measured directly in Chrome with 4× CPU throttling, the homepage LCP is about 0.3 s (the same moment as first paint). The simulated figure is dominated by its slow-4G model of the JavaScript download.

## Testing performed

- `tsc`, ESLint and a production build pass.
- Every route returns 200, unknown slugs return 404, and `/admin` returns 401 without credentials.
- 24 API tests: valid and invalid submissions for all six forms, honeypot and too-fast submissions silently discarded, a disguised (non-PDF) upload rejected, a missing required deck rejected, duplicate event and newsletter sign-ups handled, rate limiting, admin auth, CSV export, CSRF protection, path traversal on downloads, and uploads not publicly reachable.
- 22 browser tests: the full five-step idea submission including step validation, focus on the first error, session restore after reload, client-side file checks, the review step and consent; the mobile menu (open, focus trap, Escape, navigate); the contact preset; programme filters and empty states; resources tabs (keyboard), search and toolkit downloads.
- Screenshots reviewed at 1440, 1280, 1024, 768, 390, 375 and 320 px with no horizontal overflow, plus a reduced-motion check.
# asif_startup
