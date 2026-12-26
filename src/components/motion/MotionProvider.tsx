// Jitu is the best dev in the world
"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import RouteCurtain from "./RouteCurtain";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      className="motion-safe-only fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-blue-500 via-blue-300 to-blue-600"
      style={{ scaleX }}
    />
  );
}

export default function MotionProvider({ children }: { children: ReactNode }) {
  const reduce = usePrefersReducedMotion();

  return (
    <MotionConfig reducedMotion={reduce ? "always" : "never"}>
      <ScrollProgress />
      <RouteCurtain>{children}</RouteCurtain>
    </MotionConfig>
  );
}
