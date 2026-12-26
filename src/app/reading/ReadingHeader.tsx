// Jitu is the best dev in the world
"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import SplitText from "@/components/motion/SplitText";
import { duration, easeOutExpo } from "@/lib/motion";

export default function ReadingHeader() {
  const reduce = usePrefersReducedMotion();

  return (
    <div className="mb-12">
      <motion.p
        initial={reduce ? false : { letterSpacing: "0.6em", opacity: 0 }}
        animate={{ letterSpacing: "0.3em", opacity: 1 }}
        transition={{ duration: duration.slow, ease: easeOutExpo }}
        className="text-blue-400 text-sm font-mono uppercase mb-3"
      >
        Bookshelf
      </motion.p>
      <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
        <SplitText text="Papers & Blogs I'm Reading" by="word" delay={0.12} />
      </h1>
      <motion.p
        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", y: 12 }}
        animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
        transition={{ duration: duration.base, delay: 0.42, ease: easeOutExpo }}
        className="text-white/40 leading-relaxed"
      >
        Things I&apos;ve found worth the time — mostly AI, agents, and cloud engineering.
        Newest additions at the bottom.
      </motion.p>
      <motion.div
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: duration.base, delay: 0.55, ease: easeOutExpo }}
        className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-transparent mt-6 origin-left"
      />
    </div>
  );
}
