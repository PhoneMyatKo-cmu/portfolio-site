Portfolio Website Design Spec (Implementation Brief)
0) Goal

Build a single-page (or small multi-page) portfolio site for Phone Myat Ko Ko (Software Engineering student) optimized for:

showcasing systems/low-level interests (OS, C, networking),

demonstrating applied projects (IR/search, CV football analytics, language-learning platform research),

being recruiter-friendly (fast scan, measurable outcomes, links).

Target audience: internship / junior SWE recruiters + engineering mentors.

1) Information Architecture
Pages

Implement either:

Option A (recommended): single-page with anchored sections

Option B: 3 pages: Home, Projects, Notes

Use Option A unless the agent thinks routing is trivial.

Global sections (single-page order)

Hero / Above the fold

Featured Projects

Skills / Focus Areas

Mini Case Studies (2–3)

Writing / Notes (low-level learning log)

About

Contact

Sticky navbar with smooth scroll.

2) Visual & UI Style
Tone

“Minimal, technical, clean.” Avoid flashy gradients. Use a dark theme by default, with a light theme toggle.

Layout rules

Max content width: ~1100–1200px

12-column grid feel, generous whitespace

Cards for projects; code-like typography accent for tags

Typography

Headings: modern sans (Inter / system)

Code accents: monospace (JetBrains Mono / system mono)

Color

Dark background, high-contrast text

One accent color used sparingly (links, active nav, small highlights)

Avoid rainbow tags; keep subtle.

Components

Sticky header with active section highlight

Project cards with:

title, one-line value proposition

tags (OS/C/Networking/IR/CV/ML/Web)

“Impact” bullets (metrics if any)

Links (GitHub / Demo / Report)

“Case study modal/drawer” per project (optional but impressive)

3) Content Model (Data-Driven)

Implement projects from a projects array so adding later is easy.

Project types to include (based on your history)

You should include these as featured (even if you later update details):

Featured Project 1 — “Subscription Tracker (Gmail)”

Category: Backend/Productivity/Data

Key features:

Gmail parsing for subscription detection

Improve recall/precision (rules + ML/NLP)

Dashboard: active subscriptions, renewal dates, cost estimate

Tech tags: Python/Node, Gmail API, NLP, heuristics

Case study highlights:

“Detection accuracy improved via ensemble scoring: sender reputation + keyword patterns + transaction emails + thread clustering.”

Featured Project 2 — “Football Analytics: Player Tracking / Highlights”

Category: CV / Sports analytics

Key features:

detection + tracking, global ID stability issues addressed

highlight segmentation (data provider events approach is acceptable)

Tech tags: YOLOv5, tracking, video segmentation

Case study highlight:

“Failure mode analysis: ID switches; mitigations (appearance embedding, Kalman tuning, association thresholds).”

Featured Project 3 — “Search / IR Engine (BM25 + PageRank experiments)”

Category: IR / Data

Key features:

crawler corpus

BM25 ranking

PageRank computation attempt

API endpoints for search

Tech tags: Python, Pandas, Flask, ranking

Case study highlight:

“Ranking pipeline: indexing → scoring → reranking experiments.”

Secondary Projects

JavaFX game (Asteroids) w/ boss stage

Restaurant management system (Django + raw SQL + auth)

CV website / frontend experiments

Deployment debugging (Vue RealWorld / EC2 issue)

4) Section-by-Section UI Spec
A) Hero (top)

Left: name + roles

Title: “Phone Myat Ko Ko”

Subtitle: “Software Engineering Student · Systems & Applied ML Projects”

2-line pitch:
“I build practical systems—from low-level OS/networking experiments to applied ML/CV and search pipelines.”

Right: compact “Status panel” card (looks like terminal output)

Location: Chiang Mai, Thailand (optional)

Current focus: “Operating Systems (segmentation → paging), C HTTP server, IR ranking”

Tools: WSL, AWS, Git, Linux

Hero CTAs:

Primary: “View Projects”

Secondary: “Download Resume”

Tertiary icons: GitHub, LinkedIn, Email

B) Featured Projects (3 cards)

Grid 3 across on desktop, stacked on mobile.
Each card:

Title

1-sentence “problem → solution”

3–5 tags

2–3 impact bullets (even if qualitative)

Buttons: GitHub / Demo / Case Study

Add a “Filter” row above projects:

Chips: All, Systems, Networking, IR/Search, CV/ML, Web
Filtering is client-side.

C) Skills / Focus Areas (not generic)

Make it 2 columns:

Systems Track

C (learning deep), memory model basics, segmentation/paging concepts

Networking tooling: Nmap, HTTP fundamentals

Linux/WSL workflows

Applied Track

IR ranking (BM25/PageRank), data pipelines

CV video analytics (detection/tracking/highlights)

Practical web APIs (Flask/Django)

Each item should have “proof links” (projects that demonstrate it).

D) Mini Case Studies (2–3)

Short “engineering write-up” panels:

“Improving subscription detection recall/precision”

“Diagnosing ID switches in player tracking”

“Why BM25 + link analysis can beat naive keyword search”

Format:

Problem

Constraints

Approach

What worked / what didn’t

Next step

E) Writing / Notes (Learning Log)

A section for low-level study notes:

“Segmentation notes: common pitfalls”

“Building an HTTP server in C: parsing, sockets, concurrency”

“Debugging mental model: from symptoms to root cause”

These can be placeholder cards linking to markdown pages or GitHub gist URLs.

F) About

Short, factual:

“Software Engineering student focused on building strong fundamentals in OS and networking while applying ML/CV to real projects.”

Add “What I value” bullets:

correctness > cleverness

measurement and failure analysis

small but complete deliverables

G) Contact

Simple contact panel:

Email button

Social links

Optional contact form (but keep it minimal; not required)

5) Interaction Details (Implementation Requirements)
Navigation

Sticky navbar with active section indicator (IntersectionObserver)

Smooth scroll

Mobile hamburger

Animations

Minimal: fade/slide on section entry

Prefer reduced motion option

Accessibility

Proper heading hierarchy

Keyboard navigable

Contrast compliant

Performance

Lighthouse: target 90+

No heavy libraries unless needed

Images lazy-loaded

6) Tech Implementation Suggestions (for the agent)

Choose one:

Next.js (App Router) + Tailwind (best default)

or Vite + React + Tailwind (simpler)

Data-driven approach:

/data/projects.ts exporting typed project objects

ProjectCard, FilterChips, CaseStudyModal, SectionHeading

Optional:

generate OpenGraph meta tags

add JSON-LD for person profile

/resume.pdf static

7) Copy Blocks (ready text)
Tagline options

“Systems-minded software engineering student building practical tools in C, networking, search, and CV.”

“From OS fundamentals to applied ML—shipping projects with measurable behavior and clear tradeoffs.”

“Featured Projects” intro

“Projects selected to show end-to-end engineering: problem framing, implementation, and failure analysis.”

8) Acceptance Criteria (definition of done)

Responsive (mobile → desktop)

Filterable projects

At least 3 featured + 3 secondary projects rendered from data

Case study section exists (even if short)

Theme toggle

Resume link button wired

SEO meta (title/description) + favicon