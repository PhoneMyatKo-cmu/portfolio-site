# ISSUE 01: Add Experience (Internship) Section to Portfolio

- **Status:** Implemented
- **Type:** Feature / UI Design
- **Source of Truth:** `public/resume.pdf`
- **Affected Files:** `src/data.js`, `src/App.jsx`, `styles.css`

---

## 1. Context & Goal

The updated resume (`public/resume.pdf`) highlights a current **Backend Developer Intern** role at **XENOptics Limited (Nov 2026 – March 2027)**, featuring production backend engineering work (FastAPI device integration, OpenAPI/Swagger, SQLite persistence, state machines, concurrency locking, Python/MQTT EMS integration, and log-vs-database verification).

Currently, the portfolio home page jumps straight from **Hero** to **Featured Projects**, omitting work experience entirely. Adding a dedicated, data-driven **Experience** section makes this internship immediately visible to recruiters and engineering mentors while matching the site's minimal, terminal-inspired aesthetic.

---

## 2. Content from Current Resume (`public/resume.pdf`)

- **Role:** Backend Developer Intern
- **Company:** XENOptics Limited
- **Location:** Chiang Mai, Thailand
- **Period:** Nov 2026 – March 2027 *(Current / Ongoing)*
- **Summary context (from Resume Summary):** Building a device-integration service with state machines and concurrency control; available for internships and entry-level roles from March 2027.
- **Key Contributions:**
  1. Built a FastAPI wrapper service around an EXFO OTDR's REST API, working from its Swagger/OpenAPI specification, to automate fiber testing for the XSOS device.
  2. Persisted measurement results in SQLite, so test data is stored and retrievable, instead of being lost after each run.
  3. Implemented a state machine to track test lifecycle (`idle → running → completed/failed`) and added a locking mechanism around device operations to enforce the OTDR's one-test-at-a-time constraint and prevent conflicting requests.
  4. Integrating the service into the existing element management system (Python, MQTT) as part of the XSOS platform.
- **Core Stack / Concepts:** `Python`, `FastAPI`, `OpenAPI / Swagger`, `SQLite`, `MQTT`, `State Machines`, `Concurrency Control`, `REST API`

---

## 3. Information Architecture & Navigation

### Placement
Insert `#experience` **directly after `#hero` and before `#projects`**. Industry work experience is the highest-signal credential for recruiters scanning a student portfolio and sets context before personal/academic projects.

### Updated Home Page Section Order & Numbering
| Order | Section ID | Eyebrow | Heading |
| :---: | :--- | :--- | :--- |
| — | `#hero` | `Software Engineering Student` | Phone Myat Ko Ko |
| **01** | **`#experience`** *(new)* | **`01 · Experience`** | **Experience** |
| 02 | `#projects` | `02 · Selected Work` | Featured Projects |
| 03 | `#skills` | `03 · Focus Areas` | Skills |
| 04 | `#about` | `04 · Profile` | About |
| 05 | `#contact` | `05 · Get In Touch` | Contact |

### Navigation Updates (`NAV_ITEMS` in `src/App.jsx`)
```js
const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];
```
Because `App.jsx` drives scroll-spy highlighting directly from `NAV_ITEMS` and reveal animations from `.section-observe`, adding `#experience` plugs into both mechanics automatically with no extra JS logic.

---

## 4. Visual & Layout Design

### Design Principles
- Reuse existing CSS custom properties (`--panel`, `--panel-soft`, `--border`, `--accent`, `--glow`, `--muted`, `--text`) so **dark** and **`[data-theme='light']`** modes work seamlessly.
- Keep the tone minimal, technical, and scannable — no flashy gradients or heavy decorative chrome.
- Structure the list as a clean **vertical timeline** that looks complete with 1 entry today and scales cleanly when future roles are added.

### Desktop Layout (`> 760px`, inside `.container`)
Two-column card layout anchored to a subtle left timeline rail (`border-left: 1px solid var(--border)` with a `var(--accent)` marker dot; pulsing gently like `.cursor-dot` when `current: true`):

```text
01 · EXPERIENCE
Experience
Production backend work: device integration, state machines, persistence, and concurrency control.

  ● ┌─────────────────────────────────────────────────────────────────────────────┐
  │ │  NOV 2026 – MAR 2027           Backend Developer Intern       [● Current]  │
  │ │  Chiang Mai, Thailand          XENOptics Limited                           │
  │ │                                                                            │
  │ │                                Building a backend device-integration       │
  │ │                                service to automate EXFO OTDR fiber         │
  │ │                                testing with concurrency safety & MQTT.     │
  │ │                                ─────────────────────────────────────────── │
  │ │                                • Built a FastAPI wrapper service around    │
  │ │                                  an EXFO OTDR's REST API from its          │
  │ │                                  Swagger/OpenAPI spec for the XSOS device. │
  │ │                                • Persisted measurement results in SQLite   │
  │ │                                  so test data is retrievable across runs.  │
  │ │                                • Implemented a state machine tracking      │
  │ │                                  `idle → running → completed/failed` and   │
  │ │                                  device-level locking to enforce one-test- │
  │ │                                  at-a-time execution.                      │
  │ │                                • Integrating the service into the existing │
  │ │                                  Python/MQTT element management system.    │
  │ │                                                                            │
  │ │                                [Python] [FastAPI] [OpenAPI/Swagger]        │
  │ │                                [SQLite] [MQTT] [State Machines]            │
  │ │                                [Concurrency Control]                       │
  │ └─────────────────────────────────────────────────────────────────────────────┘
```

### Column Breakdown
- **Left metadata rail (`~215px` on desktop):**
  - Date range in `.mono` (`Nov 2026 – Mar 2027`)
  - Location (`Chiang Mai, Thailand`)
- **Right content column (`1fr`, max line length readable at ~65–72ch):**
  - Role header row: `<h3>` role title + company name (`XENOptics Limited`) on the left, optional `.experience-status` badge (`Current`, reusing `.project-badge` styling + small pulsing indicator) on the right.
  - 1–2 sentence overview (`experience.summary`) giving immediate context before the bullets.
  - Scannable bullet list (`experience.highlights`, styled like `.impact-list` with clean spacing and inline `.mono` code spans for technical states/identifiers like `idle → running → completed/failed`).
  - Bottom `.tag-row` reusing `.tag` chips for the tech stack.

### Mobile Layout (`<= 760px`)
- Collapse the 2-column grid inside each card to `1fr` (metadata stacks cleanly above the role header).
- Hide or tighten the outer timeline rail margin so the card uses full `.container` width (`92vw`) without horizontal crowding.
- Status badge wraps naturally below/beside the role title with `flex-wrap: wrap`.

### Motion & Accessibility
- Respect `@media (prefers-reduced-motion: reduce)`: disable pulse animation on the current-role dot.
- Semantic HTML: `<section id="experience" aria-labelledby="experience-heading">`, `<ol class="experience-list">` (chronological list), `<article class="card experience-card">`, proper heading levels (`<h2>` section title, `<h3>` role title).

---

## 5. Data Model (`src/data.js`)

Following `CLAUDE.md` ("all site content lives in `src/data.js`, not hardcoded in JSX"), add an `experiences` export:

```js
export const experiences = [
  {
    role: "Backend Developer Intern",
    company: "XENOptics Limited",
    location: "Chiang Mai, Thailand",
    period: "Nov 2026 – Mar 2027",
    current: true,
    summary:
      "Building a backend device-integration service for the XSOS optical switching platform, automating EXFO OTDR fiber testing with state tracking, concurrency control, and MQTT integration.",
    highlights: [
      "Built a FastAPI wrapper service around an EXFO OTDR's REST API, working from its Swagger/OpenAPI specification, to automate fiber testing for the XSOS device.",
      "Persisted measurement results in SQLite so test data is stored and retrievable across runs instead of being lost after execution.",
      "Implemented a state machine to track test lifecycle (idle → running → completed/failed) and added a locking mechanism around device operations to enforce the OTDR's one-test-at-a-time constraint and prevent conflicting requests.",
      "Integrating the service into the existing element management system (Python, MQTT) as part of the XSOS platform.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "OpenAPI / Swagger",
      "SQLite",
      "MQTT",
      "State Machines",
      "Concurrency Control",
    ],
  },
];
```

---

## 6. Implementation Plan

1. **`src/data.js`**
   - Export `experiences` array with the XENOptics Backend Developer Intern entry.
2. **`src/App.jsx`**
   - Import `experiences` from `./data`.
   - Add `{ id: 'experience', label: 'Experience' }` to `NAV_ITEMS` after `hero`.
   - Create an `ExperienceCard` helper component (parallel to `ProjectCard`).
   - Add `<section id="experience" className="section section-observe">` right after `#hero`.
   - Renumber section eyebrows for Projects (`02`), Skills (`03`), About (`04`), and Contact (`05`).
   - *(Recommended sync)* Update the Hero terminal status panel (`status --student`) to include a `Current role` line (`Backend Developer Intern @ XENOptics`) and note availability from March 2027 in Contact copy so the page stays consistent with the Experience section.
3. **`styles.css`**
   - Add a `/* ---------- Experience ---------- */` block defining:
     - `.experience-list` (reset `<ol>`, timeline rail layout)
     - `.experience-item` & `.experience-dot` (with `.experience-dot.current` pulsing glow)
     - `.experience-card` (2-column grid `13.5rem 1fr` on desktop)
     - `.experience-meta`, `.experience-period`, `.experience-location`
     - `.experience-header`, `.experience-company`, `.experience-status`
     - `.experience-summary`, `.experience-highlights`
   - Add responsive overrides inside `@media (max-width: 760px)` (stack `.experience-card` to `1fr`, simplify rail padding).
   - Add `.experience-dot.current { animation: none; }` inside `@media (prefers-reduced-motion: reduce)`.

---

## 7. Out-of-Scope / Suggested Follow-Up Issues

While reviewing `public/resume.pdf`, a few other sections on the site have drifted slightly from the updated resume. These are intentionally kept out of scope for `ISSUE_01` to keep the change focused, and can be tracked separately:

- **Skills alignment (`ISSUE_02` candidate):** Current Skills cards still list `Spring Boot`, `Django`, `Vue.js`, `Firebase`, `MongoDB`, whereas the new resume emphasizes `FastAPI`, `Express.js`, `React`, `scikit-learn`, `PostgreSQL`, `MySQL`, `SQLite`, `MQTT`, `GitHub Actions (CI/CD)`, `OpenAPI/Swagger`, and `Whisper`.
- **Immersio project card update:** Resume now includes MeCab NLP pipeline, Gemini LLM explanations, AWS EC2 GPU Whisper optimization (~15s → <1s), and GitHub Actions CI/CD.
- **Cleanup:** Untracked `public/resume_outdated.pdf` currently sits in `public/` (will be served statically on Vercel unless removed or moved out of `public/`).

---

## 8. Acceptance Criteria

- [x] `experiences` data lives in `src/data.js` and renders dynamically in `src/App.jsx`.
- [x] `#experience` section appears between `#hero` and `#projects`, numbered `01 · Experience`, with subsequent sections renumbered `02`–`05`.
- [x] `Experience` link appears in the sticky navbar, highlights properly during scroll-spy, and works in the mobile menu drawer.
- [x] Section reveals smoothly via `.section-observe` and degrades gracefully under `prefers-reduced-motion: reduce`.
- [x] Card layout is clean and readable across desktop (`>= 1180px`), tablet (`~820px`), and mobile (`375px`) viewports without horizontal overflow.
- [x] Both dark (default) and light (`data-theme="light"`) themes maintain clear contrast and visual consistency with existing `.card`, `.tag`, and `.project-badge` styles.
- [x] `npm run build` succeeds without errors.
