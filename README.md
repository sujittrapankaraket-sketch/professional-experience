# Portfolio site

Source of https://professional-experience.vercel.app (Vercel project `sujittrapankaraket-sketchs-projects/professional-experience`, static, no build step).

## Structure
- `index.html` — all content, TH/EN side by side (`<span lang="th">` / `<span lang="en">`; the active language is chosen by `data-lang` on `<html>`).
- `style.css` — design tokens, layout, responsive rules, `prefers-reduced-motion` handling.
- `main.js` — language toggle, nav, reveal-on-scroll, hero scroll story, tabs. No dependencies.
- `assets/img/` — optimised WebP images (sky and grass are generated illustrations).
- `assets/resume/` — resume PDF (`Sujittra-Pankaraket-Resume.pdf`, shown in the Contact-section Resume modal and offered for download) and `resume-page-1.webp`, the page image used where the browser cannot embed PDFs (iOS, most mobile). Replace both when the resume changes.

## Local preview
    python3 -m http.server 8800   # then open http://127.0.0.1:8800/  (add ?lang=en for English)

## Deploy
Production is deployed by Vercel's Git integration: every push to `main` of `sujittrapankaraket-sketch/professional-experience` builds and promotes automatically (no build step).
Preview from a working copy: `vercel deploy` (never `--prod` from a laptop).

The previous site (before the Dec 2026 redesign) is kept in git history of this repository.
