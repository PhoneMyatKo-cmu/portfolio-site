import { Analytics } from '@vercel/analytics/react';
import { useEffect, useMemo, useState } from 'react';
import { contact, experiences, filters, projects, skills } from './data';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

const CASE_STUDY_FIELDS = [
  { key: 'problem', label: 'Problem' },
  { key: 'constraints', label: 'Constraints' },
  { key: 'approach', label: 'Approach' },
  { key: 'worked', label: 'What worked' },
  { key: 'limitations', label: "What didn't" },
  { key: 'next', label: 'Next' }
];

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const projectsWithLinks = projects
  .filter((project) => !project.hidden)
  .map((project) => ({
    ...project,
    slug: slugify(project.title),
    video: project.video || null
  }));

function parseRoute(pathname) {
  if (pathname.startsWith('/projects/')) {
    const slug = decodeURIComponent(pathname.slice('/projects/'.length));
    return { name: 'project-detail', slug };
  }

  return { name: 'home', slug: null };
}

function ExternalIcon() {
  return (
    <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-8.5 8.5M18 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.17 19.49c.5.09.68-.22.68-.49v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.1-1.47-1.1-1.47-.9-.61.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.88 1.51 2.31 1.08 2.87.82.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.4-2 1.03-2.71-.1-.25-.45-1.28.1-2.67 0 0 .85-.27 2.78 1.03a9.58 9.58 0 0 1 5.06 0c1.93-1.3 2.78-1.03 2.78-1.03.55 1.39.2 2.42.1 2.67.63.71 1.03 1.61 1.03 2.71 0 3.84-2.34 4.69-4.57 4.93.36.32.68.95.68 1.92V21c0 .27.18.58.69.49A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

const CARD_TAG_LIMIT = 4;

function ExperienceCard({ experience }) {
  return (
    <li className="experience-item">
      <span
        className={`experience-dot ${experience.current ? 'current' : ''}`}
        aria-hidden="true"
      ></span>
      <article className="card experience-card">
        <div className="experience-meta">
          <p className="experience-period mono">{experience.period}</p>
          <p className="experience-location">{experience.location}</p>
        </div>
        <div className="experience-content">
          <div className="experience-header">
            <div>
              <h3 className="experience-role">{experience.role}</h3>
              <p className="experience-company">{experience.company}</p>
            </div>
            {experience.current && (
              <span className="project-badge experience-status mono">
                <span className="status-dot" aria-hidden="true"></span>
                Current
              </span>
            )}
          </div>
          {experience.summary && <p className="experience-summary">{experience.summary}</p>}
          <ul className="impact-list experience-highlights">
            {experience.highlights.map((item, idx) => (
              <li key={`${experience.company}-highlight-${idx}`}>{item}</li>
            ))}
          </ul>
          {experience.tags?.length > 0 && (
            <div className="tag-row">
              {experience.tags.map((tag) => (
                <span className="tag" key={`${experience.company}-${tag}`}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </li>
  );
}

function ProjectCard({ project, onViewDetails }) {
  const shownTags = project.tags.slice(0, CARD_TAG_LIMIT);
  const hiddenCount = project.tags.length - shownTags.length;

  return (
    <article
      className="card project-card"
      onClick={() => onViewDetails(project.slug)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onViewDetails(project.slug);
        }
      }}
      tabIndex={0}
      role="link"
      aria-label={`${project.title} — view case study`}
    >
      <div className="project-card-top">
        <span className="project-badge mono">{project.category}</span>
        {project.year && <span className="project-year mono">{project.year}</span>}
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      {project.metric && <p className="project-metric mono">{project.metric}</p>}
      <div className="tag-row">
        {shownTags.map((tag) => (
          <span className="tag" key={`${project.title}-${tag}`}>
            {tag}
          </span>
        ))}
        {hiddenCount > 0 && <span className="tag tag-more">+{hiddenCount}</span>}
      </div>
      <div className="project-card-footer">
        <span className="case-link mono" aria-hidden="true">
          Case study <span className="case-link-arrow">→</span>
        </span>
        <div className="project-card-icons">
          {project.demo && (
            <a
              className="icon-link small"
              target="_blank"
              rel="noreferrer"
              href={project.demo}
              aria-label={`${project.title} live demo`}
              onClick={(event) => event.stopPropagation()}
            >
              <ExternalIcon />
            </a>
          )}
          {project.repo && (
            <a
              className="icon-link small"
              target="_blank"
              rel="noreferrer"
              href={project.repo}
              aria-label={`${project.title} source code`}
              onClick={(event) => event.stopPropagation()}
            >
              <GitHubIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function CaseStudy({ caseStudy }) {
  if (!caseStudy) return null;

  if (caseStudy.note) {
    return <p>{caseStudy.note}</p>;
  }

  const rows = CASE_STUDY_FIELDS.filter((field) => caseStudy[field.key]);
  if (!rows.length) return null;

  return (
    <dl className="case-study">
      {rows.map((field) => (
        <div className="case-study-row" key={field.key}>
          <dt className="mono">{field.label}</dt>
          <dd>{caseStudy[field.key]}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.pathname));
  const [activeFilter, setActiveFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [emailCopied, setEmailCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  }

  const isHomePage = route.name === 'home';
  const isProjectDetailPage = route.name === 'project-detail';

  const filteredFeatured = useMemo(
    () =>
      projectsWithLinks.filter(
        (project) => activeFilter === 'All' || project.category === activeFilter
      ),
    [activeFilter]
  );

  const currentProject =
    route.name === 'project-detail' ? projectsWithLinks.find((project) => project.slug === route.slug) : null;

  function navigateTo(path) {
    window.history.pushState({}, '', path);
    setRoute(parseRoute(path));
    setMenuOpen(false);
    if (path === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0 });
    }
  }

  function navigateToProject(slug) {
    navigateTo(`/projects/${slug}`);
  }

  function navigateToHomeSection(sectionId) {
    window.history.pushState({}, '', `/#${sectionId}`);
    setRoute({ name: 'home', slug: null });
    setMenuOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    });
  }

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!isHomePage) return undefined;

    const ids = NAV_ITEMS.map((item) => item.id);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    function updateActiveSection() {
      const scrollY = window.scrollY;
      const markerY = 140;
      const hashId = window.location.hash.replace('#', '');

      if (ids.includes(hashId)) {
        const hashSection = document.getElementById(hashId);
        if (hashSection) {
          const rect = hashSection.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
          if (isVisible) {
            setActiveSection(hashId);
            return;
          }
        }
      }

      const sectionAtMarker = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= markerY && rect.bottom > markerY;
      });

      if (sectionAtMarker) {
        setActiveSection(sectionAtMarker.id);
        return;
      }

      if (scrollY < 80) {
        setActiveSection('hero');
      }
    }

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!isHomePage) return undefined;

    const sections = [...document.querySelectorAll('.section-observe')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sections.forEach((section) => section.classList.add('visible'));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      // threshold 0 + a bottom margin so a section reveals as soon as its top
      // edge scrolls into view. A larger threshold breaks on narrow screens where
      // a stacked section can be taller than the viewport and never reach it.
      { threshold: 0, rootMargin: '0px 0px -12% 0px' }
    );

    sections.forEach((section) => revealObserver.observe(section));
    return () => revealObserver.disconnect();
  }, [isHomePage]);

  useEffect(() => {
    function onPopState() {
      setRoute(parseRoute(window.location.pathname));
      setMenuOpen(false);
    }

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" id="top">
        <div className="container nav-wrap">
          <a
            href={isHomePage ? '#hero' : '/'}
            className="brand mono"
            onClick={(event) => {
              if (!isHomePage) {
                event.preventDefault();
                navigateTo('/');
              }
            }}
          >
            pmk@dev:~$
          </a>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav id="site-nav" className={`site-nav ${menuOpen ? 'open' : ''}`} aria-label="Primary">
            {isHomePage &&
              NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-nav={item.id}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMenuOpen(false);
                  }}
                >
                  {item.label}
                </a>
              ))}
            {isProjectDetailPage && (
              <>
                <a
                  href="/"
                  onClick={(event) => {
                    event.preventDefault();
                    navigateTo('/');
                  }}
                >
                  Home
                </a>
                <a href="/#projects" className="active" onClick={(event) => event.preventDefault()}>
                  Projects
                </a>
              </>
            )}
          </nav>
          <button
            className="theme-toggle"
            id="themeToggle"
            aria-label="Toggle theme"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </header>

      {isHomePage && (
        <main id="main">
          <section id="hero" className="section hero section-observe">
            <div className="hero-backdrop" aria-hidden="true"></div>
            <div className="container hero-grid">
              <div className="hero-copy">
                <p className="eyebrow mono">
                  <span className="cursor-dot"></span>Final-Year SE Student · Open for Roles Mar 2027
                </p>
                <h1>Phone Myat Ko Ko</h1>
                <p className="subtitle">Backend Engineering &amp; Applied AI</p>
                <p className="hero-lede">
                  Final-year Software Engineering student and Backend Developer Intern at XENOptics.
                  I build Python/FastAPI services, search and recommendation engines, and applied
                  NLP/speech systems engineered for real latency and reliability constraints.
                </p>
                <div className="cta-row">
                  <a className="btn btn-primary" href="#projects">
                    View Projects
                  </a>
                  <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">
                    Download Resume
                  </a>
                  <a className="icon-link" href={`mailto:${contact.email}`} aria-label="Email">
                    <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 3.2-7.47 5.98a.85.85 0 0 1-1.06 0L4 8.2V17h16V8.2Zm-1.6-1.5H5.6L12 11.8l6.4-5.1Z" />
                    </svg>
                  </a>
                  <a className="icon-link" href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <GitHubIcon />
                  </a>
                  <a
                    className="icon-link"
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6.94 8.5a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM5.5 9.78h2.88V19H5.5V9.78ZM10.1 9.78h2.76v1.26h.04c.38-.73 1.33-1.5 2.74-1.5 2.93 0 3.47 1.93 3.47 4.45V19h-2.88v-4.43c0-1.06-.02-2.42-1.48-2.42-1.48 0-1.71 1.15-1.71 2.34V19H10.1V9.78Z" />
                    </svg>
                  </a>
                </div>
              </div>
              <aside className="status-panel terminal" aria-label="Current status">
                <div className="terminal-bar">
                  <span className="terminal-dot"></span>
                  <span className="terminal-dot"></span>
                  <span className="terminal-dot"></span>
                  <span className="terminal-title mono">status --current</span>
                </div>
                <ul className="terminal-body">
                  <li>
                    <span>Current role</span>
                    <strong>Backend Developer Intern @ XENOptics</strong>
                  </li>
                  <li>
                    <span>Availability</span>
                    <strong>Internships &amp; Entry-Level (Mar 2027)</strong>
                  </li>
                  <li>
                    <span>Focus</span>
                    <strong>Backend APIs, IR / RAG, NLP &amp; Speech</strong>
                  </li>
                  <li>
                    <span>Core stack</span>
                    <strong>Python, FastAPI, PostgreSQL, AWS, Docker</strong>
                  </li>
                </ul>
              </aside>
            </div>
          </section>

          <section id="experience" className="section section-observe" aria-labelledby="experience-heading">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow mono">01 · Experience</p>
                <h2 id="experience-heading">Experience</h2>
                <p>
                  Production backend work: device integration, state machines, persistence, and concurrency control.
                </p>
              </div>
              <ol className="experience-list">
                {experiences.map((experience) => (
                  <ExperienceCard
                    key={`${experience.company}-${experience.role}-${experience.period}`}
                    experience={experience}
                  />
                ))}
              </ol>
            </div>
          </section>

          <section id="projects" className="section section-observe">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow mono">02 · Selected Work</p>
                <h2>Featured Projects</h2>
                <p>
                  Projects chosen to show end-to-end engineering: problem framing, implementation, and honest
                  failure analysis.
                </p>
              </div>
              {projectsWithLinks.length > 3 && (
                <div className="filter-row" role="toolbar" aria-label="Project filters">
                  {filters.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className={`chip ${name === activeFilter ? 'active' : ''}`}
                      aria-pressed={name === activeFilter}
                      onClick={() => setActiveFilter(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
              <div className="project-grid" aria-live="polite">
                {filteredFeatured.map((project) => (
                  <ProjectCard key={project.title} project={project} onViewDetails={navigateToProject} />
                ))}
              </div>
            </div>
          </section>

          <section id="skills" className="section section-observe">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow mono">03 · Focus Areas</p>
                <h2>Skills</h2>
              </div>
              <div className="skills-grid">
                {skills.map((group) => (
                  <article className="card" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul className="proof-list">
                      {group.items.map((item) => (
                        <li key={`${group.title}-${item}`}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="about" className="section section-observe">
            <div className="container narrow">
              <div className="section-heading">
                <p className="eyebrow mono">04 · Profile</p>
                <h2>About</h2>
              </div>
              <p>
                I&apos;m a final-year B.Sc. Software Engineering student at Chiang Mai University (GPA
                3.99/4.00, expected graduation 2027), currently interning as a backend developer at
                XENOptics where I build device-integration services with explicit state machines,
                SQLite persistence, and concurrency control.
              </p>
              <p>
                Outside my internship, I focus on turning messy real-world problems into end-to-end
                backend and AI systems &mdash; whether that&apos;s scaling Whisper + librosa
                pronunciation scoring on an AWS EC2 GPU for my own Japanese study, indexing 500k
                recipes behind search and Gemini RAG, or building sentence-level readability models
                for Myanmar, my native language.
              </p>
              <p>
                I care most about the part many projects skip: verifying that a system actually
                behaves correctly under real inputs, measuring latency and accuracy honestly, and
                documenting tradeoffs clearly.
              </p>
              <ul className="values">
                <li>correctness &gt; cleverness</li>
                <li>measure behavior, not just uptime</li>
                <li>focused, end-to-end deliverables</li>
              </ul>
            </div>
          </section>

          <section id="contact" className="section section-observe">
            <div className="container narrow">
              <div className="section-heading">
                <p className="eyebrow mono">05 · Get In Touch</p>
                <h2>Contact</h2>
                <p>Open to internships and entry-level roles from March 2027 in backend engineering and applied AI.</p>
              </div>
              <div className="contact-panel card">
                <div className="contact-primary">
                  <p className="contact-email mono">{contact.email}</p>
                  <div className="contact-actions">
                    <a className="btn btn-primary" href={`mailto:${contact.email}`}>
                      <span className="link-with-icon">
                        <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 3.2-7.47 5.98a.85.85 0 0 1-1.06 0L4 8.2V17h16V8.2Zm-1.6-1.5H5.6L12 11.8l6.4-5.1Z" />
                        </svg>
                        Email
                      </span>
                    </a>
                    <button
                      type="button"
                      className="btn"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                    >
                      {emailCopied ? 'Copied!' : 'Copy Email'}
                    </button>
                  </div>
                </div>
                <div className="contact-links">
                  <a href="/resume.pdf" target="_blank" rel="noreferrer">
                    <span className="link-with-icon">
                      <ExternalIcon />
                      Resume (PDF)
                    </span>
                  </a>
                  <a href={contact.github} target="_blank" rel="noreferrer">
                    <span className="link-with-icon">
                      <GitHubIcon />
                      GitHub
                    </span>
                  </a>
                  <a href={contact.linkedin} target="_blank" rel="noreferrer">
                    <span className="link-with-icon">
                      <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6.94 8.5a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM5.5 9.78h2.88V19H5.5V9.78ZM10.1 9.78h2.76v1.26h.04c.38-.73 1.33-1.5 2.74-1.5 2.93 0 3.47 1.93 3.47 4.45V19h-2.88v-4.43c0-1.06-.02-2.42-1.48-2.42-1.48 0-1.71 1.15-1.71 2.34V19H10.1V9.78Z" />
                      </svg>
                      LinkedIn
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {route.name === 'project-detail' && (
        <main id="main">
          <section className="section section-observe visible">
            <div className="container narrow">
              {currentProject ? (
                <>
                  <div className="section-heading">
                    <button className="btn tiny back-btn" type="button" onClick={() => navigateToHomeSection('projects')}>
                      &larr; Back to Projects
                    </button>
                    <p className="eyebrow mono">
                      {currentProject.category}
                      {currentProject.year ? ` · ${currentProject.year}` : ''}
                    </p>
                    <h2>{currentProject.title}</h2>
                    <p>{currentProject.summary}</p>
                    {currentProject.metric && (
                      <p className="project-metric detail-metric mono">{currentProject.metric}</p>
                    )}
                    <div className="tag-row detail-tags">
                      {currentProject.tags.map((tag) => (
                        <span className="tag" key={`${currentProject.title}-${tag}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    {(currentProject.demo || currentProject.repo || currentProject.frontendRepo) && (
                      <div className="cta-row">
                        {currentProject.demo && (
                          <a className="btn btn-primary" href={currentProject.demo} target="_blank" rel="noreferrer">
                            <span className="link-with-icon">
                              <ExternalIcon />
                              Live Demo
                            </span>
                          </a>
                        )}
                        {currentProject.repo && (
                          <a
                            className={`btn ${currentProject.demo ? '' : 'btn-primary'}`}
                            href={currentProject.repo}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span className="link-with-icon">
                              <GitHubIcon />
                              {currentProject.frontendRepo ? 'Backend Source' : 'View Source'}
                            </span>
                          </a>
                        )}
                        {currentProject.frontendRepo && (
                          <a
                            className="btn"
                            href={currentProject.frontendRepo}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span className="link-with-icon">
                              <GitHubIcon />
                              Frontend Source
                            </span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {currentProject.video && (
                    <article className="card video-card">
                      <video className="project-video" controls preload="metadata">
                        <source src={currentProject.video} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </article>
                  )}

                  {currentProject.caseStudy && (
                    <article className="card">
                      <h3>Case Study</h3>
                      <CaseStudy caseStudy={currentProject.caseStudy} />
                    </article>
                  )}

                  <article className="card">
                    <h3>Highlights</h3>
                    <ul className="impact-list">
                      {currentProject.impact.map((line, idx) => (
                        <li key={`detail-impact-${idx}`}>{line}</li>
                      ))}
                    </ul>
                  </article>

                  <div className={`project-detail-grid ${currentProject.userManual ? '' : 'single'}`}>
                    {currentProject.architecture && (
                      <article className="card">
                        <h3>System Architecture</h3>
                        <ul>
                          {currentProject.architecture.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </article>
                    )}
                    {currentProject.userManual && (
                      <article className="card">
                        <h3>User Manual</h3>
                        <ul>
                          {currentProject.userManual.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                      </article>
                    )}
                  </div>
                </>
              ) : (
                <article className="card">
                  <h2>Project not found</h2>
                  <p>This project detail page does not exist.</p>
                </article>
              )}
            </div>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <div className="container footer-wrap">
          <span className="mono">pmk@dev:~$ echo "thanks for visiting"</span>
          <span className="footer-meta">© {new Date().getFullYear()} Phone Myat Ko Ko</span>
        </div>
      </footer>
      <Analytics />
    </>
  );
}
