# Content and configuration still needed from ASIF

> The site copy follows **ASIF Final Website Copy v2.0**. Its pre-publish checklist (Part 8) is below, with the current status.

## Pre-publish checklist (Website Copy v2.0, Part 8)

| Item | Owner | Done | Status |
|---|---|---|---|
| Official ASIF email, phone number and full street address (`src/config/site.ts`) | ASIF team | [ ] | Shown as "to be announced" until supplied |
| Production domain set for canonical URL and share image | Developer | [x] | Uses `NEXT_PUBLIC_SITE_URL`, else the Vercel production domain (no longer localhost). Set `NEXT_PUBLIC_SITE_URL` for a custom domain |
| Real photos replace all stock and AI images; consent from people shown; alt text added (`src/content/media.ts`, `src/content/programmes.ts`, `src/components/home/HeroScenes.tsx`) | ASIF team / Developer | [ ] | Placeholder photos still in use; "ASIF in Action" says so. The stock event gallery is hidden |
| Logo files: colour and white versions, plus favicon | ASIF team | [ ] | Current files in `public/brand/` and `src/app/` |
| "Our Story" written and verified (`ourStory` in `src/content/about.ts`) | ASIF team | [ ] | Section shows "Our story will be published here soon." |
| Facilities and equipment named only if they exist | ASIF team | [x] | No lab, tool or equipment is named |
| Student Innovation Wall: team consent and honest stage labels (`innovationWall` in `src/content/community.ts`) | Coordinator | [ ] | NalamPath and Smart Energy Monitoring are flagged as samples and hidden; the "Ideas wanted" placeholder shows. Remove `isSample` once confirmed |
| Mentor and partner names or logos only with written confirmation | Coordinator | [x] | None shown |
| Funding wording reviewed: facilitation only, no guarantees | Coordinator | [ ] | Copy text used as written. Needs sign-off |
| Privacy Policy and Terms reviewed by the institution | Management | [ ] | See "Legal" below |
| All 4 forms tested, routed to the right inbox, auto-reply working | Developer | [ ] | Tested locally. Set recipient addresses in production, including `PARTNERSHIPS_EMAIL`, and run `npm run db:migrate` |
| Social channel links added or section hidden (`social` in `src/config/site.ts`) | ASIF team | [x] | Hidden until a link is added |
| Mobile, speed and accessibility check (alt text, contrast, keyboard use) | Developer | [ ] | Repeat on the live site |

The website is built and working. These items need **real information from ASIF** before launch. Until then, the site shows a clearly labelled placeholder or empty state, and **nothing is invented**.

The file to edit is in brackets after each item.

## 1. Photography (highest visual impact)

**Current state:** every photo slot now shows a **representative Unsplash stock photo** (credits in `public/images/CREDITS.md`). Their alt text describes what each photo actually shows, and the Past Events gallery is labelled "Representative photos". Replace them with ASIF's own photos before launch, by putting the files in `public/images/` and updating `src/content/media.ts` (and `src/content/programmes.ts` for programme cards). Mentor photos and startup logos still use placeholders, because a stranger's face or a made-up logo would be misleading.

| Where | What's needed |
|---|---|
| Hero (full-width background) | Wide photo of students or campus life, at least 2400×1350 px, subjects right of centre (`media.hero`) |
| About section / Our Story | Students at the incubation space, landscape, at least 1600×1000 px (`media.aboutCampus`) |
| Join the Ecosystem | Group photo of the ASIF community, landscape, at least 1600×1100 px (`media.joinGroup`) |
| Programme cards (×4) | One photo each for Innovation Challenges, Startup Bootcamps, Founder Talks & Mentorship, Startup Showcases & Demo Days, 4:3 (`src/content/programmes.ts`) |
| About → Infrastructure | Incubation space and labs photos, 16:9 (`src/app/about/page.tsx`) |
| About → Annai Group | Campus photo or the Annai Group logo (`src/app/about/page.tsx`) |
| Past events gallery | Event photos with captions (`gallery` in `src/content/community.ts`) |
| Community avatars (hero) | Only if real, consented photos of students, founders and mentors are available. Icons are used until then |

A vector (SVG) version of the ASIF logo would also be sharper than the PNG and slightly faster.

## 2. Contact details (`src/config/site.ts`)

- [ ] Full street address and PIN code (the map currently centres on Kumbakonam)
- [ ] Phone number
- [ ] Public email address
- [ ] Office hours (optional)
- [ ] Social media profile URLs: LinkedIn, Instagram, X, YouTube, Facebook (only those that exist)
- [ ] Official Annai Group of Institutions website URL (`annaiGroup.website` in `src/content/about.ts`)

## 3. People

- [ ] Leadership and team: name, role, short bio, photo, LinkedIn (`leadership` in `src/content/about.ts`)
- [ ] Advisory board: the same fields (`advisoryBoard`)
- [ ] Mentors: name, role, organisation, expertise, photo, LinkedIn, with each mentor's consent (`mentors` in `src/content/community.ts`)

## 4. Programmes and events (`src/content/programmes.ts`)

- [ ] Confirmed upcoming events: title, type, date(s), venue, summary, agenda, speakers, registration status
- [ ] Remove the sample event (`isSample: true`)

## 5. Startups (`src/content/community.ts`)

- [ ] Incubated or supported startups: logo, name, tagline, sector, stage, problem, solution, founders, milestones and website, approved by each startup
- [ ] Remove the sample startups and mentors (`isSample: true`)

## 6. Social proof (sections stay hidden until filled)

- [ ] Impact numbers: ideas received, startups incubated, mentors, events held (`impactMetrics`)
- [ ] Testimonials: real quotes with name, role and consent (`testimonials`)
- [ ] Partner logos for institutions, industry partners and funders, with permission (`partners`)
- [ ] News items (`resources.ts`, `kind: "news"`)

## 7. Copy to review and approve

These texts were written fresh for ASIF from the structure plan. Please confirm or adjust the wording:

- [ ] Vision, Mission, Values and Focus statements (`src/content/about.ts`)
- [ ] Our Story, the About introduction and the Annai Group paragraphs (`src/content/about.ts`)
- [ ] The six service descriptions, **especially eligibility**, e.g. whether ideation programmes are limited to Annai students (`src/content/services.ts`)
- [ ] Programme format descriptions (`src/content/programmes.ts`)
- [ ] The three founder guides and two toolkits (`src/content/resources.ts`, `toolkits-src/`)
- [ ] Incubation selection criteria and intake dates (currently a "to be published" note on `/apply-for-incubation`)

## 8. Legal (must be reviewed by qualified counsel)

`/privacy-policy` and `/terms-of-use` are drafts aligned with the Digital Personal Data Protection Act, 2023. Items in [square brackets] need answers:

- [ ] The legal entity acting as Data Fiduciary
- [ ] Grievance Officer name, designation and email
- [ ] Hosting, email and storage providers (Data Processors) and the data storage location
- [ ] Retention periods for each form type
- [ ] Process for verifiable parental consent for applicants under 18
- [ ] Court jurisdiction for the Terms of Use
- [ ] Then remove the "Draft for legal review" notice in `src/components/layout/LegalPage.tsx`

## 9. Services and credentials (environment variables, see README)

- [ ] Production domain (`NEXT_PUBLIC_SITE_URL`)
- [ ] Managed PostgreSQL database (`DATABASE_URL`)
- [ ] SMTP provider and sending domain (`SMTP_*`, `MAIL_FROM`)
- [ ] Notification recipients: ASIF team, incubation manager, mentor coordinator, partnerships, event organiser, general inbox, mailing list
- [ ] Private S3-compatible bucket for pitch decks (`S3_*`)
- [ ] Admin password for the application tracker (`ADMIN_PASSWORD`)
- [ ] Optional: Google Analytics 4 property and Search Console verification
- [ ] Optional: a newsletter platform (Mailchimp, Brevo, …). Subscribers are currently stored in the database and can be exported as CSV from `/admin`
