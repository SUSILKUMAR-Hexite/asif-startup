import type { ImpactMetric } from "@/content/types";
import { Reveal } from "@/components/ui/motion";

/**
 * Impact numbers (PDF "recommended additions" — after the pillar strip).
 * Renders nothing until ASIF supplies real figures in content/community.ts.
 */
export function ImpactNumbers({ metrics }: { metrics: ImpactMetric[] }) {
  if (metrics.length === 0) return null;
  return (
    <section aria-label="ASIF in numbers" className="container-site pt-16">
      <Reveal>
        <dl className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="text-muted mt-1 text-sm">{m.label}</dt>
              <dd className="font-display text-brand text-4xl font-bold md:text-5xl">
                {m.value!.toLocaleString("en-IN")}
                {m.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
