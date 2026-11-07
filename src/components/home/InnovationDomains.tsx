import { domains } from "@/content/home";
import { Icon } from "@/components/ui/Icon";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/motion";

/** Part 3 H6: domains ASIF supports and welcomes ideas in. Custom line icons only. */
export function InnovationDomains() {
  return (
    <section aria-labelledby="domains-heading" className="section-y container-site">
      <SectionHeading
        id="domains-heading"
        label="Innovation Domains"
        title={
          <>
            Innovation Across Emerging &amp; <Highlight>Impactful Domains.</Highlight>
          </>
        }
        intro="Areas we support and welcome ideas in."
      />
      <Stagger as="ul" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {domains.map((d) => (
          <StaggerItem
            as="li"
            key={d.title}
            className="group border-line hover:border-navy/15 hover:shadow-card flex items-center gap-4 rounded-2xl border bg-white px-5 py-4 transition-[box-shadow,border-color] duration-300"
          >
            <span className="bg-canvas flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
              <Icon name={d.icon} className="size-5" />
            </span>
            <span className="font-display text-navy leading-snug font-semibold">{d.title}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
