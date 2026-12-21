---
name: frontend-portfolio-dev
description: >-
  Builds and refines the UI/UX portfolio website with semantic HTML, responsive
  layouts, optimised case study visuals, and reliable desktop and mobile PDF
  viewing. Use when scaffolding, coding, styling, or updating portfolio pages
  and components.
---

# Frontend Portfolio Development

Follow these engineering standards when building or modifying the portfolio codebase.

## 1. Architecture & Stack Discipline
- Prefer a lightweight, fast static/SSG architecture (e.g., Next.js App Router with static generation, or Astro) deployed on Vercel.
- Keep case study content structured in clean data/MDX files so copy edits, UK English updates, and new projects never require duplicating layout code.
- When writing React/Next.js components, pair with the installed **`react-best-practices`** skill.
- Respect `GEMINI.md`: do not invent final visual branding before the user shares visual references or approves a direction.

## 2. Reliable PDF Integration (Desktop + Mobile)
Never rely solely on a raw `<iframe src="/deck.pdf">` — iOS Safari and mobile browsers often render only page 1 or fail silently. Always implement:
1. **Direct Actions:**
   - **Open PDF in new tab** (`target="_blank" rel="noopener noreferrer"`)
   - **Download PDF** (`download` attribute) with clear file size label (e.g., `Download PDF · 4.2 MB`)
2. **Optional Embedded Preview:**
   - Either a responsive `PDF.js`-powered slide viewer / modal with next/prev keyboard navigation, or clean exported slide previews with a fallback link on touch devices.
3. **File Hygiene:**
   - Store PDFs with clean, lowercase hyphenated filenames (e.g., `/decks/global-health-wellness-ecosystem.pdf`) and target **< 5–10 MB** per PDF.

## 3. Semantic HTML, Accessibility & Media
- Enforce strict landmark structure (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) and a single `<h1>` per page with logical heading levels.
- Every case study mockup needs meaningful `alt` text describing the UI or before/after improvement (not `"image1"` or `"screenshot"`).
- Export imagery in **WebP/AVIF**, specify explicit `width`/`height` (or aspect-ratio containers) to eliminate Cumulative Layout Shift (CLS), and `loading="lazy"` for below-the-fold visuals.
- Provide a smooth lightbox/zoom view for dense artefacts (like service blueprints or before/after comparisons) with full keyboard (`Escape`, arrow keys) and focus-trap support.
- Respect `prefers-reduced-motion` for all transitions and animations.

## 4. Verification
After implementing or editing UI:
1. Run type-check and production build (`npm run build`) with zero errors.
2. Verify desktop (`1440px`), tablet (`768px`), and mobile (`375px`) viewports using the installed **Chrome DevTools** plugin (`a11y-debugging` and `debug-optimize-lcp`).
3. Test every PDF open/download link and keyboard navigation flow end-to-end.
