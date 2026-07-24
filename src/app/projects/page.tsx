import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Featured brand identity, packaging, and design projects by Mohammad Mahamid.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-wide mb-16">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">Portfolio</p>
          <h1 className="text-display text-5xl md:text-7xl font-light">Projects</h1>
        </Reveal>
      </div>
      <div className="container-wide">
        <ProjectsGrid projects={projects} />
      </div>
    </div>
  );
}
