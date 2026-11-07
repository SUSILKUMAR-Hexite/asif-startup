import { media } from "@/content/media";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/motion";

const photos = [
  { image: media.photoPrototype, caption: "Prototype Development" },
  { image: media.photoProject, caption: "Student Innovation / Project Development" },
  { image: media.photoTraining, caption: "Training & Skill Development" },
];

/** Part 3 H11: ASIF in Action. Real photos only, with consent (see CONTENT-NEEDED.md). */
export function InAction() {
  return (
    <section aria-labelledby="in-action-heading" className="section-y container-site">
      <SectionHeading
        id="in-action-heading"
        label="ASIF in Action"
        title={
          <>
            Real People. Real Ideas. <Highlight>Real Innovation.</Highlight>
          </>
        }
      />
      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {photos.map((p) => (
          <StaggerItem key={p.caption}>
            <figure className="group">
              <div className="shadow-card relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card-lg)]">
                <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]">
                  <PhotoSlot image={p.image} sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
              </div>
              <figcaption className="font-display text-navy mt-4 text-lg font-semibold">{p.caption}</figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
