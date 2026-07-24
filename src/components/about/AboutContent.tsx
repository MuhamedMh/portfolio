"use client";

import { Reveal } from "@/components/ui/Reveal";
import { PortraitFrame } from "@/components/about/PortraitFrame";
import { TravelJourney } from "@/components/about/TravelJourney";
import { SkillsSoftware } from "@/components/about/SkillsSoftware";
import { aboutData } from "@/data/about";

export function AboutContent() {
  return (
    <div>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[min(55vw,520px)] h-[min(70vh,640px)] pointer-events-none section-glow"
        />

        <div className="container-wide relative">
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">About</p>
            <h1 className="text-display text-5xl md:text-7xl font-light mb-12 lg:mb-16">
              Mohammad Mahamid
            </h1>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="max-w-3xl space-y-6">
                  {aboutData.bio.split("\n\n").map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="text-editorial text-lg text-muted leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                  <blockquote className="border-l-2 border-foreground/30 pl-6 pt-2">
                    <p className="text-display text-xl md:text-2xl font-light italic text-muted leading-relaxed">
                      &ldquo;{aboutData.philosophy}&rdquo;
                    </p>
                  </blockquote>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <PortraitFrame />
            </div>
          </div>
        </div>
      </section>

      <TravelJourney />

      <SkillsSoftware />
    </div>
  );
}
