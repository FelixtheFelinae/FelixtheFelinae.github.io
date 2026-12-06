import { useEffect, useSyncExternalStore } from "react";
import { RealToSim } from "./components/RealToSim";
import { LunarScene } from "./components/LunarScene";
import { ThemeToggle } from "./components/ThemeToggle";
import { homeCopy, homePaths, noteCopy, projectCopy, realToSimPath, type Locale } from "./siteCopy";

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
  </svg>
);

const ExternalIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M6 3h7v7M13 3 5 11M11 8v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
  </svg>
);

const sectionIds = ["about", "publications", "projects", "blog", "contact"];

function Navigation({ className, home, locale }: { className?: string; home: string; locale: Locale }) {
  const copy = homeCopy[locale];
  return (
    <nav className={className} aria-label={copy.navLabel}>
      {sectionIds.map((id, index) => <a href={`${home}#${id}`} key={id}>{copy.nav[index]}</a>)}
    </nav>
  );
}

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function LanguageLink({ locale, projectPage }: { locale: Locale; projectPage: boolean }) {
  const alternate = locale === "zh" ? "en" : "zh";
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash);
  const destination = homePaths[alternate] + (projectPage ? realToSimPath : hash);

  return (
    <a className="language-link" href={destination} hrefLang={alternate} lang={alternate}>
      {alternate === "zh" ? "中文" : "English"}
    </a>
  );
}

export function App({ projectPage, locale }: { projectPage: boolean; locale: Locale }) {
  const home = projectPage ? homePaths[locale] : "";
  const copy = homeCopy[locale];

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href={`${home}#home`} aria-label={copy.homeLabel}>
          Zimo Zhou
        </a>
        <div className="header-controls">
          <Navigation className="desktop-nav" home={home} locale={locale} />
          <details className="mobile-menu">
            <summary>{copy.menu}</summary>
            <Navigation home={home} locale={locale} />
          </details>
          <LanguageLink locale={locale} projectPage={projectPage} />
          <ThemeToggle label={copy.themeLabel} />
        </div>
      </header>

      {projectPage ? <RealToSim locale={locale} /> : <HomePage locale={locale} />}

      <footer>
        <span>© 2026 Zimo Zhou</span>
      </footer>
    </div>
  );
}

function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];

  useEffect(() => {
    // Direct links can arrive before React has rendered the section targets.
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <main id="home">
      <section className="hero" id="about" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{copy.field}</p>
          <h1 id="hero-title">Zimo Zhou</h1>
          <div className="intro">
            <p>{copy.education}</p>
            <p>
              {locale === "zh" ? "在南大 " : "Intern at "}
              <a href="https://www.soar-lab.org/">SOARLAB</a>
              {locale === "zh" ? " 实习" : ", NJU"}
            </p>
          </div>

          <div className="hero-links">
            <a className="primary-link" href="#projects">
              {copy.viewProjects} <ArrowIcon />
            </a>
            <a className="icon-link" href="https://github.com/FelixtheFelinae" target="_blank" rel="noreferrer">
              <GitHubIcon /> GitHub
            </a>
          </div>
        </div>

        <LunarScene portraitLabel={copy.avatarLabel} />
      </section>

      <section className="content-section" id="publications">
        <div className="section-heading">
          <div>
            {copy.research && <p className="section-label">{copy.research}</p>}
            <h2>{copy.nav[1]}</h2>
          </div>
          {copy.publicationIntro && <p className="section-intro">{copy.publicationIntro}</p>}
        </div>
        <div className="publication-status">
          <div>
            <h3>{copy.publicationStatus}</h3>
            <p>
              {copy.publicationNote}
            </p>
          </div>
          <a href="#projects">{copy.exploreProjects} <ArrowIcon /></a>
        </div>
      </section>

      <section className="content-section" id="projects">
        <div className="section-heading">
          <div>
            {copy.work && <p className="section-label">{copy.work}</p>}
            <h2>{copy.nav[2]}</h2>
          </div>
          <p className="section-intro">
            {copy.projectIntro}
          </p>
        </div>

        <div className="project-list">
          {projectCopy.map(({ href, accent, ...translations }) => {
            const internal = href === realToSimPath;
            const project = translations[locale];
            const body = (
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.status && <p className="project-status">{project.status}</p>}
                <ul aria-label={copy.topics(project.title)}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            );

            return (
              <a
                className={`project-card project-${accent}`}
                href={internal ? homePaths[locale] + href : href}
                target={internal ? undefined : "_blank"}
                rel={internal ? undefined : "noreferrer"}
                key={project.title}
              >
                {body}
                <span className="project-open" aria-hidden="true">
                  {internal ? <ArrowIcon /> : <ExternalIcon />}
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="content-section" id="blog">
        <div className="section-heading">
          <div>
            {copy.writing && <p className="section-label">{copy.writing}</p>}
            <h2>{copy.nav[3]}</h2>
          </div>
          <p className="section-intro">
            {copy.noteIntro}
          </p>
        </div>

        <div className="note-list">
          {noteCopy.map(({ href, ...translations }) => {
            const note = translations[locale];
            const body = (
              <>
                <div className="note-meta"><span>{note.type}</span><span>{note.date}</span></div>
                <h3>{note.title}</h3>
                <p>{note.summary}</p>
                {href && <span className="note-arrow"><ExternalIcon /></span>}
              </>
            );

            return href ? (
              <a className="note-row" href={href} target="_blank" rel="noreferrer" key={note.title}>
                {body}
              </a>
            ) : (
              <article className="note-row" key={note.title}>{body}</article>
            );
          })}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-grid">
          <h2>{copy.nav[4]}</h2>
          <div>
            <p>
              {copy.contact}
            </p>
            <a className="primary-link" href="https://github.com/FelixtheFelinae" target="_blank" rel="noreferrer">
              {copy.contactLink} <ExternalIcon />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
