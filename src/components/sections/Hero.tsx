// Jitu is the best dev in the world
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import SplitText from "@/components/motion/SplitText";
import { duration, easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useClearedClip } from "@/components/motion/Reveal";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const vasishtaClip = useClearedClip();
  const subtitleClip = useClearedClip();
  const blurbClip = useClearedClip();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.18]);
  const orbLeftY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const orbRightY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const paint = (advance: boolean) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    let animId = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      paint(false);
    } else {
      const draw = () => {
        paint(true);
        animId = requestAnimationFrame(draw);
      };
      draw();
    }

    const handleResize = () => {
      resize();
      if (reduceMotion) paint(false);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-black pt-36 pb-16 min-h-[88vh] flex items-center">
      <motion.canvas
        ref={canvasRef}
        style={{ y: canvasY }}
        className="absolute inset-0 pointer-events-none"
      />

      <motion.div
        style={{ y: orbLeftY }}
        className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        style={{ y: orbRightY }}
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-800/10 rounded-full blur-3xl pointer-events-none"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto w-full"
      >
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: duration.slow, ease: easeOutExpo }}
          className="motion-reveal mx-auto mb-8 h-px w-24 origin-center bg-gradient-to-r from-transparent via-blue-400 to-transparent"
        />

        <h1 className="text-5xl md:text-8xl font-black text-white mb-4 leading-none tracking-tight">
          <SplitText text="Jitendra" delay={0.12} />
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className={`motion-reveal inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 ${vasishtaClip.clipClearedClass ?? ""}`}
              initial={reduce ? false : { y: "110%", clipPath: "inset(0 0 100% 0)" }}
              animate={{ y: "0%", clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: duration.slow, delay: 0.42, ease: easeOutExpo }}
              onAnimationComplete={vasishtaClip.onClipAnimationComplete}
            >
              {" "}Vasishta
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { clipPath: "inset(0 50% 0 50%)", letterSpacing: "0.4em", opacity: 0 }}
          animate={{ clipPath: "inset(0 0% 0 0%)", letterSpacing: "0.04em", opacity: 1 }}
          transition={{ duration: duration.slow, delay: 0.62, ease: easeOutExpo }}
          onAnimationComplete={subtitleClip.onClipAnimationComplete}
          className={`motion-reveal text-xl md:text-2xl text-white/60 font-light mb-3 tracking-[0.04em] ${subtitleClip.clipClearedClass ?? ""}`}
        >
          Software Engineer &nbsp;·&nbsp; Full Stack Developer
        </motion.p>

        <motion.p
          initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", y: 16 }}
          animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
          transition={{ duration: duration.base, delay: 0.82, ease: easeOutExpo }}
          onAnimationComplete={blurbClip.onClipAnimationComplete}
          className={`motion-reveal text-base md:text-lg text-white/40 max-w-2xl mx-auto leading-relaxed ${blurbClip.clipClearedClass ?? ""}`}
        >
          I build scalable software, AI-powered products, and interactive web experiences.
        </motion.p>

        <motion.p
          initial={reduce ? false : { opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.28em" }}
          transition={{ duration: duration.slow, delay: 1.02, ease: easeOutExpo }}
          className="motion-reveal text-sm text-white/25 mt-3 uppercase tracking-[0.28em]"
        >
          Seattle, Washington
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.8 }}
          className="motion-reveal mt-14 flex flex-col items-center gap-2 text-white/25"
        >
          <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
          <motion.span
            aria-hidden="true"
            className="block h-10 w-px origin-top bg-gradient-to-b from-blue-400/80 to-transparent"
            animate={reduce ? { scaleY: 1, opacity: 0.7 } : { scaleY: [0.35, 1, 0.35], opacity: [0.3, 1, 0.3] }}
            transition={reduce ? { duration: 0 } : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
