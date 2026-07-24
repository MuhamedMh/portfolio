"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { PortraitFrame } from "@/components/about/PortraitFrame";
import { contactInfo } from "@/data/services";

const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_72%_18%,rgba(221,228,238,0.5),transparent_62%)]" />
        <div className="absolute inset-0 hero-grain opacity-30" />
      </div>

      <div className="container-wide relative z-10 min-h-screen flex flex-col pt-28 md:pt-32 pb-12 md:pb-16">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center py-8 md:py-10 lg:py-12">
          {/* Left — copy */}
          <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6">
            <motion.div
              className="inline-flex items-center gap-2.5 w-fit px-4 py-2.5 rounded-full bg-background/75 backdrop-blur-sm border border-border shadow-[0_8px_32px_-12px_rgba(0,0,0,0.08)]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.45)]" />
              <span className="text-[10px] tracking-[0.18em] uppercase text-muted">
                Available for new projects
              </span>
            </motion.div>

            <motion.p
              className="text-serif-display italic text-[clamp(2.5rem,7.5vw,5.75rem)] leading-[0.95] text-foreground/90"
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.35, ease }}
            >
              Hey, there
            </motion.p>

            <motion.h1
              className="text-display text-[clamp(2.25rem,6.5vw,5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-foreground"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.5, ease }}
            >
              I AM
              <br />
              MOHAMMAD
            </motion.h1>

            <motion.div
              className="flex flex-col gap-5 md:gap-6 pt-1"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease }}
            >
              <p className="text-xs tracking-[0.28em] uppercase text-muted">
                Graphic & Brand Designer
              </p>
              <p className="text-sm md:text-base text-muted leading-relaxed max-w-md">
                Brand identity, packaging, and print — the kind of design you see on a shelf,
                in a feed, or in someone&apos;s hand.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Button href="/projects" variant="primary" size="md">
                  View Projects
                </Button>
                <Button href={contactInfo.social.whatsapp} variant="secondary" size="md" className="gap-2">
                  <WhatsAppIcon size={14} /> WhatsApp
                </Button>
                <Button href="/#contact" variant="ghost" size="md">
                  Contact Me
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right — portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:pr-6 xl:pr-10 2xl:pr-14">
            <PortraitFrame
              reveal="mount"
              priority
              className="lg:mr-auto lg:ml-4 xl:ml-8 lg:translate-x-0"
            />
          </div>
        </div>

        <motion.div
          className="flex items-center justify-between border-t border-border/60 pt-6 md:pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p className="text-[10px] tracking-[0.25em] uppercase text-muted/80 hidden sm:block">
            Portfolio — {new Date().getFullYear()}
          </p>
          <div className="flex flex-col items-center gap-2 mx-auto sm:mx-0 sm:ml-auto">
            <span className="text-[9px] tracking-[0.35em] uppercase text-muted/70">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="w-px h-8 bg-foreground/20"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
