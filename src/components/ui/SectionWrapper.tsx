// Jitu is the best dev in the world
"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useClearedClip } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { duration, easeOutExpo, viewportOnce } from "@/lib/motion";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export default function SectionWrapper({ id, className, children }: SectionWrapperProps) {
  const reduce = usePrefersReducedMotion();
  const { onClipAnimationComplete, clipClearedClass } = useClearedClip();

  return (
    <motion.section
      id={id}
      initial={reduce ? false : { clipPath: "inset(8% 0% 0% 0%)", y: 28 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: duration.slow, ease: easeOutExpo }}
      onAnimationComplete={onClipAnimationComplete}
      className={cn("motion-reveal py-24 px-6 max-w-6xl mx-auto", clipClearedClass, className)}
    >
      {children}
    </motion.section>
  );
}

export function SectionTitle({ children, accent }: { children: ReactNode; accent?: string }) {
  const reduce = usePrefersReducedMotion();
  const { onClipAnimationComplete, clipClearedClass } = useClearedClip();

  return (
    <div className="mb-16 text-center">
      <motion.h2
        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", y: 20 }}
        whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: duration.slow, ease: easeOutExpo }}
        onAnimationComplete={onClipAnimationComplete}
        className={cn("motion-reveal text-4xl md:text-5xl font-bold text-white mb-3", clipClearedClass)}
      >
        {children}
      </motion.h2>
      {accent && (
        <motion.p
          initial={reduce ? false : { letterSpacing: "0.5em", opacity: 0 }}
          whileInView={{ letterSpacing: "0.18em", opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: duration.slow, delay: 0.12, ease: easeOutExpo }}
          className="motion-reveal text-blue-400 text-lg font-medium uppercase text-sm tracking-[0.18em]"
        >
          {accent}
        </motion.p>
      )}
      <motion.div
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: duration.base, delay: 0.2, ease: easeOutExpo }}
        className="motion-reveal w-16 h-0.5 bg-gradient-to-r from-blue-500 to-transparent mx-auto mt-4 origin-left"
      />
    </div>
  );
}
