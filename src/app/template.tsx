"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_EDITORIAL } from "@/components/ui/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = Boolean(useReducedMotion());
  // Opacity-only avoids adding a transform containing block that would break position: sticky.
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
