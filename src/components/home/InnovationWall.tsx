import { Lightbulb } from "lucide-react";
import type { InnovationProject } from "@/content/types";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState, IconTile, Pill } from "@/components/ui/primitives";
import { Stagger, StaggerItem } from "@/components/ui/motion";

/** Card format (Part 3 H13): Project name | Problem | Solution | Technology | Stage. */
function ProjectCard({ project }: { project: InnovationProject }) {
  return (
    <article className="border-line shadow-card flex h-full flex-col rounded-[var(--radius-card)] border bg-white p-6">
      <h3 className="text-xl leading-snug">{project.name}</h3>
      <dl className="mt-4 space-y-3 text-[0.95rem]">
        {project.problem && (
          <div>
            <dt className="font-display text-navy font-semibold">Problem</dt>
            <dd>{project.problem}</dd>
          </div>
        )}
        {project.solution && (
          <div>
            <dt className="font-display text-navy font-semibold">Solution</dt>
            <dd>{project.solution}</dd>
          </div>
        )}
        {project.technology && (
          <div>
            <dt className="font-display text-navy font-semibold">Technology</dt>
            <dd>{project.technology}</dd>
          </div>
        )}
      </dl>
      <div className="mt-auto pt-5">
        <Pill className="bg-tint-peach">Stage: {project.stage}</Pill>
      </div>
    </article>
  );
}

/** Part 3 H13: Student Innovation Wall. Shows the "Ideas wanted" empty state until consented entries exist. */
export function InnovationWall({ projects }: { projects: InnovationProject[] }) {
  return (
    <section id="innovation-wall" aria-labelledby="wall-heading" className="section-y bg-canvas scroll-mt-24">
      <div className="container-site">
        <SectionHeading
          id="wall-heading"
          label="Student Innovation Wall"
          title={
            <>
              Ideas Born <Highlight>at Annai.</Highlight>
            </>
          }
        />
        {projects.length > 0 ? (
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <StaggerItem key={p.name}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <EmptyState
            className="mt-10"
            icon={
              <IconTile tint="lavender" className="size-14">
                <Lightbulb aria-hidden="true" className="icon-gradient size-6" />
              </IconTile>
            }
            title="Ideas wanted"
            action={<ButtonLink href="/submit-your-idea">Submit Your Idea</ButtonLink>}
          >
            Student ideas will appear here as they take shape. Have one?
          </EmptyState>
        )}
      </div>
    </section>
  );
}
