import Link from "next/link";
import { education } from "@/data/education";
import { publications } from "@/data/publications";
import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function Education() {
  if (education.length === 0 && publications.length === 0) return null;

  return (
    <Section id="education" title="Education">
      <div className="space-y-12">
        {education.map((edu) => (
          <div key={edu.university}>
            <h3 className="font-serif text-[1.375rem] leading-snug">
              {edu.degree}
              {edu.specialization ? `, ${edu.specialization}` : ""}
            </h3>
            <p className="text-graphite">
              {edu.university}, {edu.startDate} to {edu.endDate}
              {edu.expected ? " (expected)" : ""}
            </p>

            {(edu.gpa || (edu.honors && edu.honors.length > 0)) && (
              <dl className="mt-6 grid max-w-[42em] gap-x-10 gap-y-4 sm:grid-cols-2">
                {edu.gpa && (
                  <div>
                    <dt className="text-meta text-graphite">GPA</dt>
                    <dd className="tabular font-serif text-title">{edu.gpa}</dd>
                  </div>
                )}
                {edu.honors?.map((honor) => (
                  <div key={honor}>
                    <dt className="text-meta text-graphite">Recognition</dt>
                    <dd className="mt-1.5">{honor}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        ))}

        {publications.length > 0 && (
          <div>
            <h3 className="font-sans text-meta font-normal tracking-normal text-graphite">Publication</h3>
            <ul className="mt-3 space-y-6">
              {publications.map((pub) => (
                <li key={pub.doi ?? pub.title} className="max-w-[42em]">
                  <p>
                    {pub.authors.map((author, i) => (
                      <span key={author}>
                        {author === profile.name ? <strong className="font-semibold">{author}</strong> : author}
                        {i < pub.authors.length - 1 ? ", " : ""}
                      </span>
                    ))}{" "}
                    ({pub.year}). {pub.title}. <em className="font-serif text-[1.0625rem]">{pub.venue}</em>
                    {pub.volume ? `, ${pub.volume}` : ""}
                    {pub.pages ? `, ${pub.pages}` : ""}. {pub.publisher}.
                  </p>
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                    {pub.projectSlug && (
                      <Link href={`/projects/${pub.projectSlug}`} className="link">
                        Summary and presentation
                      </Link>
                    )}
                    {pub.url && (
                      <a href={pub.url} className="link" target="_blank" rel="noopener noreferrer">
                        {pub.doi ? `doi:${pub.doi}` : "Read the paper"}
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}
