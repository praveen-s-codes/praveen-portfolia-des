import { CONTACT_DATA, HERO_DATA } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="home section" aria-labelledby="hero-heading">
      <div className="home__shadow" aria-hidden="true" />

      <div className="home__container container">
        {/* Left: Greeting, Name, Intro & CTAs */}
        <div className="home__data">
          <span className="home__greeting">{HERO_DATA.greeting}</span>
          <h1 id="hero-heading" className="home__name">
            {HERO_DATA.name}
          </h1>
          <p className="home__headline">{HERO_DATA.headline}</p>
          <p className="home__intro">{HERO_DATA.intro}</p>

          <div className="home__actions">
            <a href="#projects" className="button">
              View My Work <span aria-hidden="true">→</span>
            </a>
            <a
              href={HERO_DATA.resumeHref}
              download="Praveen_Resume.pdf"
              className="button button--ghost"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>

        {/* Center: Profile Image with Ambient Blob Glow */}
        <div className="home__image">
          <div className="blob-animate home__blob" aria-hidden="true" />
          <div className="home__profile-frame">
            <img
              src={HERO_DATA.profileImage}
              alt={HERO_DATA.profileAlt}
              className="home__profile"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        {/* Right: Role & Social Links */}
        <div className="home__info">
          <span className="home__split">{HERO_DATA.splitLabel}</span>
          <h2 className="home__profession-1">{HERO_DATA.roleLine1}</h2>
          <h2 className="home__profession-2">{HERO_DATA.roleLine2}</h2>

          <div className="home__social" aria-label="Social links">
            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-link"
              aria-label="LinkedIn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href={CONTACT_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-link"
              aria-label="GitHub"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="home__social-link"
              aria-label="Email"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
