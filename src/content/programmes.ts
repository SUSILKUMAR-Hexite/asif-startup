import type { Programme, ProgrammeEvent, ProgrammeListing, ProgrammeType } from "./types";

/**
 * Programs (Website Copy v2.0, Part 4 "Programs page").
 * The eight programmes are listed in `programmeList` in the copy's order. The four shown on the
 * homepage (Part 3 H12) have their own subpage (Part 2: "Programs (+ 4 subpages)") in `programmes`.
 * Show a date only when an edition is confirmed (add it to `events`).
 */

/** The four programmes with a subpage. `summary` is the Programs page description. */
export const programmes: Programme[] = [
  {
    slug: "innovation-challenges",
    title: "Idea Challenges & Hackathons",
    tint: "lavender",
    image: {
      src: "/images/brainstorm-sticky-notes.webp",
      alt: "A team brainstorming with sticky notes on a wall",
      brief: "Hackathon / challenge photo (4:3)",
    },
    summary: "Time-boxed challenges where teams tackle real problem statements and present solutions to a panel.",
    about: [
      "Idea Challenges give students a low-risk way to test whether they enjoy building something from scratch. Teams receive a problem statement, often drawn from industry, the community or campus life, and work against the clock to understand it and propose a solution.",
      "The best ideas do not stop at the final presentation. Promising teams are invited to submit their idea to ASIF and may continue towards incubation.",
    ],
    format: [
      "Problem statements shared in advance or on the day",
      "Team formation and mentor check-ins during the challenge",
      "Final presentations to a panel",
    ],
    audience: "Students from every department, individually or in teams",
    outcomes: ["Hands-on problem-solving experience", "Feedback from mentors and the panel", "A route to submit your idea to ASIF"],
  },
  {
    slug: "startup-bootcamps",
    title: "Startup Bootcamps",
    tint: "peach",
    image: {
      src: "/images/workshop-room.webp",
      alt: "A workshop audience watching a presentation",
      brief: "Workshop / classroom photo (4:3)",
    },
    summary: "Intensive, hands-on workshops on customer discovery, business models, finance basics and pitching.",
    about: [
      "Bootcamps compress the first lessons of starting up into a few focused days. Instead of lectures, participants work on their own idea throughout: talking to potential users, sketching a business model and refining a pitch.",
      "They are designed for people who are curious about entrepreneurship as well as those already working on a venture who want a structured reset.",
    ],
    format: [
      "Short, practical modules with exercises on your own idea",
      "Templates to keep using after the bootcamp",
      "A closing pitch session with feedback",
    ],
    audience: "Students and early-stage founders",
    outcomes: ["A first business model", "A first pitch", "Practical founder skills"],
  },
  {
    slug: "founder-talks-mentorship",
    title: "Founder Talks & Mentor Sessions",
    tint: "mint",
    image: {
      src: "/images/founder-talk.webp",
      alt: "A speaker talking to an audience in a startup space",
      brief: "Speaker on stage / fireside chat photo (4:3)",
    },
    summary: "Candid conversations with founders and practitioners, followed by small-group mentoring.",
    about: [
      "Founder Talks bring people who have built ventures to campus to share what actually happened: the decisions, the mistakes and what they would do differently.",
      "Each talk is followed by small-group mentoring, so teams working on ideas can ask specific questions about their own situation.",
    ],
    format: ["A talk or conversation with open Q&A", "Small-group mentoring", "Time to meet the speaker"],
    audience: "Students, founders and anyone curious about starting up",
    outcomes: ["First-hand insight into building a venture", "Direct mentor feedback", "New connections"],
  },
  {
    slug: "startup-showcases-demo-days",
    title: "Startup Showcases & Demo Days",
    tint: "blue",
    image: {
      src: "/images/demo-day.webp",
      alt: "A presenter on stage at a startup event",
      brief: "Demo day / exhibition photo (4:3)",
    },
    summary: "A stage for ventures to present progress to mentors, partners, institutions and potential investors.",
    about: [
      "Showcases and Demo Days are where ventures present what they have built. Founders demonstrate their product, share their progress and explain what support they need next.",
      "For mentors, partners and institutions, they are a chance to meet early-stage teams from the region in one place.",
    ],
    format: ["Short pitches from ventures", "Product demonstrations", "Time to meet mentors, partners and guests"],
    audience: "Ventures, mentors, partners, institutions and potential investors",
    outcomes: ["Visibility for ventures", "Conversations with mentors and partners", "Feedback on progress"],
  },
];

/** All eight programmes on the Programs page, in the copy's order (Part 4). */
export const programmeList: ProgrammeListing[] = [
  {
    slug: "innovation-awareness",
    title: "Innovation Awareness Programmes",
    summary: "Introductory sessions that show students and faculty how ideas become innovations.",
  },
  { slug: "innovation-challenges", title: programmes[0].title, summary: programmes[0].summary },
  {
    slug: "entrepreneurship-development-programmes",
    title: "Entrepreneurship Development Programmes",
    summary: "Structured programmes on starting and running a venture.",
  },
  { slug: "startup-bootcamps", title: programmes[1].title, summary: programmes[1].summary },
  {
    slug: "technical-training-prototyping",
    title: "Technical Training & Prototype Development",
    summary: "Skill-building and guided build programmes for turning ideas into working prototypes.",
  },
  { slug: "founder-talks-mentorship", title: programmes[2].title, summary: programmes[2].summary },
  {
    slug: "industry-interaction",
    title: "Industry Interaction",
    summary: "Sessions and visits that connect teams with industry problems and professionals.",
  },
  { slug: "startup-showcases-demo-days", title: programmes[3].title, summary: programmes[3].summary },
];

/** Programmes that have a subpage. */
export const hasSubpage = (slug: string) => programmes.some((p) => p.slug === slug);

export const programmeTypeLabel: Record<ProgrammeType, string> = Object.fromEntries(programmes.map((p) => [p.slug, p.title])) as Record<
  ProgrammeType,
  string
>;

/**
 * Dated editions. Add an entry ONLY when the date is confirmed (Part 1 #13): it then shows its date
 * on the programme card and the "Programme calendar coming soon" banner is replaced.
 */
export const events: ProgrammeEvent[] = [];
