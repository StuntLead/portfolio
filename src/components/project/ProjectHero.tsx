import Link from "next/link";
import { Project } from "@/types/portfolio";
import { container } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

export function ProjectHero({ project }: { project: Project }) {
  const kicker = [project.kind, project.context].filter(Boolean).join(", ");

  return (
    <header className={cn(container, "pb-12 pt-10 md:pb-16 md:pt-16")}>
      <Link href="/#work" className="link text-meta text-graphite">
        All work
      </Link>

      <p className="mt-10 text-meta text-graphite md:mt-14">{kicker}</p>
      <h1 className="mt-3 max-w-[16em] font-serif text-[clamp(2.5rem,6.5vw,4.75rem)] font-[380] leading-[1.02] tracking-[-0.025em]">
        {project.title}
      </h1>
      <p className="mt-6 max-w-[34em] font-serif text-lede text-graphite">{project.description}</p>

      {project.links && project.links.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {project.links.map((link) => (
            <li key={link.url}>
              <a className="link" href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
