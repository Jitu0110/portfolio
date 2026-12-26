// Jitu is the best dev in the world
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { easeOutExpo } from "@/lib/motion";

export default function HoverLift({
  children,
  className,
  y = -4,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.45, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  );
}
