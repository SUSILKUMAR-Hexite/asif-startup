import type { Programme, ProgrammeEvent, ProgrammeType } from "./types";

/** The four programme formats (PDF §3 row 7). Formats, not dated events. */
export const programmes: Programme[] = [
  {
    slug: "innovation-challenges",
    title: "Innovation Challenges",
    tint: "lavender",
    image: {
      src: "/images/brainstorm-sticky-notes.webp",
      alt: "A team brainstorming with sticky notes on a wall",
      brief: "Hackathon / challenge photo (4:3)",
    },
    summary: "Time-boxed challenges and hackathons where teams tackle real problem statements and present solutions to a panel.",
    about: [
      "Innovation Challenges give students a low-risk way to test whether they enjoy building something from scratch. Teams receive a problem statement — often drawn from industry, the community or campus life — and work against the clock to understand it and propose a solution.",
      "The best ideas do not stop at the final presentation. Promising teams are invited to submit their idea to ASIF for validation support and may continue into incubation.",
    ],
    format: [
      "Problem statements shared in advance or on the day",
      "Team formation and mentor check-ins during the challenge",
      "Final pitches judged on problem understanding, feasibility and impact",
    ],
    audience: "Students from every department, individually or in teams",
    outcomes: ["Hands-on problem-solving experience", "Feedback from mentors and judges", "A route into ASIF validation support"],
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
    summary: "Intensive, hands-on workshops that walk you through customer discovery, business models, finance basics and pitching.",
    about: [
      "Bootcamps compress the first lessons of starting up into a few focused days. Instead of lectures, participants work on their own idea throughout — interviewing potential users, sketching a business model and refining a pitch.",
      "They are designed for people who are curious about entrepreneurship as well as those already working on a venture who want a structured reset.",
    ],
    format: [
      "Short, practical modules with exercises on your own idea",
      "Templates and toolkits to keep using after the bootcamp",
      "A closing pitch session with structured feedback",
    ],
    audience: "Students and early-stage founders",
    outcomes: ["A tested business model canvas", "A first pitch", "Practical founder skills"],
  },
  {
    slug: "founder-talks-mentorship",
    title: "Founder Talks & Mentorship",
    tint: "mint",
    image: {
      src: "/images/founder-talk.webp",
      alt: "A speaker talking to an audience in a startup space",
      brief: "Speaker on stage / fireside chat photo (4:3)",
    },
    summary: "Candid conversations with founders and practitioners, followed by small-group mentoring for teams who want to go deeper.",
    about: [
      "Founder Talks bring people who have built ventures to campus to share what actually happened — the decisions, the mistakes and what they would do differently.",
      "Each talk is paired with mentoring time, so teams working on ideas can ask specific questions and get advice on their own situation.",
    ],
    format: [
      "A talk or fireside conversation with open Q&A",
      "Small-group or one-to-one mentoring slots",
      "Networking with the speaker and ASIF community",
    ],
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
    summary: "A stage for ventures to present their progress to mentors, partners, institutions and potential investors.",
    about: [
      "Showcases and Demo Days are where ASIF ventures present what they have built. Founders demonstrate their product, share evidence of traction and explain what support they need next.",
      "For partners and funders, they are a chance to meet early-stage teams from the region in one place.",
    ],
    format: [
      "Short, rehearsed pitches from selected ventures",
      "Product demonstrations and exhibition booths",
      "Structured networking with partners and guests",
    ],
    audience: "ASIF ventures, partners, funders and the wider community",
    outcomes: ["Visibility for ventures", "Partner and investor conversations", "Feedback from experienced reviewers"],
  },
];

export const programmeTypeLabel: Record<ProgrammeType, string> = Object.fromEntries(programmes.map((p) => [p.slug, p.title])) as Record<
  ProgrammeType,
  string
>;

/**
 * Dated events. Add only confirmed events here (or in the CMS).
 * The sample below is shown only when SHOW_SAMPLE_CONTENT is enabled.
 */
export const events: ProgrammeEvent[] = [
  {
    isSample: true,
    slug: "sample-innovation-challenge",
    title: "Sample Event — Campus Innovation Challenge",
    type: "innovation-challenges",
    startDate: "2027-01-20",
    venue: "Venue to be confirmed",
    summary: "Layout preview only. Replace with a confirmed ASIF event before launch.",
    about: [
      "This is sample content used to preview the event detail layout. It is not a real ASIF event and is hidden from production builds.",
    ],
    agenda: [
      { time: "09:30", title: "Agenda item", detail: "Replace with the confirmed agenda" },
      { time: "11:00", title: "Agenda item" },
    ],
    speakers: [],
    registration: "open",
    image: { src: "/images/students-class.webp", alt: "Students taking notes in a classroom", brief: "Event photo (4:3)" },
  },
];
