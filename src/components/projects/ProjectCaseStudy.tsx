"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ClickableImage } from "@/components/ui/ImageViewer";
import { Reveal } from "@/components/ui/Reveal";
import type { Project, CaseStudySection } from "@/types/project";
import { getAllProjectImages } from "@/data/projects";

interface ProjectCaseStudyProps {
  project: Project;
  nextProject: { slug: string; title: string; cover: string } | null;
  prevProject: { slug: string; title: string; cover: string } | null;
}

function getImageIndex(allImages: string[], src: string) {
  return allImages.indexOf(src);
}

function OverviewSection({ project }: { project: Project }) {
  return (
    <section className="section-padding border-t border-border">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-6">Overview</p>
            <h2 className="text-display text-3xl md:text-4xl font-light leading-tight mb-8">
              {project.title}
            </h2>
            <div className="space-y-1 text-sm text-muted mb-8">
              <p><span className="text-foreground/60">Client</span> — {project.client}</p>
              <p><span className="text-foreground/60">Year</span> — {project.year}</p>
              <p><span className="text-foreground/60">Category</span> — {project.category}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.services.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 text-xs tracking-wider uppercase border border-border text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.15}>
            <p className="text-editorial text-lg text-muted leading-relaxed mb-10">
              {project.overview}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-xs tracking-[0.25em] uppercase mb-4">Challenge</h3>
                <p className="text-editorial text-muted leading-relaxed">{project.challenge}</p>
              </div>
              <div>
                <h3 className="text-xs tracking-[0.25em] uppercase mb-4">Solution</h3>
                <p className="text-editorial text-muted leading-relaxed">{project.solution}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TypographySection({ project }: { project: Project }) {
  return (
    <section className="section-padding bg-surface/50">
      <div className="container-wide">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-8">Typography</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {project.typography.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <p className="text-display text-5xl md:text-6xl font-light mb-4">{t.name}</p>
              <p className="text-xs tracking-[0.2em] uppercase text-muted">{t.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ColorsSection({ project }: { project: Project }) {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-10">Color Palette</p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {project.colors.map((c, i) => (
            <Reveal key={c.hex} delay={i * 0.08}>
              <div className="group">
                <div
                  className="aspect-square mb-4 border border-border transition-transform duration-500 group-hover:scale-[0.98]"
                  style={{ backgroundColor: c.hex }}
                />
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted tracking-wider uppercase">{c.hex}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TextBlockSection({ title, content }: { title: string; content: string }) {
  return (
    <section className="section-padding">
      <div className="container-narrow text-center">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-6">{title}</p>
          <p className="text-display text-2xl md:text-3xl font-light leading-relaxed text-muted">
            {content}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function SectionRenderer({
  section,
  project,
  allImages,
}: {
  section: CaseStudySection;
  project: Project;
  allImages: string[];
}) {
  switch (section.type) {
    case "hero":
      return (
        <section className="relative w-full">
          <Reveal>
            <ClickableImage
              src={section.image}
              alt={`${project.title} hero`}
              allImages={allImages}
              imageIndex={getImageIndex(allImages, section.image)}
              className="w-full"
              aspectRatio="16/9"
              sizes="100vw"
              priority
            />
          </Reveal>
        </section>
      );

    case "overview":
      return <OverviewSection project={project} />;

    case "full":
      return (
        <section className="section-padding pt-0">
          <div className="container-wide">
            <Reveal>
              <ClickableImage
                src={section.image}
                alt={section.caption ?? project.title}
                allImages={allImages}
                imageIndex={getImageIndex(allImages, section.image)}
                sizes="100vw"
              />
              {section.caption && (
                <p className="text-xs tracking-[0.2em] uppercase text-muted mt-4 text-center">
                  {section.caption}
                </p>
              )}
            </Reveal>
          </div>
        </section>
      );

    case "two-col":
      return (
        <section className="section-padding pt-0">
          <div className="container-wide grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.images.map((img, i) => (
              <Reveal key={`${img}-${i}`} delay={i * 0.1}>
                <ClickableImage
                  src={img}
                  alt={`${project.title} ${i + 1}`}
                  allImages={allImages}
                  imageIndex={getImageIndex(allImages, img)}
                  sizes="50vw"
                />
              </Reveal>
            ))}
          </div>
        </section>
      );

    case "three-col":
      return (
        <section className="section-padding pt-0">
          <div className="container-wide grid grid-cols-1 md:grid-cols-3 gap-4">
            {section.images.map((img, i) => (
              <Reveal key={`${img}-${i}`} delay={i * 0.08}>
                <ClickableImage
                  src={img}
                  alt={`${project.title} ${i + 1}`}
                  allImages={allImages}
                  imageIndex={getImageIndex(allImages, img)}
                  aspectRatio="3/4"
                  sizes="33vw"
                />
              </Reveal>
            ))}
          </div>
        </section>
      );

    case "portrait":
      return (
        <section className="section-padding pt-0">
          <div className="container-wide max-w-lg mx-auto">
            <Reveal>
              <ClickableImage
                src={section.image}
                alt={`${project.title} portrait`}
                allImages={allImages}
                imageIndex={getImageIndex(allImages, section.image)}
                aspectRatio="3/4"
                sizes="600px"
              />
            </Reveal>
          </div>
        </section>
      );

    case "landscape":
      return (
        <section className="py-8">
          <div className="container-wide">
            <Reveal>
              <ClickableImage
                src={section.image}
                alt={`${project.title} landscape`}
                allImages={allImages}
                imageIndex={getImageIndex(allImages, section.image)}
                aspectRatio="21/9"
                sizes="100vw"
              />
            </Reveal>
          </div>
        </section>
      );

    case "typography":
      return <TypographySection project={project} />;

    case "colors":
      return <ColorsSection project={project} />;

    case "text":
      return <TextBlockSection title={section.title} content={section.content} />;

    case "applications":
      return (
        <section className="section-padding">
          <div className="container-wide">
            <Reveal>
              <p className="text-xs tracking-[0.3em] uppercase text-muted mb-8">Applications</p>
              <ClickableImage
                src={section.image}
                alt={`${project.title} applications`}
                allImages={allImages}
                imageIndex={getImageIndex(allImages, section.image)}
                sizes="100vw"
              />
            </Reveal>
          </div>
        </section>
      );

    case "masonry":
      return (
        <section className="section-padding pt-0">
          <div className="container-wide columns-1 md:columns-2 gap-4 space-y-4">
            {section.images.map((img, i) => (
              <Reveal key={`${img}-${i}`} delay={i * 0.08} className="break-inside-avoid">
                <ClickableImage
                  src={img}
                  alt={`${project.title} ${i + 1}`}
                  allImages={allImages}
                  imageIndex={getImageIndex(allImages, img)}
                  aspectRatio={i % 2 === 0 ? "4/5" : "16/10"}
                  sizes="50vw"
                />
              </Reveal>
            ))}
          </div>
        </section>
      );

    default:
      return null;
  }
}

export function ProjectCaseStudy({ project, nextProject, prevProject }: ProjectCaseStudyProps) {
  const allImages = getAllProjectImages(project);

  return (
    <article>
      {/* Project header */}
      <section className="pt-32 pb-16">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">
              {project.category} — {project.year}
            </p>
            <h1 className="text-display text-5xl md:text-7xl font-light">{project.title}</h1>
          </motion.div>
        </div>
      </section>

      {project.sections.map((section, i) => (
        <SectionRenderer
          key={`${section.type}-${i}`}
          section={section}
          project={project}
          allImages={allImages}
        />
      ))}

      {/* Next / Prev navigation */}
      <section className="section-padding border-t border-border">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 gap-8">
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}`} className="group">
              <motion.div whileHover={{ x: -4 }} transition={{ duration: 0.3 }}>
                <p className="text-xs tracking-[0.2em] uppercase text-muted mb-3 flex items-center gap-2">
                  <ArrowLeft size={12} /> Previous
                </p>
                <p className="text-display text-2xl font-light group-hover:text-muted transition-colors">
                  {prevProject.title}
                </p>
              </motion.div>
            </Link>
          ) : (
            <div />
          )}
          {nextProject && (
            <Link href={`/projects/${nextProject.slug}`} className="group md:text-right">
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.3 }}>
                <p className="text-xs tracking-[0.2em] uppercase text-muted mb-3 flex items-center gap-2 md:justify-end">
                  Next <ArrowRight size={12} />
                </p>
                <p className="text-display text-2xl font-light group-hover:text-muted transition-colors">
                  {nextProject.title}
                </p>
              </motion.div>
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
