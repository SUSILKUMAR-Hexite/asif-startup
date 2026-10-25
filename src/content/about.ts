import type { IconName, Person, Tint } from "./types";

/**
 * About ASIF copy. Original draft text written from the project brief —
 * ASIF leadership should review Vision / Mission / Values / Focus wording
 * before launch (listed in CONTENT-NEEDED.md).
 */

export const aboutIntro = [
  "ANNAI Startup & Innovation Foundation (ASIF) is the innovation and entrepreneurship initiative of the Annai Group of Institutions in Kumbakonam. It exists for one reason: to make sure a good idea from a student or young founder in the Thanjavur region has somewhere to go.",
  "ASIF brings together the pieces that early ventures usually have to find on their own — a place to work, people who have done it before, access to labs, structured programmes and connections to industry. Students can start with nothing more than a problem they care about; founders can arrive with a prototype and leave with a business.",
];

export type Pillar4 = {
  key: "vision" | "mission" | "values" | "focus";
  title: string;
  icon: IconName;
  tint: Tint;
  text: string;
  points?: string[];
};

export const vmvf: Pillar4[] = [
  {
    key: "vision",
    title: "Vision",
    icon: "compass",
    tint: "lavender",
    text: "A region where students see starting a venture as a real, supported choice — and where ideas born in Kumbakonam solve problems far beyond it.",
  },
  {
    key: "mission",
    title: "Mission",
    icon: "target",
    tint: "peach",
    text: "To identify, nurture and launch student- and founder-led ventures through programmes, mentorship, infrastructure and partnerships that turn ideas into lasting impact.",
  },
  {
    key: "values",
    title: "Values",
    icon: "heart",
    tint: "mint",
    text: "Curiosity before certainty, honesty in feedback, openness to every discipline and responsibility to the communities our ventures serve.",
    points: ["Curiosity", "Integrity", "Inclusion", "Responsibility"],
  },
  {
    key: "focus",
    title: "Focus",
    icon: "globe",
    tint: "blue",
    text: "Problems that matter locally and scale globally — in areas such as agriculture, health, education, sustainability, manufacturing and digital services.",
  },
];

export const ourStory = [
  "Students build projects that solve real problems all the time — and too often, those projects end when the semester does. ASIF was created to give them a different ending.",
  "As an initiative of the Annai Group of Institutions, the foundation gives students and early-stage founders a structured route from a first idea to a launched venture. It connects classroom learning with the practical work of starting up: testing ideas with users, building prototypes, finding mentors and meeting the partners who can help a venture grow.",
  "ASIF is based in Kumbakonam, in the Thanjavur District of Tamil Nadu, and is designed to serve the wider region — opening doors for innovators who might otherwise need to move to a metro city to find this kind of support.",
];

/**
 * Leadership & Team / Advisory Board.
 * Empty until real profiles are supplied. Do NOT add invented people.
 */
export const leadership: Person[] = [];
export const advisoryBoard: Person[] = [];

export const infrastructure = [
  {
    title: "Incubation Space",
    icon: "building" as IconName,
    text: "A dedicated workspace where incubated teams can meet, build and host mentor sessions, with room for focused work and collaboration.",
    detailsPending: "Floor area, seating capacity, amenities and access hours to be confirmed by ASIF.",
  },
  {
    title: "Labs",
    icon: "flask" as IconName,
    text: "Access to laboratories across the Annai Group of Institutions for prototyping, testing and technical experimentation, subject to scheduling.",
    detailsPending: "List of labs, key equipment and booking process to be confirmed by ASIF.",
  },
];

export const annaiGroup = {
  heading: "An Initiative of the Annai Group of Institutions",
  text: [
    "ASIF draws on the academic community, faculty expertise and campus facilities of the Annai Group of Institutions. That institutional backing gives founders access to people and infrastructure that would be difficult for an early-stage team to find on its own.",
    "It also means ASIF's work is connected to teaching: what students learn in their programmes can become the starting point of a venture, and what founders learn through ASIF flows back into the classroom.",
  ],
  /** Official institutional website — add when confirmed. */
  website: null as string | null,
};
