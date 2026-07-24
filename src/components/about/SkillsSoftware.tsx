"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { aboutData } from "@/data/about";

const ease = [0.16, 1, 0.3, 1] as const;

interface SkillCardProps {
  label: string;
  index: number;
}

function SkillCard({ label, index }: SkillCardProps) {
  return (
    <Reveal delay={index * 0.05}>
      <motion.article
        className="group relative h-full overflow-hidden rounded-2xl bg-background p-5 md:p-6 ring-1 ring-border shadow-[0_8px_30px_-16px_rgba(26,34,56,0.14)] transition-colors duration-500 hover:ring-foreground/15"
        whileHover={{ y: -6 }}
        transition={{ duration: 0.45, ease }}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-[rgba(221,228,238,0.55)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div
          aria-hidden
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        />
        <p className="relative text-[10px] tracking-[0.28em] uppercase text-muted/70 mb-3 tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="relative text-display text-base md:text-lg font-medium text-foreground leading-snug">
          {label}
        </h3>
      </motion.article>
    </Reveal>
  );
}

function SoftwareCard({ label, index }: SkillCardProps) {
  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        className="group relative overflow-hidden rounded-2xl bg-background px-5 py-4 md:px-6 md:py-5 ring-1 ring-border shadow-[0_8px_30px_-16px_rgba(26,34,56,0.14)] transition-colors duration-500 hover:ring-foreground/15"
        whileHover={{ y: -5, scale: 1.02 }}
        transition={{ duration: 0.45, ease }}
      >
        <div
          aria-hidden
          className="absolute -right-3 -bottom-3 w-16 h-16 rounded-full bg-[rgba(221,228,238,0.6)] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div className="relative flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground/70 shrink-0 transition-transform duration-500 group-hover:scale-125" />
          <p className="text-display text-sm md:text-base font-medium text-foreground">{label}</p>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function SkillsSoftware() {
  return (
    <section className="section-padding bg-surface/50 border-t border-border">
      <div className="container-wide space-y-16 md:space-y-20">
        <div>
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">Expertise</p>
            <h2 className="text-display text-3xl md:text-4xl font-light mb-10 md:mb-12">Skills</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {aboutData.skills.map((skill, i) => (
              <SkillCard key={skill} label={skill} index={i} />
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">Tools</p>
            <h2 className="text-display text-3xl md:text-4xl font-light mb-10 md:mb-12">Software</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 max-w-3xl">
            {aboutData.software.map((item, i) => (
              <SoftwareCard key={item} label={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
