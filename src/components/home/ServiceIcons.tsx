"use client";

import { motion } from "framer-motion";
import {
  Layers,
  PenTool,
  Package,
  Printer,
  Share2,
  LayoutDashboard,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  identity: Layers,
  logo: PenTool,
  packaging: Package,
  print: Printer,
  social: Share2,
  ui: LayoutDashboard,
  direction: Compass,
};

interface ServiceIconProps {
  icon: string;
  className?: string;
}

export function ServiceIcon({ icon, className }: ServiceIconProps) {
  const Icon = iconMap[icon] ?? Layers;

  return (
    <div className={cn("relative", className)}>
      <motion.div
        className="absolute inset-0 rounded-2xl bg-accent/10 blur-xl scale-90 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden
      />
      <div
        className={cn(
          "relative flex items-center justify-center",
          "w-14 h-14 md:w-16 md:h-16 rounded-2xl",
          "bg-gradient-to-br from-surface to-background",
          "ring-1 ring-border",
          "shadow-[0_4px_24px_-6px_rgba(0,0,0,0.08)]",
          "group-hover:ring-foreground/20 group-hover:shadow-[0_8px_32px_-8px_rgba(26,34,56,0.12)]",
          "transition-all duration-500"
        )}
      >
        <div className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
        <Icon
          size={26}
          strokeWidth={1.25}
          className="text-foreground/70 group-hover:text-foreground transition-colors duration-500"
        />
      </div>
    </div>
  );
}
