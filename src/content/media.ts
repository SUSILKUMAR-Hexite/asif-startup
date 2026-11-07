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
  aboutCampus: img(
    "/images/coworking-students.webp",
    "Students working side by side on laptops in a shared workspace",
    "Students at the incubation space",
  ),
  ourStory: img("/images/students-laptops.webp", "Students laughing together while working on laptops", "Students collaborating"),

  /**
   * The three "real photos" in Website Copy v2.0 (H7 uses Photo 2, H8 uses Photo 3, H11 shows all three).
   * Replace with ASIF's own photos: real photos only, consent from everyone clearly visible,
   * alt text such as "Students testing an IoT prototype at ASIF". No AI-generated people.
   */
  photoPrototype: img(
    "/images/prototype-sketching.webp",
    "Hands sketching a product prototype on paper",
    "Real Photo 1: prototype development",
  ),
  photoProject: img(
    "/images/students-laptops.webp",
    "Students working together on laptops",
    "Real Photo 2: student innovation / project development",
  ),
  photoTraining: img("/images/students-class.webp", "Students taking notes in a classroom", "Real Photo 3: training and skill development"),

  /** Inner page banners */
  bannerAbout: img("/images/coworking-students.webp", "Students working together on laptops", "About banner"),
  bannerWhatWeDo: img("/images/brainstorm-sticky-notes.webp", "A team brainstorming with sticky notes on a wall", "What We Do banner"),
  bannerPrograms: img("/images/workshop-room.webp", "A workshop audience watching a presentation", "Programs banner"),
  bannerStartups: img("/images/incubation-space.webp", "An open-plan startup workspace", "Startups banner"),
  bannerMentors: img("/images/mentoring-session.webp", "Two people in a one-to-one mentoring conversation", "Mentors banner"),
  bannerResources: img("/images/library.webp", "A student walking between library shelves", "Resources banner"),
  bannerContact: img("/images/campus-building.webp", "A campus building with a lawn in front", "Contact banner"),
} satisfies Record<string, ImageAsset>;

/** Representative activity photos for the Past Events gallery until real event photos exist. */
export const representativeGallery = [
  img("/images/group-discussion.webp", "A group discussion in progress", "Gallery"),
  img("/images/brainstorm-sticky-notes.webp", "A team brainstorming with sticky notes", "Gallery"),
  img("/images/founder-talk.webp", "A speaker addressing an audience in a startup space", "Gallery"),
  img("/images/conference-audience.webp", "An audience seated at a conference", "Gallery"),
  img("/images/prototype-sketching.webp", "Hands sketching a product prototype on paper", "Gallery"),
  img("/images/demo-day.webp", "A presenter speaking at a startup event", "Gallery"),
];
