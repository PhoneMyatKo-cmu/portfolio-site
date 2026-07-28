# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site for Phone Myat Ko Ko (software engineering student). Single-page React app built with Vite, deployed on Vercel. Terminal-inspired green theme with dark/light toggle. `plan.md` holds the original design brief that shaped the layout and content.

## Commands

```bash
npm run dev      # Vite dev server on port 5173 (host: true, exposed on LAN)
npm run build    # production build to dist/
npm run preview  # serve the built dist/ locally
```

There are no tests, linter, or type checker configured.

## Architecture

The entire app is essentially three files:

- `src/main.jsx` — React entry point; mounts `<App>` and imports the single global stylesheet `styles.css` (which lives at the repo root, not under `src/`).
- `src/App.jsx` — the whole UI in one component tree. Contains the home page (hero, projects, skills, about, contact sections) and the project-detail page.
- `src/data.js` — all site content lives here: the `projects` array, `filters`, and `contact`. **Add or edit projects here, not in JSX.** Project cards and detail pages are rendered from this data.

### Routing

Hand-rolled, no router library. `parseRoute(pathname)` recognizes exactly two routes: `/` (home) and `/projects/:slug`. Navigation uses `window.history.pushState` + `popstate`, with `setRoute` re-parsing on each change. Project slugs are generated at load time by `slugify(project.title)` in `projectsWithLinks` — so a project's URL is derived from its title; changing a title changes its URL.

### Home-page mechanics (all in `App.jsx` effects)

- **Active-nav highlighting**: a scroll listener finds the section crossing a marker line (`markerY = 140`), with a hash-priority override. Not IntersectionObserver.
- **Section reveal animations**: a separate IntersectionObserver adds `.visible` to `.section-observe` elements; respects `prefers-reduced-motion` by revealing everything immediately.
- **Theme**: stored in `localStorage`, applied via `data-theme="light"` attribute on `<html>` (dark is the default/absence of the attribute). CSS variables in `styles.css` key off this.
- **Project filtering**: client-side, by `project.category` matched against the `filters` list.

### Project-detail specifics

Some content is keyed by exact project title via lookup maps at the top of `App.jsx`: `PROJECT_USER_MANUALS` and `PROJECT_ARCHITECTURES`. Projects not in these maps fall back to generic "Getting Started" / "System Architecture" text. `CASE_STUDY_FIELDS` defines which case-study keys render and their labels; a case study with a `note` field renders as a single paragraph instead.

### Assets

- Videos are served from Cloudflare R2, not the repo. `MEDIA` constant in `src/data.js` is the base URL; each project's `video` is `${MEDIA}/<name>.mp4`.
- `public/resume.pdf` is served at `/resume.pdf` (must live in `public/` for Vercel).
- Fonts (Inter, JetBrains Mono) and the favicon are inlined/linked in `index.html`.

## Gotchas

- `styles.css` is at the repo root and imported via a relative path from `src/main.jsx` (`'../styles.css'`). It is not in `src/`.
- The MDX toolchain (`@mdx-js/rollup` in `vite.config.js`) and the files under `src/thoughts/*.mdx` are **orphaned** — `App.jsx` no longer routes to a thoughts/notes section. `SESSION_STATE.md` describes a `/thoughts` route that no longer exists in code. Treat `SESSION_STATE.md` as a stale historical snapshot, not current state.
- Adding a new project category requires adding it to both the project's `category` field and the `filters` array in `src/data.js`, or it won't be filterable.
