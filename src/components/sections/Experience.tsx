import { experience } from "@/data/experience";
import { Section } from "@/components/layout/Section";

export function Experience() {
  if (experience.length === 0) return null;

  return (
    <Section id="experience" title="Experience">
      <div className="divide-y divide-rule">
        {experience.map((job) => {
          const details = [job.team, job.location, job.employmentType].filter(Boolean).join(", ");
          return (
            <article key={`${job.company}-${job.startDate}`} className="grid gap-x-8 gap-y-2 py-8 first:pt-0 last:pb-0 sm:grid-cols-[8.5rem_1fr]">
              <p className="tabular text-meta text-graphite sm:pt-1.5">
                {job.startDate} – {job.current ? "now" : job.endDate}
              </p>
              <div>
                <h3 className="font-serif text-[1.375rem] leading-snug">
                  {job.role}, {job.company}
                </h3>
                {details && <p className="text-meta text-graphite">{details}</p>}
                {job.description && <p className="mt-4 max-w-[42em]">{job.description}</p>}
                <ul className="mt-4 max-w-[42em] list-disc space-y-2.5 pl-5 marker:text-graphite">
                  {job.highlights.map((h) => (
                    <li key={h} className="pl-1">
                      {h}
                    </li>
                  ))}
                </ul>
                {job.technologies && job.technologies.length > 0 && (
                  <p className="mt-4 max-w-[42em] text-meta text-graphite">
                    <span className="text-ink">Worked with</span> {job.technologies.join(", ")}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
