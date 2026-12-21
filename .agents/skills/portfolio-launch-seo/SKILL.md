---
name: portfolio-launch-seo
description: >-
  Runs pre-launch verification for the UI/UX portfolio website including
  LinkedIn and OpenGraph link previews, SEO metadata, PDF hygiene, broken link
  checks, accessibility, and deployment readiness. Use before deploying or
  sharing the portfolio URL with recruiters.
---

# Portfolio Launch, SEO & Recruiter Readiness Checklist

Run this checklist before sharing the portfolio URL on a CV, LinkedIn profile, or job application.

## 1. Metadata & Social Link Previews (Critical for Recruiters)
Verify on the homepage and every case study page:
- Unique, clear `<title>` (e.g., `[Name] — Senior UI/UX Designer` and `[Case Study] — [Name]`).
- Concise `<meta name="description">` in UK English (140–160 characters).
- OpenGraph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image` at `1200×630px`) and Twitter card tags (`summary_large_image`) so the URL renders a sharp preview card on LinkedIn, Slack, Telegram, and email apps.
- Crisp favicon (`svg` + `png`), `apple-touch-icon`, and canonical URL.

## 2. Recruiter Conversion & Link Integrity
Verify every recruiter touchpoint works with zero friction:
- One-click email copy + working `mailto:` link.
- LinkedIn, Telegram, and any other social links open the exact intended profile.
- CV / Resume PDF opens cleanly with a readable filename (e.g., `Firstname-Lastname-CV.pdf`).
- All 3 case study PDFs open cleanly in-browser, download properly, have sensible file sizes (< 10 MB), and contain updated PDF document titles (not `Untitled.pdf`).
- Zero broken internal/external links or 404 assets.

## 3. Accessibility & Performance Gate
Run the installed **Chrome DevTools** skills against the live preview/production URL:
- `a11y-debugging`: confirm WCAG 2.1 AA contrast, keyboard navigation, visible focus rings, valid ARIA, and meaningful image `alt` text.
- `debug-optimize-lcp`: confirm fast Largest Contentful Paint (< 2.5s), zero layout shift, and properly sized images.
- Verify no console errors or failed network requests.

## 4. Deployment & Custom Domain
Coordinate with the installed **Vercel** plugin skills (`deployments-cicd`, `domains`, `verification`):
- Confirm HTTPS is active and `www` / apex redirects work cleanly.
- Add `robots.txt` and `sitemap.xml` (unless the user wants the site hidden from search engines via `noindex`).
- Re-test the live production URL after custom domain cutover.
