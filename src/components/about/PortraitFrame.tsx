"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PORTRAIT_SRC = "/portrait.jpg";
const ease = [0.16, 1, 0.3, 1] as const;

interface PortraitFrameProps {
  className?: string;
  priority?: boolean;
  reveal?: "mount" | "inView";
}

export function PortraitFrame({
  className,
  priority = false,
  reveal = "inView",
}: PortraitFrameProps) {
  const motionProps =
    reveal === "mount"
      ? {
          initial: { opacity: 0, x: 36, scale: 0.98 },
          animate: { opacity: 1, x: 0, scale: 1 },
          transition: { duration: 1.05, delay: 0.45, ease },
        }
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.95, ease },
        };

  return (
    <motion.div
      className={cn("relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] mx-auto lg:max-w-none lg:ml-auto lg:mr-0", className)}
      {...motionProps}
    >
      <div
        aria-hidden
        className="absolute inset-0 translate-x-3 translate-y-3 md:translate-x-4 md:translate-y-4 rounded-2xl bg-gradient-to-br from-[#dde4ee] via-[#e0e7ff]/90 to-[#d1d9e6]/70"
      />

      <div
        aria-hidden
        className="absolute -inset-6 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(221,228,238,0.5),transparent_70%)] blur-2xl pointer-events-none"
      />

      <div className="relative rounded-2xl overflow-hidden bg-background border border-border/80 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.14)]">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

        <div className="relative px-4 pt-4 pb-4 md:px-5 md:pt-5 md:pb-5">
          <span
            aria-hidden
            className="absolute top-3 left-3 md:top-4 md:left-4 w-5 h-5 border-t border-l border-foreground/15"
          />
          <span
            aria-hidden
            className="absolute top-3 right-3 md:top-4 md:right-4 w-5 h-5 border-t border-r border-foreground/15"
          />
          <span
            aria-hidden
            className="absolute bottom-3 left-3 md:bottom-4 md:left-4 w-5 h-5 border-b border-l border-foreground/15"
          />
          <span
            aria-hidden
            className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-5 h-5 border-b border-r border-foreground/15"
          />

          <div className="relative overflow-hidden rounded-xl bg-white ring-1 ring-border/50">
            <Image
              src={PORTRAIT_SRC}
              alt="Mohammad Mahamid — Graphic and Brand Identity Designer"
              width={900}
              height={1200}
              className="w-full h-auto object-contain"
              sizes="(max-width: 1024px) 85vw, 420px"
              priority={priority}
            />
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-border via-foreground/10 to-border" />
      </div>
    </motion.div>
  );
}
