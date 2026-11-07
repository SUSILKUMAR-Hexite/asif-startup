import { audiences } from "@/content/home";
import { Icon } from "@/components/ui/Icon";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/primitives";
import { Stagger, StaggerItem } from "@/components/ui/motion";

/** Part 3 H3: Who We Support. */
export function WhoWeSupport() {
  return (
    <section aria-labelledby="audiences-heading" className="section-y bg-canvas">
      <div className="container-site">
        <SectionHeading
          align="center"
          id="audiences-heading"
          label="Who We Support"
          title={
            <>
              Who Can Build <Highlight>With ASIF?</Highlight>
            </>
          }
          intro="If you have a problem worth solving, there is a place for you here."
        />
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <StaggerItem
              key={a.title}
              className="group border-line shadow-card hover:shadow-lift h-full rounded-[var(--radius-card)] border bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
            >
              <IconTile tint={a.tint} className="size-12 transition-transform duration-300 group-hover:scale-110">
                <Icon name={a.icon} className="size-6" />
              </IconTile>
              <h3 className="mt-4 text-lg">{a.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed">{a.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
