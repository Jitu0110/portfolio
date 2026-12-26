// Jitu is the best dev in the world
"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { ReactNode, useState } from "react";
import { duration, easeOutExpo, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function useClearedClip() {
  const [cleared, setCleared] = useState(false);
  return {
    onClipAnimationComplete: () => setCleared(true),
    clipClearedClass: cleared ? "clip-cleared" : undefined,
  };
}

type RevealKind = "clip-up" | "clip-left" | "clip-inset" | "rise" | "mask";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  kind?: RevealKind;
  delay?: number;
  className?: string;
  once?: boolean;
}

const hiddenFor = (kind: RevealKind) => {
  switch (kind) {
    case "clip-up":
      return { clipPath: "inset(100% 0% 0% 0%)", y: 28 };
    case "clip-left":
      return { clipPath: "inset(0% 100% 0% 0%)", x: -18 };
    case "clip-inset":
      return { clipPath: "inset(14% 10% 14% 10%)", scale: 1.06 };
    case "mask":
      return { clipPath: "inset(0% 0% 100% 0%)" };
    case "rise":
    default:
      return { y: 36, filter: "blur(10px)", opacity: 0 };
  }
};

const shownFor = (kind: RevealKind) => {
  switch (kind) {
    case "clip-up":
      return { clipPath: "inset(0% 0% 0% 0%)", y: 0 };
    case "clip-left":
      return { clipPath: "inset(0% 0% 0% 0%)", x: 0 };
    case "clip-inset":
      return { clipPath: "inset(0% 0% 0% 0%)", scale: 1 };
    case "mask":
      return { clipPath: "inset(0% 0% 0% 0%)" };
    case "rise":
    default:
      return { y: 0, filter: "blur(0px)", opacity: 1 };
  }
};

export default function Reveal({
  children,
  kind = "clip-up",
  delay = 0,
  className,
  once = true,
  ...rest
}: RevealProps) {
  const { onClipAnimationComplete, clipClearedClass } = useClearedClip();

  return (
    <motion.div
      className={cn("motion-reveal", clipClearedClass, className)}
      initial={hiddenFor(kind)}
      whileInView={shownFor(kind)}
      viewport={{ ...viewportOnce, once }}
      transition={{ duration: duration.slow, delay, ease: easeOutExpo }}
      {...rest}
      onAnimationComplete={onClipAnimationComplete}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { onClipAnimationComplete, clipClearedClass } = useClearedClip();

  return (
    <motion.div
      className={cn("motion-reveal", clipClearedClass, className)}
      onAnimationComplete={onClipAnimationComplete}
      variants={{
        hidden: { clipPath: "inset(0% 0% 100% 0%)", y: 18 },
        show: {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          transition: { duration: duration.base, ease: easeOutExpo },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
