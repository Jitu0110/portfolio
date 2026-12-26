// Jitu is the best dev in the world
"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { readings } from "@/lib/readings";
import { duration, easeOutExpo } from "@/lib/motion";

export default function ReadingList() {
  const reduce = usePrefersReducedMotion();

  return (
    <motion.ol
      className="space-y-3"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: 0.45 } },
      }}
    >
      {readings.map((item, i) => (
        <motion.li
          key={item.url}
          variants={{
            hidden: reduce
              ? { opacity: 1 }
              : { clipPath: "inset(0 100% 0 0)", y: 16 },
            show: {
              clipPath: "inset(0 0% 0 0)",
              y: 0,
              transition: { duration: duration.slow, ease: easeOutExpo },
            },
          }}
        >
          <motion.a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduce ? undefined : { y: -4, scale: 1.01 }}
            whileTap={reduce ? undefined : { scale: 0.995 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
            className="group flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-colors duration-300"
          >
            <motion.span
              className="text-white/20 font-mono text-sm pt-0.5 w-6 shrink-0 text-right"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.1, duration: duration.base, ease: easeOutExpo }}
            >
              {String(i + 1).padStart(2, "0")}
            </motion.span>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h2 className="text-white font-semibold group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h2>
                <span
                  className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    item.type === "Paper"
                      ? "text-red-300 border-red-500/30 bg-red-500/5"
                      : "text-blue-300 border-blue-500/30 bg-blue-500/5"
                  }`}
                >
                  {item.type}
                </span>
              </div>
              <p className="text-white/40 text-sm">
                {item.source}
                {item.note && <span className="text-white/30"> — {item.note}</span>}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-white/30 text-xs font-mono whitespace-nowrap">{item.date}</p>
              <motion.span
                className="inline-block text-white/20 group-hover:text-blue-400 text-sm"
                whileHover={reduce ? undefined : { x: 3, y: -3 }}
              >
                ↗
              </motion.span>
            </div>
          </motion.a>
        </motion.li>
      ))}
    </motion.ol>
  );
}
