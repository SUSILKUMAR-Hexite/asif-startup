import { ArrowDown, Building2, Cpu, Handshake, Landmark, Rocket, Users, type LucideIcon } from "lucide-react";
import { clsx } from "clsx";
import { ecosystemLayers } from "@/content/home";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/motion";

/**
 * Where each layer sits in the radial layout on desktop (ASIF hub in the centre column).
 * The DOM keeps the copy's top-to-bottom flow order, so mobile and screen readers read it in sequence.
 */
const layout: { icon?: LucideIcon; place: string }[] = [
  { icon: Building2, place: "lg:col-start-2 lg:row-start-1" }, // Annai Group of Institutions
  { place: "lg:col-start-2 lg:row-start-2 lg:row-span-2" }, // ASIF (hub)
  { icon: Users, place: "lg:col-start-1 lg:row-start-2" }, // Students, Faculty, Researchers, Innovators
  { icon: Cpu, place: "lg:col-start-1 lg:row-start-3" }, // AGI Tech / Technical Ecosystem
  { icon: Handshake, place: "lg:col-start-3 lg:row-start-2" }, // Mentors, Industry, Universities, Research Organisations
  { icon: Landmark, place: "lg:col-start-3 lg:row-start-3" }, // Government, CSR, Funding Ecosystem
  { icon: Rocket, place: "lg:col-start-2 lg:row-start-4" }, // Startups, Products, Technologies, Impact
];

function Hub() {
  return (
    <div className="relative mx-auto flex size-56 items-center justify-center sm:size-64">
      {/* slow rotating dashed ring + glow */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border-2 border-dashed border-white/20 motion-safe:animate-[spin_40s_linear_infinite]"
      />
      <span aria-hidden="true" className="bg-brand absolute inset-4 rounded-full opacity-40 blur-2xl" />
      <div className="bg-brand relative flex size-44 items-center justify-center rounded-full p-[3px] shadow-[var(--shadow-glow)] sm:size-52">
        <div className="bg-navy flex size-full flex-col items-center justify-center rounded-full px-6 text-center">
          <p className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">ASIF</p>
          <p className="mt-2 text-xs leading-snug text-white/70 sm:text-sm">ANNAI Startup &amp; Innovation Foundation</p>
        </div>
      </div>
    </div>
  );
}

function LayerCard({ items, icon: Icon, step }: { items: string[]; icon: LucideIcon; step: number }) {
  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08]">
      <div className="flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-xl bg-white/[0.08]">
          <Icon aria-hidden="true" className="icon-gradient size-5" strokeWidth={1.75} />
        </span>
        <span aria-hidden="true" className="font-display text-orange text-xs font-semibold tracking-[0.2em]">
          {String(step).padStart(2, "0")}
        </span>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="font-display rounded-full bg-white/[0.08] px-3 py-1.5 text-sm font-semibold text-white">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Step numbers 01–06 for the non-hub layers, in the copy's flow order. */
const steps = ecosystemLayers.map((layer, i) => (layer.hub ? 0 : ecosystemLayers.slice(0, i + 1).filter((l) => !l.hub).length));

/** The ecosystem graphic: radial on desktop with ASIF at the centre, a top-to-bottom flow on mobile. */
function EcosystemDiagram() {
  return (
    <div className="relative mt-14">
      {/* concentric rings behind the hub (desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex">
        <span className="absolute size-[34rem] rounded-full border border-white/[0.06]" />
        <span className="absolute size-[48rem] rounded-full border border-white/[0.04]" />
        <span className="absolute size-[22rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_35%,transparent),transparent)]" />
      </div>

      <ol
        aria-label="The ASIF ecosystem, from the institution to the market"
        className="relative mx-auto flex max-w-xl flex-col items-stretch lg:grid lg:max-w-none lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-x-10 lg:gap-y-6"
      >
        {ecosystemLayers.map((layer, i) => {
          const { icon, place } = layout[i];
          return (
            <li
              key={layer.items.join()}
              className={clsx("flex flex-col items-center", place, i === 0 || i === 6 ? "lg:mx-auto lg:w-full lg:max-w-md" : "")}
            >
              {/* flow arrow between layers (mobile) */}
              {i > 0 && <ArrowDown aria-hidden="true" className="my-3 size-5 text-white/30 lg:hidden" />}
              {layer.hub ? (
                <Hub />
              ) : (
                <div className="w-full">
                  <LayerCard items={layer.items} icon={icon!} step={steps[i]} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Part 3 H10: Our Ecosystem, a key section to highlight (reused on the About page, Part 4). */
export function EcosystemSection() {
  return (
    <section id="ecosystem" aria-labelledby="ecosystem-heading" className="section-y bg-navy relative isolate scroll-mt-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 -z-10 size-[30rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_40%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 -bottom-40 -z-10 size-[30rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-orange)_22%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06]"
      />
      <div className="container-site">
        <SectionHeading
          light
          align="center"
          id="ecosystem-heading"
          label="Our Ecosystem"
          title={
            <>
              One Ecosystem. <Highlight>Multiple Possibilities.</Highlight>
            </>
          }
          intro="ASIF connects every part of the innovation journey, from the institution to the market."
        />
        <Reveal>
          <EcosystemDiagram />
        </Reveal>
      </div>
    </section>
  );
}
