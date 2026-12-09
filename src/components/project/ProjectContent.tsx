import { Project } from "@/types/portfolio";
import { container } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

export function ProjectContent({ project }: { project: Project }) {
  const story = [
    { heading: "The problem", body: project.problem },
    { heading: "How it works", body: project.solution },
    { heading: "My part", body: project.contribution },
  ].filter((s): s is { heading: string; body: string } => Boolean(s.body));

  const facts = [
    { term: "Role", value: project.role },
    { term: "When", value: project.period },
    { term: "Status", value: project.status },
    { term: "Built with", value: project.technologies.join(", ") },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));

  return (
    <>
      {project.metrics && project.metrics.length > 0 && (
        <section aria-label="Results" className="border-t border-rule">
          <dl className={cn(container, "grid grid-cols-2 gap-x-8 gap-y-8 py-10 sm:grid-cols-3 md:py-12")}>
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-meta text-graphite">{metric.label}</dt>
                <dd className="tabular font-serif text-[clamp(2.25rem,5vw,3.25rem)] font-[380] leading-none tracking-[-0.02em]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="border-t border-rule">
        <div className={cn(container, "grid gap-x-12 gap-y-12 py-12 md:grid-cols-[11rem_1fr] md:py-20 lg:grid-cols-[13rem_1fr]")}>
          <aside aria-label="Project facts" className="md:sticky md:top-24 md:self-start">
            <dl className="space-y-5">
              {facts.map((fact) => (
                <div key={fact.term}>
                  <dt className="text-meta text-graphite">{fact.term}</dt>
                  <dd className="mt-0.5 text-meta">{fact.value}</dd>
                </div>
              ))}
              {project.team && project.team.length > 0 && (
                <div>
                  <dt className="text-meta text-graphite">Team</dt>
                  <dd className="mt-0.5">
                    <ul className="space-y-1 text-meta">
                      {project.team.map((member) => (
                        <li key={member.name}>{member.name}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
          </aside>

          <div className="space-y-10">
            {story.map((part) => (
              <section key={part.heading}>
                <h2 className="font-sans text-body font-semibold tracking-normal">{part.heading}</h2>
                <p className="prose-serif mt-2">{part.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
