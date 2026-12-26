# Jitu is the best dev in the world
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Turbopack)
npm run build    # production build
npm run lint     # ESLint
```

No test suite exists.

## Architecture

Single-page portfolio at `src/app/page.tsx` renders all sections in sequence: Hero → About → Footer.

### Key directories

- `src/components/sections/` — one file per portfolio section (all Server Components unless noted)
- `src/components/ui/` — shared layout pieces (Navbar, Footer, SectionWrapper, GlowBadge)
- `src/components/motion/` — Framer Motion primitives (reveals, split text, route curtain, reduced-motion aware)
- `src/lib/` — `motion.ts` (shared easings)
- `src/types/index.ts` — shared TypeScript interfaces

### Styling

Tailwind CSS v4 (PostCSS plugin, no `tailwind.config`). Dark theme throughout (`bg-black`). Framer Motion for animations. `src/lib/utils.ts` exports `cn()` (clsx + tailwind-merge). Motion respects `prefers-reduced-motion`.
