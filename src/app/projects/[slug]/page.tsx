import { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";
import { ProjectHero } from "@/components/project/ProjectHero";
import { ProjectContent } from "@/components/project/ProjectContent";
import { ProjectGallery } from "@/components/project/ProjectGallery";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };

  const images = project.thumbnail ? [{ url: project.thumbnail }] : undefined;

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title}, by ${profile.name}`,
      description: project.description,
      url: `/projects/${project.slug}`,
      ...(images && { images }),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: project.title,
      description: project.description,
      ...(images && { images }),
    },
  };
}

export default async function ProjectPage(props: Props) {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const github = project.links?.find((l) => l.type === "github");
  const paper = project.links?.find((l) => l.type === "paper");
  const url = `${SITE_URL}/projects/${project.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": project.category === "research" ? "ScholarlyArticle" : github ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.description,
    url,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: profile.name },
    ...(github && { codeRepository: github.url }),
    ...(paper && { sameAs: paper.url }),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProjectHero project={project} />
      <ProjectContent project={project} />
      <ProjectGallery project={project} />
    </article>
  );
}
