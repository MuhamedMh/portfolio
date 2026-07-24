"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function ProjectLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <Image src="/logo.png" alt="Loading" width={64} height={64} className="object-contain" unoptimized />
        </motion.div>
      </motion.div>
    </div>
  );
}
