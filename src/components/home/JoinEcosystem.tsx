import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { engageOptions } from "@/content/home";
import { Icon } from "@/components/ui/Icon";
import { Highlight, ScriptNote, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/primitives";
import { Stagger, StaggerItem } from "@/components/ui/motion";

/** Part 3 H16: Join ASIF, with the four fixed calls to action and the closing line. */
export function JoinEcosystem() {
  return (
    <section aria-labelledby="join-heading" className="section-y container-site">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,#f3edff_0%,#fff1f6_50%,#fff3e6_100%)] p-6 sm:p-10 lg:p-14">
        <SectionHeading
          align="center"
          id="join-heading"
          label="Join ASIF"
          title={
            <>
              How Would You Like <Highlight>to Engage?</Highlight>
            </>
          }
          intro="Whether you are building a venture or helping others build theirs, there is a place for you at ASIF."
        />
        <Stagger as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engageOptions.map((o) => (
            <StaggerItem as="li" key={o.href}>
              <Link
                href={o.href}
                className="group shadow-card hover:shadow-lift flex h-full flex-col rounded-[var(--radius-card)] border border-white bg-white/85 p-6 backdrop-blur transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
              >
                <IconTile tint={o.tint} className="size-11">
                  <Icon name={o.icon} className="size-5" />
                </IconTile>
                <span className="font-display text-navy mt-4 flex items-center gap-2 text-lg font-semibold">
                  {o.title}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
                <span className="text-body mt-1.5 text-sm leading-relaxed">{o.text}</span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <ScriptNote className="mt-10 text-center">Innovate • Collaborate • Create • Impact</ScriptNote>
      </div>
    </section>
  );
}
