import type { IconName, Person, Tint } from "./types";

/**
 * About ASIF copy, word for word from Website Copy v2.0 (Part 3 H2 and Part 4 "About page").
 * Name style: "ANNAI Startup & Innovation Foundation (ASIF)" for the foundation,
 * "Annai Group of Institutions" for the group.
 */

/** Homepage About section (Part 3 H2): Body and Body 2. */
export const aboutIntro = [
  "ASIF is the innovation and entrepreneurship foundation of the Annai Group of Institutions in Kumbakonam. It exists so that a good idea from a student, faculty member or young founder in the Thanjavur region always has somewhere to go.",
  "ASIF brings together students, faculty, researchers, innovators, entrepreneurs, mentors, industries and partners to turn ideas into practical solutions and sustainable ventures.",
];

/** About page intro (Part 4). */
export const aboutPageIntro =
  "ANNAI Startup & Innovation Foundation (ASIF) is the innovation and entrepreneurship foundation of the Annai Group of Institutions in Kumbakonam, Thanjavur District. It brings together the things early ventures usually have to find on their own: a place to work, people who have done it before, structured programmes and connections to industry.";

export type Pillar4 = {
  key: "vision" | "mission" | "values" | "focus";
  title: string;
  icon: IconName;
  tint: Tint;
  text: string;
};

export const vmvf: Pillar4[] = [
  {
    key: "vision",
    title: "Vision",
    icon: "compass",
    tint: "lavender",
    text: "An inclusive innovation ecosystem where ideas are identified, nurtured, validated, developed and transformed into impactful technologies, enterprises and solutions.",
  },
  {
    key: "mission",
    title: "Mission",
    icon: "target",
    tint: "peach",
    text: "To enable innovation, entrepreneurship, research and technology development through incubation, mentoring, infrastructure, skill development, funding facilitation, industry collaboration and market-oriented support.",
  },
  {
    key: "values",
    title: "Values",
    icon: "heart",
    tint: "mint",
    text: "Curiosity before certainty. Honesty in feedback. Openness to every discipline. Responsibility to the communities our ventures serve.",
  },
  {
    key: "focus",
    title: "Focus",
    icon: "globe",
    tint: "blue",
    text: "Problems that matter locally and can scale far beyond: agriculture, health, education, sustainability, manufacturing, digital services and deep technology.",
  },
];

/**
 * Our Story: to be written by ASIF (when and why the foundation was started),
 * keeping to facts that can be verified. Paragraphs added here replace the "coming soon" note.
 */
export const ourStory: string[] = [];

/** Leadership / advisory profiles. Not shown on the About page; add only real, consented profiles. */
export const leadership: Person[] = [];
export const advisoryBoard: Person[] = [];
