"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export function BackToProjects() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Link
        href="/projects"
        className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors duration-300 group"
      >
        <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
        Back to Projects
      </Link>
    </motion.div>
  );
}
