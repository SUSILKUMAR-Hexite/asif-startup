import type { ImageAsset } from "./types";

/**
 * Site photography.
 *
 * The current files are representative Unsplash photos (see public/images/CREDITS.md)
 * standing in until ASIF supplies its own campus and event photography. Alt text
 * describes what each photo actually shows. It does not claim to show ASIF.
 * To replace one: add your file to /public/images and change `src`.
 * Set `src: null` to show a labelled placeholder instead.
 */
const img = (src: string, alt: string, brief: string): ImageAsset => ({ src, alt, brief });

export const media = {
  hero: img("/images/students-celebrating.jpg", "Students smiling as they work on a project together on laptops", "Hero photograph (wide)"),
  aboutCampus: img(
    "/images/coworking-students.jpg",
    "Students working side by side on laptops in a shared workspace",
    "Students at the incubation space",
  ),
  ourStory: img("/images/students-laptops.jpg", "Students laughing together while working on laptops", "Students collaborating"),
  joinGroup: img("/images/group-discussion.jpg", "A group of young people in an animated discussion", "Group photo of the community"),
  incubationSpace: img("/images/incubation-space.jpg", "An open-plan workspace with desks and meeting areas", "Incubation space (16:9)"),
  labs: img("/images/lab-glassware.jpg", "Laboratory glassware on a bench", "Labs (16:9)"),
  annaiGroup: img("/images/lecture-hall.jpg", "A large lecture hall seen from the back row", "Annai Group campus (4:3)"),

  /** Inner page banners */
  bannerAbout: img("/images/coworking-students.jpg", "Students working together on laptops", "About banner"),
  bannerWhatWeDo: img("/images/brainstorm-sticky-notes.jpg", "A team brainstorming with sticky notes on a wall", "What We Do banner"),
  bannerPrograms: img("/images/workshop-room.jpg", "A workshop audience watching a presentation", "Programs banner"),
  bannerStartups: img("/images/incubation-space.jpg", "An open-plan startup workspace", "Startups banner"),
  bannerMentors: img("/images/mentoring-session.jpg", "Two people in a one-to-one mentoring conversation", "Mentors banner"),
  bannerResources: img("/images/library.jpg", "A student walking between library shelves", "Resources banner"),
  bannerContact: img("/images/campus-building.jpg", "A campus building with a lawn in front", "Contact banner"),
  bannerApply: img("/images/pair-coding.jpg", "Two people working through code on a monitor together", "Application banner"),
} satisfies Record<string, ImageAsset>;

/** Representative activity photos for the Past Events gallery until real event photos exist. */
export const representativeGallery = [
  img("/images/group-discussion.jpg", "A group discussion in progress", "Gallery"),
  img("/images/brainstorm-sticky-notes.jpg", "A team brainstorming with sticky notes", "Gallery"),
  img("/images/founder-talk.jpg", "A speaker addressing an audience in a startup space", "Gallery"),
  img("/images/conference-audience.jpg", "An audience seated at a conference", "Gallery"),
  img("/images/prototype-sketching.jpg", "Hands sketching a product prototype on paper", "Gallery"),
  img("/images/demo-day.jpg", "A presenter speaking at a startup event", "Gallery"),
];
