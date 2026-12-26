// Jitu is the best dev in the world
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { duration, easeInOutCinematic } from "@/lib/motion";

type TransitionContextValue = {
  navigate: (href: string) => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function useRouteTransition() {
  return useContext(TransitionContext);
}

export default function RouteCurtain({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = usePrefersReducedMotion();
  const pending = useRef<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");

  const navigate = useCallback(
    (href: string) => {
      if (reduce) {
        router.push(href);
        return;
      }
      pending.current = href;
      setPhase("cover");
    },
    [reduce, router]
  );

  useEffect(() => {
    if (phase !== "cover") return;
    const go = window.setTimeout(() => {
      if (pending.current) router.push(pending.current);
    }, duration.curtain * 460);
    const failsafe = window.setTimeout(() => {
      pending.current = null;
      setPhase("reveal");
    }, 1800);
    return () => {
      window.clearTimeout(go);
      window.clearTimeout(failsafe);
    };
  }, [phase, router]);

  useEffect(() => {
    if (phase !== "cover" || !pending.current) return;
    const target = pending.current.split("#")[0] || "/";
    if (pathname === target) {
      pending.current = null;
      setPhase("reveal");
    }
  }, [pathname, phase]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const done = window.setTimeout(() => setPhase("idle"), duration.curtain * 540);
    return () => window.clearTimeout(done);
  }, [phase]);

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {phase !== "idle" && !reduce && (
          <motion.div className="fixed inset-0 z-[80] overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-[#04060d]"
              initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
              animate={
                phase === "cover"
                  ? { clipPath: "inset(0% 0% 0% 0%)" }
                  : { clipPath: "inset(100% 0% 0% 0%)" }
              }
              transition={{ duration: duration.curtain * 0.5, ease: easeInOutCinematic }}
            />
            <motion.div
              className="absolute left-8 right-8 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"
              initial={{ top: "100%", opacity: 0 }}
              animate={
                phase === "cover"
                  ? { top: "0%", opacity: 1 }
                  : { top: "0%", opacity: 0 }
              }
              transition={{ duration: duration.curtain * 0.5, ease: easeInOutCinematic }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
