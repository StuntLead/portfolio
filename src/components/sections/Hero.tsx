import { profile } from "@/data/profile";
import { container } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

export function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section aria-label="Introduction" className={cn(container, "pb-16 pt-14 md:pb-24 md:pt-24")}>
      <h1 className="font-serif text-[clamp(3.25rem,11vw,8rem)] font-[360] leading-[0.92] tracking-[-0.03em]">
        {first}
        <br />
        {rest.join(" ")}
      </h1>

      <div className="mt-10 grid gap-x-12 gap-y-6 md:mt-16 md:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_1fr]">
        {profile.location ? <p className="text-meta text-graphite md:pt-1.5">{profile.location}</p> : <span aria-hidden />}

        <div>
          <p className="max-w-[34em] font-serif text-lede">{profile.intro}</p>
          {profile.availability && <p className="mt-5 max-w-[40em] text-graphite">{profile.availability}</p>}

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {profile.email && (
              <li>
                <a className="link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
            )}
            {profile.linkedin && (
              <li>
                <a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            )}
            {profile.github && (
              <li>
                <a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            )}
            {profile.resumeUrl && (
              <li>
                <a className="link" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  CV (PDF)
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
