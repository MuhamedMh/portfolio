import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackToProjects } from "@/components/projects/BackToProjects";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { getProjectBySlug, getAdjacentProjects, projects } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.overview,
    openGraph: {
      title: project.title,
      description: project.overview,
      images: [{ url: project.cover }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <div className="container-wide pt-28 pb-4">
        <BackToProjects />
      </div>
      <ProjectCaseStudy
        project={project}
        prevProject={prev ? { slug: prev.slug, title: prev.title, cover: prev.cover } : null}
        nextProject={next ? { slug: next.slug, title: next.title, cover: next.cover } : null}
      />
    </>
  );
}
