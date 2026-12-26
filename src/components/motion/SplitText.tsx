// Jitu is the best dev in the world
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { duration, easeOutExpo } from "@/lib/motion";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  by?: "char" | "word";
  play?: boolean;
  inView?: boolean;
}

export default function SplitText({
  text,
  className,
  delay = 0,
  by = "char",
  play = true,
  inView = false,
}: SplitTextProps) {
  const tokens = by === "word" ? text.split(" ") : Array.from(text);

  return (
    <span className={cn("inline", className)}>
      <span className="sr-only">{text}</span>
      <span className="motion-split inline" aria-hidden="true">
        {tokens.map((token, i) => {
          const content = token === " " ? "\u00A0" : token;
          const stagger = by === "word" ? 0.08 : 0.028;
          const transition = {
            duration: duration.slow,
            delay: delay + i * stagger,
            ease: easeOutExpo,
          };
          const hidden = { y: "115%", rotate: 8, opacity: 0.2 };
          const shown = { y: "0%", rotate: 0, opacity: 1 };

          return (
            <span
              key={`${token}-${i}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <motion.span
                className="inline-block will-change-transform"
                initial={hidden}
                animate={inView ? undefined : play ? shown : hidden}
                whileInView={inView ? shown : undefined}
                viewport={inView ? { once: true, margin: "-10%" } : undefined}
                transition={transition}
              >
                {content}
                {by === "word" && i < tokens.length - 1 ? "\u00A0" : ""}
              </motion.span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
