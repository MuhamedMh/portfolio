"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ImageViewer } from "@/components/ui/ImageViewer";
import { ProjectImageFrame } from "@/components/projects/ProjectImageFrame";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
  previewOnClick?: boolean;
}

export function ProjectCard({ project, index, previewOnClick = false }: ProjectCardProps) {
  const [viewerOpen, setViewerOpen] = useState(false);

  const imageBlock = (
    <ProjectImageFrame
      src={project.cover}
      alt={project.title}
      variant={previewOnClick ? "preview" : "card"}
      showHoverIcon={previewOnClick ? "zoom" : "link"}
    />
  );

  const metaBlock = (
    <div className="flex items-start justify-between gap-4 mt-6 px-1">
      <div>
        <h3 className="text-display text-xl md:text-2xl font-light mb-1.5 group-hover:text-muted transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-xs tracking-[0.2em] uppercase text-muted">{project.category}</p>
      </div>
      <span className="text-xs tracking-widest text-muted mt-1 tabular-nums">{project.year}</span>
    </div>
  );

  if (previewOnClick) {
    return (
      <Reveal delay={index * 0.08}>
        <div className="group">
          <button
            type="button"
            className="block w-full text-left cursor-zoom-in"
            onClick={() => setViewerOpen(true)}
            aria-label={`Preview ${project.title}`}
          >
            {imageBlock}
          </button>
          {metaBlock}
          <ImageViewer
            images={[project.cover]}
            initialIndex={0}
            isOpen={viewerOpen}
            onClose={() => setViewerOpen(false)}
            title={project.title}
          />
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal delay={index * 0.08}>
      <Link href={`/projects/${project.slug}`} className="group block">
        {imageBlock}
        {metaBlock}
      </Link>
    </Reveal>
  );
}

interface FeaturedProjectsProps {
  projects: Project[];
  showAll?: boolean;
}

export function FeaturedProjects({ projects, showAll = false }: FeaturedProjectsProps) {
  const display = showAll ? projects : projects.slice(0, 10);

  return (
    <section className="section-padding" id="projects">
      <div className="container-wide">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">Selected Work</p>
              <h2 className="text-display text-4xl md:text-5xl font-light">Featured Projects</h2>
            </div>
            {!showAll && (
              <Link
                href="/projects"
                className="text-xs tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors border-b border-foreground/20 pb-1 self-start md:self-auto"
              >
                View All Projects
              </Link>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20">
          {display.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} previewOnClick />
          ))}
        </div>
      </div>
    </section>
  );
}
