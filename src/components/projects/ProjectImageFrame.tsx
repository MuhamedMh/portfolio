"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectImageFrameProps {
  src: string;
  alt: string;
  variant?: "card" | "preview";
  showHoverIcon?: "zoom" | "link";
  className?: string;
}

export function ProjectImageFrame({
  src,
  alt,
  variant = "card",
  showHoverIcon,
  className,
}: ProjectImageFrameProps) {
  return (
    <div
      className={cn(
        "relative",
        variant === "preview" && "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5",
        className
      )}
    >
      {/* Ambient glow on hover */}
      <div
        aria-hidden
        className="absolute -inset-3 md:-inset-4 rounded-sm bg-accent/0 group-hover:bg-accent/[0.06] blur-2xl transition-all duration-700 pointer-events-none"
      />

      {/* Luxury frame */}
      <div
        className={cn(
          "relative overflow-hidden",
          "bg-surface",
          "shadow-[0_8px_32px_-8px_rgba(26,34,56,0.1)]",
          "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "group-hover:shadow-[0_24px_64px_-16px_rgba(26,34,56,0.14)]"
        )}
      >
        {/* Top accent bar */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

        {/* Mat layer */}
        <div className="relative px-3 pt-3 pb-3 md:px-5 md:pt-5 md:pb-4 lg:px-6 lg:pt-6 lg:pb-5">
          {/* Corner marks — gallery style */}
          <span aria-hidden className="absolute top-2 left-2 md:top-3 md:left-3 w-4 h-4 border-t border-l border-foreground/15" />
          <span aria-hidden className="absolute top-2 right-2 md:top-3 md:right-3 w-4 h-4 border-t border-r border-foreground/15" />
          <span aria-hidden className="absolute bottom-2 left-2 md:bottom-3 md:left-3 w-4 h-4 border-b border-l border-foreground/15" />
          <span aria-hidden className="absolute bottom-2 right-2 md:bottom-3 md:right-3 w-4 h-4 border-b border-r border-foreground/15" />

          {/* Image vessel */}
          <div
            className={cn(
              "relative overflow-hidden",
              "bg-background",
              "ring-1 ring-border",
              "shadow-[inset_0_1px_0_rgba(26,34,56,0.04)]"
            )}
          >
            <div className="relative flex items-center justify-center p-2 md:p-3 lg:p-4">
              <Image
                src={src}
                alt={alt}
                width={1800}
                height={2200}
                className={cn(
                  "w-full h-auto object-contain",
                  "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  "group-hover:scale-[1.012]"
                )}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={variant === "preview"}
              />
            </div>

            {/* Subtle hover veil */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.03] transition-colors duration-500 pointer-events-none" />
          </div>
        </div>

        {/* Bottom accent bar */}
        <div className="h-px w-full bg-gradient-to-r from-border via-foreground/10 to-border" />
      </div>

      {/* Floating action badge */}
      {showHoverIcon && (
        <motion.div
          className={cn(
            "absolute -bottom-3 right-4 md:right-6 z-10",
            "flex items-center gap-2 px-4 py-2.5",
            "bg-foreground text-background",
            "text-[10px] tracking-[0.22em] uppercase font-medium",
            "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0",
            "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)]"
          )}
          whileHover={{ scale: 1.03 }}
        >
          {showHoverIcon === "zoom" ? (
            <>
              <ZoomIn size={13} strokeWidth={1.5} />
              View
            </>
          ) : (
            <>
              <ArrowUpRight size={13} strokeWidth={1.5} />
              Open
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
