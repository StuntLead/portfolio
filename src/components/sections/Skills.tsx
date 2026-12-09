import { skills } from "@/data/skills";
import { Section } from "@/components/layout/Section";

export function Skills() {
  if (skills.length === 0) return null;

  return (
    <Section id="skills" title="Skills">
      <dl className="grid max-w-[48em] gap-x-8 gap-y-5 sm:grid-cols-[12rem_1fr]">
        {skills.map((group) => (
          <div key={group.title} className="contents">
            <dt className="text-graphite">{group.title}</dt>
            <dd>{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
