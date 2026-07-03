# Session State Snapshot
Date: 2026-02-21

## Current App State
- Stack: React + Vite
- Thoughts page uses MDX posts from `src/thoughts/*.mdx`
- Routes currently handled in-app:
  - `/` (home)
  - `/thoughts` (thoughts index)
  - `/thoughts/:slug` (thought detail)
- Resume is served from `public/resume.pdf` and linked as `/resume.pdf`
- Navbar logo text: `pmk@dev:~$`
- Theme: terminal-inspired green palette (dark/light)
- Skills section grouped by CV categories:
  - Programming Languages
  - Frameworks
  - Focus Areas
  - Tools and Platforms
- Removed projects:
  - Frontend and Deployment Debugging Notes
  - Restaurant Management System
- Contact links now include icons (Email/GitHub/LinkedIn)

## Recent Commits
- `4878a28` Fix resume asset path for Vercel deployment
- `55047be` Refine portfolio: MDX thoughts, nav fixes, content updates, and premium project layout
- `e926ee0` Version 0

## Working Tree (uncommitted)
- `D resume.pdf`
- `M src/App.jsx`
- `M styles.css`

## Important Note
- `resume.pdf` was moved to `public/resume.pdf` for Vercel.
- The deletion of root `resume.pdf` is currently uncommitted.

## Suggested Next Action
1. Commit current uncommitted changes when ready.
