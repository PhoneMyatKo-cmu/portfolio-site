import React, { useEffect, useMemo, useRef, useState } from 'react';
import { filters, projects } from './data';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

const thoughtModules = import.meta.glob('./thoughts/*.mdx', { eager: true });
const thoughtPosts = Object.entries(thoughtModules)
  .map(([path, mod]) => {
    const slug = path.split('/').pop().replace(/\.mdx$/, '');
    return {
      slug,
      meta: mod.meta || { title: slug, excerpt: '', date: '' },
      Component: mod.default
    };
  })
  .sort((a, b) => String(b.meta.date || '').localeCompare(String(a.meta.date || '')));

const featured = projects.slice(0, 3);
const secondary = projects.slice(3);

function parseRoute(pathname) {
  if (pathname === '/thoughts' || pathname === '/thoughts/') {
    return { name: 'thoughts', slug: null };
  }

  if (pathname.startsWith('/thoughts/')) {
    const slug = decodeURIComponent(pathname.slice('/thoughts/'.length));
    return { name: 'thought-detail', slug };
  }

  return { name: 'home', slug: null };
}

function ProjectCard({ project, onOpenCaseStudy }) {
  return (
    <article className="card project-card">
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
        <a className="btn tiny" target="_blank" rel="noreferrer" href={project.links.repo}>
          GitHub
        </a>
        <a className="btn tiny" target="_blank" rel="noreferrer" href={project.links.demo}>
          Demo
        </a>
        <button className="btn tiny" type="button" onClick={() => onOpenCaseStudy(project)}>
          Case Study
        </button>
      </div>
    </article>
  );
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.pathname));
  const [activeFilter, setActiveFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [caseStudyProject, setCaseStudyProject] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const modalRef = useRef(null);

  const isHomePage = route.name === 'home';

  const filteredFeatured = useMemo(
    () => featured.filter((project) => activeFilter === 'All' || project.category === activeFilter),
    [activeFilter]
  );

  const filteredSecondary = useMemo(
    () => secondary.filter((project) => activeFilter === 'All' || project.category === activeFilter),
    [activeFilter]
  );

  const currentThought = route.name === 'thought-detail' ? thoughtPosts.find((post) => post.slug === route.slug) : null;

  function navigateTo(path) {
    window.history.pushState({}, '', path);
    setRoute(parseRoute(path));
    setMenuOpen(false);
    if (path === '/' || path === '/thoughts') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0 });
    }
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
      { threshold: 0.15 }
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

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    if (caseStudyProject) {
      modal.showModal();
    } else if (modal.open) {
      modal.close();
    }
  }, [caseStudyProject]);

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
            {isHomePage && (
              <a
                href="/thoughts"
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo('/thoughts');
                }}
              >
                Thoughts
              </a>
            )}
            {!isHomePage && (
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
                <a href="/thoughts" className="active" onClick={(event) => event.preventDefault()}>
                  Thoughts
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
            <div className="container hero-grid">
              <div>
                <p className="eyebrow mono">Software Engineering Student</p>
                <h1>Phone Myat Ko Ko</h1>
                <p className="subtitle">Software Engineering Student · Backend Engineering & Applied AI</p>
                <p>
                  I focus on backend engineering and applied AI. My work involves designing APIs, structuring data
                  pipelines, and integrating machine learning models into practical systems.
                </p>
                <div className="cta-row">
                  <a className="btn btn-primary" href="#projects">
                    View Projects
                  </a>
                  <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">
                    Download Resume
                  </a>
                  <a className="icon-link" href="mailto:phonemyat@example.com" aria-label="Email">
                    @
                  </a>
                  <a className="icon-link" href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
                    GH
                  </a>
                  <a
                    className="icon-link"
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    IN
                  </a>
                </div>
              </div>
              <aside className="status-panel" aria-label="Current status">
                <p className="mono prompt">status --student</p>
                <ul>
                  <li>
                    <span>Location</span>
                    <strong>Chiang Mai, Thailand</strong>
                  </li>
                  <li>
                    <span>Current focus</span>
                    <strong>OS (segmentation to paging), C HTTP server, IR ranking</strong>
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
                <p className="eyebrow mono">Selected Work</p>
                <h2>Featured Projects</h2>
                <p>
                  Projects selected to show end-to-end engineering: problem framing, implementation, and failure analysis.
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
                  <ProjectCard key={project.title} project={project} onOpenCaseStudy={setCaseStudyProject} />
                ))}
              </div>
              <h3 className="subheading">Secondary Projects</h3>
              <div className="project-grid secondary">
                {filteredSecondary.map((project) => (
                  <ProjectCard key={project.title} project={project} onOpenCaseStudy={setCaseStudyProject} />
                ))}
              </div>
            </div>
          </section>

          <section id="skills" className="section section-observe">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow mono">Focus Areas</p>
                <h2>Skills</h2>
              </div>
              <div className="skills-grid">
                <article className="card">
                  <h3>Systems Track</h3>
                  <ul className="proof-list">
                    <li>
                      <strong>C (learning deep), memory model basics, segmentation/paging concepts</strong>{' '}
                      <a
                        href="/thoughts"
                        onClick={(event) => {
                          event.preventDefault();
                          navigateTo('/thoughts');
                        }}
                      >
                        Proof
                      </a>
                    </li>
                    <li>
                      <strong>Networking tooling: Nmap, HTTP fundamentals</strong>{' '}
                      <a
                        href="/thoughts"
                        onClick={(event) => {
                          event.preventDefault();
                          navigateTo('/thoughts');
                        }}
                      >
                        Proof
                      </a>
                    </li>
                    <li>
                      <strong>Linux/WSL workflows</strong> <a href="#about">Proof</a>
                    </li>
                  </ul>
                </article>
                <article className="card">
                  <h3>Applied Track</h3>
                  <ul className="proof-list">
                    <li>
                      <strong>IR ranking (BM25/PageRank), data pipelines</strong> <a href="#projects">Proof</a>
                    </li>
                    <li>
                      <strong>CV video analytics (detection/tracking/highlights)</strong> <a href="#projects">Proof</a>
                    </li>
                    <li>
                      <strong>Practical web APIs (Flask/Django)</strong> <a href="#projects">Proof</a>
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          <section id="about" className="section section-observe">
            <div className="container narrow">
              <div className="section-heading">
                <p className="eyebrow mono">Profile</p>
                <h2>About</h2>
              </div>
              <p>
                I am focused on backend engineering and applied AI, with particular interest in NLP, information
                retrieval, and intelligent automation.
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
                <p className="eyebrow mono">Get In Touch</p>
                <h2>Contact</h2>
              </div>
              <div className="contact-panel card">
                <a className="btn btn-primary" href="mailto:phonemyat@example.com">
                  Email
                </a>
                <div className="contact-links">
                  <a href="https://github.com" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {route.name === 'thoughts' && (
        <main id="main">
          <section className="section section-observe visible">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow mono">Writing</p>
                <h2>Thoughts</h2>
                <p>Short notes on systems learning, debugging, and practical engineering tradeoffs.</p>
              </div>
              <div className="notes-grid">
                {thoughtPosts.map((post) => (
                  <article className="card" key={post.slug}>
                    <h3>{post.meta.title}</h3>
                    <p>{post.meta.excerpt}</p>
                    <button className="btn tiny" type="button" onClick={() => navigateTo(`/thoughts/${post.slug}`)}>
                      Read post
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {route.name === 'thought-detail' && (
        <main id="main">
          <section className="section section-observe visible">
            <div className="container narrow">
              <div className="section-heading">
                <p className="eyebrow mono">Thought</p>
                <button className="btn tiny" type="button" onClick={() => navigateTo('/thoughts')}>
                  Back to Thoughts
                </button>
              </div>
              {currentThought ? (
                <article className="card thought-article">
                  <currentThought.Component />
                </article>
              ) : (
                <article className="card">
                  <h2>Post not found</h2>
                  <p>This thought does not exist.</p>
                </article>
              )}
            </div>
          </section>
        </main>
      )}

      <dialog
        ref={modalRef}
        id="caseModal"
        className="case-modal"
        onClose={() => setCaseStudyProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setCaseStudyProject(null);
        }}
      >
        <article>
          <h3>{caseStudyProject?.title}</h3>
          <p>{caseStudyProject?.caseStudy}</p>
          <button className="btn tiny" type="button" onClick={() => setCaseStudyProject(null)}>
            Close
          </button>
        </article>
      </dialog>
    </>
  );
}

