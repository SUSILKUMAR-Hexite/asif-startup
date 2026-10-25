import Link from "next/link";
import { pillars } from "@/content/services";
import { Icon } from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/ui/motion";

const tints = ["bg-tint-lavender", "bg-tint-peach", "bg-tint-mint", "bg-tint-blue", "bg-tint-lavender", "bg-tint-peach"];

export function InnovationPillars() {
  return (
    <section aria-label="Innovation pillars" className="container-site relative z-10 -mt-12 md:-mt-16">
      <div className="border-line shadow-lift overflow-hidden rounded-[var(--radius-card-lg)] border bg-white">
        <Stagger as="ul" className="-mr-px -mb-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {pillars.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="border-line border-r border-b">
              <Link
                href={p.href}
                className="group hover:bg-canvas flex h-full flex-col items-center gap-3 px-3 py-6 text-center transition-colors duration-300 sm:px-4 md:py-7"
              >
                <span
                  className={`ring-navy/5 flex size-14 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 ease-[var(--ease-out-soft)] ring-inset group-hover:-translate-y-1 group-hover:rotate-[-6deg] ${tints[i]}`}
                >
                  <Icon name={p.icon} className="size-6" />
                </span>
                <span className="font-display text-navy text-[0.92rem] leading-snug font-semibold">{p.title}</span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
