import { useEffect, useMemo, useState } from 'react';
import { contact, filters, projects } from './data';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

const PROJECT_USER_MANUALS = {
  'JavaFX Asteroids with Boss Stage': [
    'Use A, W, S, D keys for movement.',
    'Use left and right arrow keys for rotation.',
    'Press Space to shoot.',
    'Press B to use bombs.',
    'You start with 3 lives and 3 bombs.',
    'You lose a life when colliding with an enemy or enemy bullet.',
    'You win by defeating the final boss.'
  ]
};

const PROJECT_ARCHITECTURES = {
  'JavaFX Asteroids with Boss Stage': [
    'Built with JavaFX as a desktop application.',
    'Packaged and distributed as a runnable JAR file.'
  ]
};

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

const projectsWithLinks = projects.map((project) => ({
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

function GitHubIcon() {
  return (
    <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.17 19.49c.5.09.68-.22.68-.49v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.1-1.47-1.1-1.47-.9-.61.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.88 1.51 2.31 1.08 2.87.82.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.4-2 1.03-2.71-.1-.25-.45-1.28.1-2.67 0 0 .85-.27 2.78 1.03a9.58 9.58 0 0 1 5.06 0c1.93-1.3 2.78-1.03 2.78-1.03.55 1.39.2 2.42.1 2.67.63.71 1.03 1.61 1.03 2.71 0 3.84-2.34 4.69-4.57 4.93.36.32.68.95.68 1.92V21c0 .27.18.58.69.49A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function ProjectCard({ project, onViewDetails }) {
  return (
    <article className="card project-card">
      <div className="project-card-top">
        <span className="project-badge mono">{project.category}</span>
        {project.year && <span className="project-year mono">{project.year}</span>}
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span className="tag" key={`${project.title}-${tag}`}>
            {tag}
          </span>
        ))}
      </div>
      <ul className="impact-list">
        {project.impact.map((line, idx) => (
          <li key={`${project.title}-impact-${idx}`}>{line}</li>
        ))}
      </ul>
      <div className="button-row">
        <button className="btn btn-primary tiny" type="button" onClick={() => onViewDetails(project.slug)}>
          View details
        </button>
        {project.repo && (
          <a className="btn tiny" target="_blank" rel="noreferrer" href={project.repo}>
            <span className="link-with-icon">
              <GitHubIcon />
              Code
            </span>
          </a>
        )}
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
                  <span className="cursor-dot"></span>Software Engineering Student
                </p>
                <h1>Phone Myat Ko Ko</h1>
                <p className="subtitle">Backend Engineering &amp; Applied AI</p>
                <p className="hero-lede">
                  I design APIs, structure data pipelines, and integrate machine learning models into
                  practical systems &mdash; with a bias toward measurement, correctness, and shipping small
                  but complete deliverables.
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
                  <span className="terminal-title mono">status --student</span>
                </div>
                <ul className="terminal-body">
                  <li>
                    <span>Location</span>
                    <strong>Chiang Mai, Thailand</strong>
                  </li>
                  <li>
                    <span>Current focus</span>
                    <strong>NLP, RAG, Information Retrieval, Agentic AI</strong>
                  </li>
                  <li>
                    <span>Tooling</span>
                    <strong>WSL, AWS, Git, Linux</strong>
                  </li>
                </ul>
              </aside>
            </div>
          </section>

          <section id="projects" className="section section-observe">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow mono">01 &mdash; Selected Work</p>
                <h2>Featured Projects</h2>
                <p>
                  Projects chosen to show end-to-end engineering: problem framing, implementation, and honest
                  failure analysis.
                </p>
              </div>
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
                <p className="eyebrow mono">02 &mdash; Focus Areas</p>
                <h2>Skills</h2>
              </div>
              <div className="skills-grid">
                <article className="card">
                  <h3>Programming Languages</h3>
                  <ul className="proof-list">
                    <li>Python</li>
                    <li>JavaScript</li>
                    <li>Java</li>
                    <li>SQL</li>
                    <li>NoSQL</li>
                  </ul>
                </article>
                <article className="card">
                  <h3>Frameworks</h3>
                  <ul className="proof-list">
                    <li>Spring Boot</li>
                    <li>Django</li>
                    <li>Vue.js</li>
                    <li>Express.js</li>
                    <li>React</li>
                    <li>FastAPI</li>
                  </ul>
                </article>
                <article className="card">
                  <h3>Focus Areas</h3>
                  <ul className="proof-list">
                    <li>Backend Engineering</li>
                    <li>REST API Design</li>
                    <li>Information Retrieval</li>
                    <li>Machine Learning &amp; NLP</li>
                    <li>Intelligent Automation</li>
                  </ul>
                </article>
                <article className="card">
                  <h3>Tools &amp; Platforms</h3>
                  <ul className="proof-list">
                    <li>Git</li>
                    <li>Docker</li>
                    <li>Ubuntu / Linux</li>
                    <li>AWS</li>
                    <li>MongoDB</li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          <section id="about" className="section section-observe">
            <div className="container narrow">
              <div className="section-heading">
                <p className="eyebrow mono">03 &mdash; Profile</p>
                <h2>About</h2>
              </div>
              <p>
                I am focused on backend engineering and applied AI, with particular interest in NLP,
                information retrieval, and intelligent automation. I like problems where the hard part is
                measuring whether a system actually works &mdash; not just whether it runs.
              </p>
              <ul className="values">
                <li>correctness &gt; cleverness</li>
                <li>measurement and failure analysis</li>
                <li>small but complete deliverables</li>
              </ul>
            </div>
          </section>

          <section id="contact" className="section section-observe">
            <div className="container narrow">
              <div className="section-heading">
                <p className="eyebrow mono">04 &mdash; Get In Touch</p>
                <h2>Contact</h2>
                <p>Open to internships and collaboration in backend engineering and applied AI.</p>
              </div>
              <div className="contact-panel card">
                <a className="btn btn-primary" href={`mailto:${contact.email}`}>
                  <span className="link-with-icon">
                    <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 3.2-7.47 5.98a.85.85 0 0 1-1.06 0L4 8.2V17h16V8.2Zm-1.6-1.5H5.6L12 11.8l6.4-5.1Z" />
                    </svg>
                    Email
                  </span>
                </a>
                <div className="contact-links">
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
                    <div className="tag-row detail-tags">
                      {currentProject.tags.map((tag) => (
                        <span className="tag" key={`${currentProject.title}-${tag}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    {currentProject.repo && (
                      <div className="cta-row">
                        <a className="btn btn-primary" href={currentProject.repo} target="_blank" rel="noreferrer">
                          <span className="link-with-icon">
                            <GitHubIcon />
                            View Source
                          </span>
                        </a>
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

                  <div className="project-detail-grid">
                    <article className="card">
                      <h3>{PROJECT_USER_MANUALS[currentProject.title] ? 'User Manual' : 'Getting Started'}</h3>
                      {PROJECT_USER_MANUALS[currentProject.title] ? (
                        <ul>
                          {PROJECT_USER_MANUALS[currentProject.title].map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                      ) : (
                        <ol>
                          <li>Open the project repository and follow the setup instructions.</li>
                          <li>Configure the required environment variables and dependencies.</li>
                          <li>Run the app or service and verify the core workflow with sample input.</li>
                        </ol>
                      )}
                    </article>
                    <article className="card">
                      <h3>System Architecture</h3>
                      {PROJECT_ARCHITECTURES[currentProject.title] ? (
                        <ul>
                          {PROJECT_ARCHITECTURES[currentProject.title].map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <>
                          <p>
                            A modular structure with clear separation between interface, business logic, and
                            data or model layers.
                          </p>
                          <ul>
                            <li>Input layer: receives requests or source data.</li>
                            <li>Processing layer: applies core logic, rules, or ML components.</li>
                            <li>Output layer: returns results through API responses or UI views.</li>
                          </ul>
                        </>
                      )}
                    </article>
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
    </>
  );
}
