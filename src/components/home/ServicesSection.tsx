import { services } from "@/content/services";
import { ServiceCard } from "@/components/content/cards";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="section-y relative">
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] opacity-40"
      />
      <div className="container-site relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-heading"
            label="What We Do"
            title={
              <>
                One Foundation. <Highlight>Eight Ways to Grow Your Idea.</Highlight>
              </>
            }
            intro="Eight connected pillars take you from the first spark of an idea to a venture ready for customers, partners and funding."
          />
          <Reveal className="shrink-0">
            <ButtonLink href="/what-we-do" variant="outline">
              Explore What We Do
            </ButtonLink>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <StaggerItem key={s.slug}>
              <ServiceCard service={s} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
