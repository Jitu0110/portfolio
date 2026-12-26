// Jitu is the best dev in the world
"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useRouteTransition } from "@/components/motion/RouteCurtain";
import { duration, easeOutExpo } from "@/lib/motion";

const sectionLinks: { label: string; id: string }[] = [];

function NavItem({
  href,
  children,
  active,
  onClick,
}: {
  href: string;
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const reduce = usePrefersReducedMotion();
  const transition = useRouteTransition();

  return (
    <Link
      href={href}
      onClick={onClick}
      onNavigate={(e) => {
        if (!transition || reduce) return;
        if (href === window.location.pathname) return;
        e.preventDefault();
        transition.navigate(href);
      }}
      className={`relative text-sm font-medium transition-colors duration-200 ${
        active ? "text-white" : "text-white/50 hover:text-white"
      }`}
    >
      <motion.span
        className="inline-block"
        whileHover={reduce ? undefined : { y: -1 }}
        transition={{ duration: 0.35, ease: easeOutExpo }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="absolute left-0 right-0 -bottom-1 h-px origin-left bg-blue-400"
        initial={false}
        animate={{ scaleX: active ? 1 : 0, opacity: active ? 1 : 0.0 }}
        whileHover={reduce ? undefined : { scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: easeOutExpo }}
      />
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const reduce = usePrefersReducedMotion();
  const transition = useRouteTransition();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    if (onHome) {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
    setMobileOpen(false);
  };

  const goHome = (e: React.MouseEvent) => {
    if (onHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      return;
    }
  };

  return (
    <motion.nav
      initial={reduce ? false : { y: -28, clipPath: "inset(0 0 100% 0)" }}
      animate={{ y: 0, clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: duration.slow, ease: easeOutExpo }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/5" : ""
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          onClick={goHome}
          onNavigate={(e) => {
            if (onHome) return;
            if (!transition || reduce) return;
            e.preventDefault();
            transition.navigate("/");
          }}
          className="text-white font-bold text-lg tracking-tight hover:text-blue-400 transition-colors"
        >
          <motion.span
            className="inline-block"
            whileHover={reduce ? undefined : { letterSpacing: "0.08em" }}
            transition={{ duration: 0.45, ease: easeOutExpo }}
          >
            JV<span className="text-blue-500">.</span>
          </motion.span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {sectionLinks.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              onClick={(e) => handleSectionClick(e, link.id)}
              className="text-white/50 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <NavItem href="/reading" active={pathname === "/reading"}>
            Reading
          </NavItem>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 hover:text-white text-sm font-medium transition-colors duration-200"
          >
            Résumé
          </a>
          <motion.a
            href="mailto:jituvasishta0110@gmail.com"
            whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
            className="px-4 py-2 border border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400 rounded-lg text-sm font-medium transition-all duration-200"
          >
            Contact
          </motion.a>
        </div>

        <button
          className="md:hidden text-white/70 hover:text-white p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 space-y-1.5">
            <motion.span
              className="block h-0.5 bg-current origin-center"
              animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
            />
            <motion.span
              className="block h-0.5 bg-current"
              animate={mobileOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.28, ease: easeOutExpo }}
            />
            <motion.span
              className="block h-0.5 bg-current origin-center"
              animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easeOutExpo }}
            className="md:hidden bg-black/95 border-t border-white/5 overflow-hidden"
          >
            <motion.div
              className="px-6 py-4 space-y-4"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: reduce ? 0 : 0.07 } },
              }}
            >
              {sectionLinks.map((link) => (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={(e) => handleSectionClick(e, link.id)}
                  className="block w-full text-left text-white/60 hover:text-white text-sm font-medium py-1 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <motion.div
                variants={{
                  hidden: reduce ? { opacity: 1 } : { clipPath: "inset(0 100% 0 0)", x: -8 },
                  show: { clipPath: "inset(0 0% 0 0)", x: 0 },
                }}
              >
                <Link
                  href="/reading"
                  onClick={() => setMobileOpen(false)}
                  onNavigate={(e) => {
                    setMobileOpen(false);
                    if (!transition || reduce) return;
                    if (pathname === "/reading") return;
                    e.preventDefault();
                    transition.navigate("/reading");
                  }}
                  className="block w-full text-left text-white/60 hover:text-white text-sm font-medium py-1 transition-colors"
                >
                  Reading
                </Link>
              </motion.div>
              <motion.a
                variants={{
                  hidden: reduce ? { opacity: 1 } : { clipPath: "inset(0 100% 0 0)", x: -8 },
                  show: { clipPath: "inset(0 0% 0 0)", x: 0 },
                }}
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-left text-white/60 hover:text-white text-sm font-medium py-1 transition-colors"
              >
                Résumé
              </motion.a>
              <motion.a
                variants={{
                  hidden: reduce ? { opacity: 1 } : { clipPath: "inset(0 100% 0 0)", x: -8 },
                  show: { clipPath: "inset(0 0% 0 0)", x: 0 },
                }}
                href="mailto:jituvasishta0110@gmail.com"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-left text-blue-400 hover:text-blue-300 text-sm font-medium py-1 transition-colors"
              >
                Contact
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
