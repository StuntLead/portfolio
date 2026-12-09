import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function Contact() {
  if (!profile.email) return null;

  return (
    <Section id="contact" title="Contact">
      <p className="font-serif text-[clamp(1.5rem,3.2vw,2.25rem)] leading-tight tracking-[-0.01em]">
        <a className="link break-words" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </p>
      <p className="mt-5 max-w-[40em] text-graphite">
        You can also find me on{" "}
        {profile.linkedin && (
          <a className="link text-ink" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        )}
        {profile.github && (
          <>
            {" "}and{" "}
            <a className="link text-ink" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </>
        )}
        , or{" "}
        {profile.resumeUrl && (
          <a className="link text-ink" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            download my CV
          </a>
        )}
        .
      </p>
    </Section>
  );
}
