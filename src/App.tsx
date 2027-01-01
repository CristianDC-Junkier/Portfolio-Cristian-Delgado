import { useEffect, useState } from 'react';
import {
  CERTIFICATES,
  DRIVING_LICENSE,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  RESEARCH,
  SKILLS,
  SOFT_SKILLS,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
  type Theme,
} from './data/portfolioData';
import './App.css';
import { TypingText } from './components/TypingText';
import { NotFound } from './components/NotFound';

const FILTER_LABELS: Record<ProjectCategory, Record<Lang, string>> = {
  all: { es: 'Todos', en: 'All' },
  backend: { es: 'Backend', en: 'Backend' },
  frontend: { es: 'Frontend', en: 'Frontend' },
  cloud: { es: 'Cloud', en: 'Cloud' },
  big_data: { es: 'Big Data', en: 'Big Data' },
  ai_ml: { es: 'IA & ML', en: 'AI & ML' },
  sql: { es: 'SQL', en: 'SQL' },
  xr: { es: 'VR / MR', en: 'VR / MR' },
};

const HERO_PHRASES: Record<Lang, string[]> = {
  es: [
    'Soy Cristian Delgado Cruz',
    'Soy Ingeniero Software',
    'Backend, APIs & Cloud',
    'Profesor Sustituto · UHU',
    'Máster en Big Data & Cloud',
  ],
  en: [
    "I'm Cristian Delgado Cruz",
    "I'm a Software Engineer",
    'Backend, APIs & Cloud',
    'Adjunct Professor · UHU',
    'Big Data & Cloud MSc',
  ],
};

function resolvePublicAsset(path: string): string {
  if (path.startsWith('./')) {
    return `${import.meta.env.BASE_URL}${path.slice(2)}`;
  }
  return path;
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const saved = window.localStorage.getItem('portfolio-lang');
  return saved === 'en' || saved === 'es' ? saved : 'es';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [showNotFound, setShowNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;

    const from404 = window.sessionStorage.getItem('redirected_from_404') === 'true';
    if (from404) {
      window.sessionStorage.removeItem('redirected_from_404');
      return true;
    }

    const basePath = import.meta.env.BASE_URL;
    const normalizedBase = basePath.replace(/\/+$/, '') || '/';
    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';

    if (normalizedPath !== normalizedBase) {
      window.history.replaceState(null, '', basePath);
      return true;
    }

    return false;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      window.localStorage.setItem('portfolio-theme', next);
      return next;
    });
  };

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === 'es' ? 'en' : 'es';
      window.localStorage.setItem('portfolio-lang', next);
      return next;
    });
    setMenuOpen(false);
  };

  const cvHref = resolvePublicAsset(PROFILE.cvPath);

  const filteredProjects =
    category === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(category));

  const selectedImageHref = selectedProject?.imageUrl
    ? resolvePublicAsset(selectedProject.imageUrl)
    : undefined;

  const selectedHighlights = selectedProject?.highlights?.[lang] ?? [];

  if (showNotFound) {
    return (
      <NotFound
        lang={lang}
        onReturn={() => {
          setShowNotFound(false);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }}
      />
    );
  }

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
            Cristian<span>.dev</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#experience">{lang === 'es' ? 'Trabajo' : 'Work'}</a>
            <a href="#research">{lang === 'es' ? 'Investigación' : 'Research'}</a>
            <a href="#education">{lang === 'es' ? 'Formación' : 'Education'}</a>
            <a href="#projects">{lang === 'es' ? 'Proyectos' : 'Projects'}</a>
            <a href="#profile-extras">{lang === 'es' ? 'Perfil' : 'Profile'}</a>
            <a href="#contact">{lang === 'es' ? 'Contacto' : 'Contact'}</a>
          </nav>

          <button
            type="button"
            className="menu-toggle-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={
              menuOpen
                ? lang === 'es'
                  ? 'Cerrar menú'
                  : 'Close menu'
                : lang === 'es'
                  ? 'Abrir menú'
                  : 'Open menu'
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`hamburger-lines ${menuOpen ? 'open' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
            <div className="container mobile-nav-inner">
              <a href="#experience" onClick={() => setMenuOpen(false)}>
                {lang === 'es' ? 'Trabajo' : 'Work'}
              </a>
              <a href="#research" onClick={() => setMenuOpen(false)}>
                {lang === 'es' ? 'Investigación' : 'Research'}
              </a>
              <a href="#education" onClick={() => setMenuOpen(false)}>
                {lang === 'es' ? 'Formación' : 'Education'}
              </a>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                {lang === 'es' ? 'Proyectos' : 'Projects'}
              </a>
              <a href="#profile-extras" onClick={() => setMenuOpen(false)}>
                {lang === 'es' ? 'Perfil' : 'Profile'}
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                {lang === 'es' ? 'Contacto' : 'Contact'}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="container">
        <section className="hero">
          <p className="hero-eyebrow">{lang === 'es' ? 'Hola, mundo.' : 'Hello, world.'}</p>
          <h1>
            <TypingText phrases={HERO_PHRASES[lang]} />
          </h1>
          <p className="hero-role">{PROFILE.role[lang]}</p>
          <p className="hero-bio">{PROFILE.bio[lang]}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              {lang === 'es' ? 'Ver proyectos' : 'View projects'}
            </a>
            <a
              href={cvHref}
              className="btn"
              download="CV-Cristian-Delgado-Cruz.pdf"
            >
              {lang === 'es' ? 'Descargar CV' : 'Download CV'}
            </a>
            <a href={PROFILE.github} className="btn" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={PROFILE.zenodoDoi} className="btn" target="_blank" rel="noreferrer">
              {lang === 'es' ? 'Publicación (DOI)' : 'Publication (DOI)'}
            </a>
          </div>

          <div className="metrics-grid">
            {PROFILE.metrics.map((m) => (
              <div key={m.value} className="metric-card">
                <div className="metric-value">{m.value}</div>
                <div className="metric-label">{m.label[lang]}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <h2 className="section-title">
            {lang === 'es' ? 'Experiencia Laboral' : 'Work Experience'}
          </h2>
          <div className="timeline">
            {EXPERIENCE.map((item) => (
              <article key={item.organization} className="exp-card">
                <div className="exp-header">
                  <h3>{item.role[lang]}</h3>
                  <span className="exp-period">{item.period[lang]}</span>
                </div>
                <div className="exp-org">
                  {item.organization} · {item.location}
                </div>
                <ul className="exp-list">
                  {item.highlights[lang].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="section">
          <h2 className="section-title">
            {lang === 'es' ? 'Investigación' : 'Research'}
          </h2>
          <div className="timeline">
            {RESEARCH.map((item) => (
              <article key={item.organization} className="exp-card">
                <div className="exp-header">
                  <h3>{item.role[lang]}</h3>
                  <span className="exp-period">{item.period[lang]}</span>
                </div>
                <div className="exp-org">
                  {item.organization} · {item.location}
                </div>
                <ul className="exp-list">
                  {item.highlights[lang].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <h2 className="section-title">
            {lang === 'es' ? 'Formación' : 'Education'}
          </h2>
          <div className="timeline">
            {EDUCATION.map((item) => (
              <article key={item.degree.es} className="exp-card">
                <div className="exp-header">
                  <h3>{item.degree[lang]}</h3>
                  <span className="exp-period">{item.period[lang]}</span>
                </div>
                <div className="exp-org">
                  {item.institution} · {item.location}
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>{item.notes[lang]}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <h2 className="section-title">
            {lang === 'es' ? 'Stack Técnico' : 'Technical Stack'}
          </h2>
          <div className="skills-grid">
            {SKILLS.map((group) => (
              <div key={group.title.es} className="skill-card">
                <h3>{group.title[lang]}</h3>
                <div className="tags">
                  {group.items.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="section-title">
            {lang === 'es' ? 'Proyectos Destacados' : 'Featured Projects'}
          </h2>

          <div className="filters">
            {(Object.keys(FILTER_LABELS) as ProjectCategory[]).map((cat) => (
              <button
                type="button"
                key={cat}
                className={`filter-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {FILTER_LABELS[cat][lang]}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div>
                  <div className="project-top">
                    <h3>{project.title[lang]}</h3>
                    <span className="project-year">{project.year[lang]}</span>
                  </div>
                  <p className="project-summary">{project.summary[lang]}</p>
                </div>
                <div className="tags">
                  <span className="tag">
                    {project.visibility === 'private'
                      ? lang === 'es'
                        ? 'Privado'
                        : 'Private'
                      : lang === 'es'
                        ? 'Público'
                        : 'Public'}
                  </span>
                  {project.stack.slice(0, 3).map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="profile-extras" className="section">
          <h2 className="section-title">
            {lang === 'es'
              ? 'Certificados, Soft Skills e Idiomas'
              : 'Certifications, Soft Skills & Languages'}
          </h2>

          <div className="cert-list" style={{ marginBottom: '1.15rem' }}>
            {CERTIFICATES.map((cert) => (
              <div key={cert.title.es} className="cert-item">
                <div className="cert-main">
                  <span>{cert.title[lang]}</span>
                  {cert.skills && (
                    <div className="cert-skills">
                      {cert.skills[lang].map((skill) => (
                        <span key={skill} className="tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <span className="cert-date">{cert.date[lang]}</span>
              </div>
            ))}
          </div>

          <div className="two-col-grid">
            <div className="skill-card">
              <h3>Soft Skills</h3>
              <div className="tags">
                {SOFT_SKILLS[lang].map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <h3>{lang === 'es' ? 'Idiomas' : 'Languages'}</h3>
              {LANGUAGES.map((item) => (
                <div key={item.name.es} className="lang-row">
                  <span>{item.name[lang]}</span>
                  <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    {item.level[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="extra-note-card">
            <strong>{DRIVING_LICENSE.title[lang]}</strong>
            <span className="cert-date">{DRIVING_LICENSE.date[lang]}</span>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact-box">
            <div>
              <h2>{lang === 'es' ? '¿Hablamos?' : 'Let’s talk'}</h2>
              <p style={{ color: 'var(--muted)' }}>
                {lang === 'es'
                  ? 'Abierto a oportunidades en desarrollo de software, backend, datos o bases de datos.'
                  : 'Open to opportunities in software engineering, backend, data, or database roles.'}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                {lang === 'es' ? 'Enviar correo' : 'Email me'}
              </a>
              <a href={PROFILE.linkedin} className="btn" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {PROFILE.name} · Huelva, España
        </div>
      </footer>

      <button
        type="button"
        className={`scroll-top-fab ${showScrollTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={lang === 'es' ? 'Volver arriba' : 'Scroll to top'}
      >
        <span className="arrow-up" aria-hidden="true" />
      </button>

      <div className="floating-controls" role="group" aria-label="Theme and language">
        <button
          type="button"
          className="theme-celestial-btn"
          onClick={toggleTheme}
          aria-label={
            theme === 'dark'
              ? lang === 'es'
                ? 'Cambiar a modo claro'
                : 'Switch to light mode'
              : lang === 'es'
                ? 'Cambiar a modo oscuro'
                : 'Switch to dark mode'
          }
          title={theme === 'dark' ? 'Claro / Light' : 'Oscuro / Dark'}
        >
          <span className="celestial-body" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="floating-lang-btn"
          onClick={toggleLang}
          aria-label="Toggle language"
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </div>

      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="project-top">
              <h3>{selectedProject.title[lang]}</h3>
              <span className="project-year">{selectedProject.year[lang]}</span>
            </div>
            <div className="modal-meta">
              {selectedProject.role ? `${selectedProject.role[lang]} · ` : ''}
              {selectedProject.visibility === 'private'
                ? lang === 'es'
                  ? 'Repositorio privado'
                  : 'Private repository'
                : lang === 'es'
                  ? 'Repositorio público'
                  : 'Public repository'}
            </div>

            {selectedImageHref && (
              <img
                src={selectedImageHref}
                alt={selectedProject.imageAlt?.[lang] ?? selectedProject.title[lang]}
                className="modal-image"
              />
            )}

            <p>{selectedProject.details[lang]}</p>

            {selectedHighlights.length > 0 && (
              <ul className="modal-list">
                {selectedHighlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}

            <div className="tags">
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              {selectedProject.visibility === 'public' && selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  GitHub
                </a>
              )}
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedProject(null)}
              >
                {lang === 'es' ? 'Cerrar' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
