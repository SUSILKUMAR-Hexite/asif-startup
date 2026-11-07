import type { Resource } from "./types";

/**
 * Resources (Website Copy v2.0, Part 4). Each entry sits in one of the copy's sections (`section`);
 * the page shows only sections that have content.
 * Guides and toolkits below are original ASIF editorial content (draft for review).
 * News items must be real announcements — the one sample is hidden in production.
 */
export const resources: Resource[] = [
  {
    slug: "finding-a-problem-worth-solving",
    section: "How to write a problem statement",
    kind: "blog",
    title: "Finding a Problem Worth Solving",
    excerpt: "Before you design a product, get specific about who is struggling, how often, and what they do about it today.",
    category: "Ideation",
    date: "2026-10-20",
    author: "ASIF Team",
    readingMinutes: 5,
    body: `Most first-time founders start with a solution. It feels natural: you notice something clever you could build and begin imagining how it would work. The trouble is that a solution without a clearly understood problem has nothing to stand on.

## Start with a person, not a product

Pick one type of person — a small-scale farmer, a first-year student, a clinic receptionist, a shop owner — and spend time understanding a single part of their day. What slows them down? What do they complain about? What workaround have they invented?

Workarounds are the most useful signal you can find. When someone has built a spreadsheet, hired an extra helper or keeps a notebook to cope with a problem, they are already paying to solve it.

## Ask three questions

- How often does this problem happen?
- What does it cost the person — in money, time or stress — each time?
- What are they doing about it today, and why is that not good enough?

If the answers are "rarely", "not much" and "nothing", the problem may not be strong enough to build a venture around. That is a useful thing to learn early.

## Write it down in one sentence

Try this format: "[Who] struggles to [do what] because [why], which costs them [impact]." If you cannot fill every blank with something you have actually observed, go back and talk to more people.

## Then — and only then — think about solutions

A sharp problem statement makes it far easier for mentors to help you, for teammates to align, and for you to tell whether a solution is working. When you are ready, submit your idea to ASIF and we will help you test it.`,
  },
  {
    slug: "building-your-first-pitch-deck",
    section: "Pitch deck guide",
    kind: "blog",
    title: "Building Your First Pitch Deck",
    excerpt: "A good early-stage deck is short, specific and honest about what you know and what you are still testing.",
    category: "Pitching",
    date: "2026-10-20",
    author: "ASIF Team",
    readingMinutes: 5,
    body: `Your first pitch deck is not a marketing brochure. It is a structured argument that a problem is real, that your solution addresses it, and that your team is the right one to build it. For an ASIF application, ten to twelve slides is plenty.

## A simple structure

- **Problem** — who faces it and what it costs them.
- **Solution** — what you are building, in plain language.
- **Evidence** — interviews, pilots, early users or test results.
- **Market** — who will pay, and roughly how many of them there are.
- **Business model** — how the venture will earn money.
- **Competition** — what people use today and why you are different.
- **Progress** — what you have done so far and your next milestones.
- **Team** — who is involved and why you are suited to the problem.
- **The ask** — what support you need from ASIF.

## Keep each slide to one idea

If a slide needs a paragraph to explain it, split it or simplify it. Use pictures of your prototype, real quotes from users and clear numbers wherever you have them.

## Be honest about uncertainty

Reviewers expect early-stage teams to have open questions. Saying "we have not tested pricing yet — that is our next step" builds more trust than an overconfident projection.

## Export it properly

Save your deck as a PDF so formatting stays intact and name the file with your startup or idea name. When you apply for incubation, share a link to it (for example from Google Drive) in the pitch or website link field.`,
  },
  {
    slug: "idea-validation-worksheet",
    section: "Idea canvas and templates",
    kind: "toolkit",
    title: "Idea Validation Worksheet",
    excerpt: "A one-page worksheet to capture your problem statement, target user, assumptions and the evidence you have gathered.",
    category: "Validation",
    date: "2026-10-20",
    download: {
      href: "/downloads/asif-idea-validation-worksheet.pdf",
      label: "Download worksheet",
      format: "PDF, 2 pages",
    },
  },
  {
    slug: "pitch-deck-checklist",
    section: "Idea canvas and templates",
    kind: "toolkit",
    title: "Pitch Deck Checklist",
    excerpt: "Check your deck against the slides reviewers look for before you share it with an ASIF application.",
    category: "Pitching",
    date: "2026-10-20",
    download: {
      href: "/downloads/asif-pitch-deck-checklist.pdf",
      label: "Download checklist",
      format: "PDF, 1 page",
    },
  },
  {
    isSample: true,
    slug: "sample-news-announcement",
    kind: "news",
    title: "Sample News Item",
    excerpt: "Layout preview only — replace with a real ASIF announcement.",
    category: "Announcements",
    date: "2026-10-01",
    body: "This is sample content used to preview the news layout. It is hidden from production builds.",
  },
];
