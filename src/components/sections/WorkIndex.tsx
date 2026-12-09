import Link from "next/link";
import { projects } from "@/data/projects";
import { Section } from "@/components/layout/Section";

export function WorkIndex() {
  const selected = projects.filter((p) => p.tier === "selected");
  const earlier = projects.filter((p) => p.tier === "earlier");

  return (
    <Section id="work" title="Selected work">
      <ul className="border-t border-rule">
        {selected.map((project) => (
          <li key={project.slug} className="border-b border-rule">
            <Link
              href={`/projects/${project.slug}`}
              className="group grid gap-x-10 gap-y-2 py-6 sm:grid-cols-[1fr_minmax(10rem,auto)] sm:py-7"
            >
              <div>
                <h3 className="font-serif text-[1.375rem] leading-snug transition-colors group-hover:text-ledger">
                  {project.title}
                </h3>
                <p className="mt-1.5 max-w-[42em] text-graphite">{project.description}</p>
              </div>
              <div className="sm:pt-1 sm:text-right">
                {project.result && <p className="tabular font-medium">{project.result}</p>}
                <p className="text-meta text-graphite">{project.kind}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {earlier.length > 0 && (
        <div className="mt-12">
          <h3 className="font-sans text-meta font-normal tracking-normal text-graphite">Earlier prototypes</h3>
          <ul className="mt-3 space-y-2">
            {earlier.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`} className="link">
                  {project.title}
                </Link>
                <span className="text-graphite">, {project.description.charAt(0).toLowerCase() + project.description.slice(1)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
