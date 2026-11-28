import { HERO_DATA } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-rule" aria-hidden="true" />
            {HERO_DATA.eyebrow}
          </p>

          <h1 id="hero-heading" className="hero-headline">
            Designing ideas.
            <br />
            <span className="hero-headline-accent">Building</span> digital experiences.
          </h1>

          <p className="hero-intro">{HERO_DATA.intro}</p>

          <div className="hero-actions">
            <a href={HERO_DATA.primaryCta.href} className="btn btn-primary">
              {HERO_DATA.primaryCta.label}
              <span aria-hidden="true">→</span>
            </a>
            <a href={HERO_DATA.secondaryCta.href} className="btn btn-secondary">
              {HERO_DATA.secondaryCta.label}
            </a>
            <a
              href={HERO_DATA.resumeCta.href}
              download="Praveen_Resume.pdf"
              className="btn btn-secondary"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {HERO_DATA.resumeCta.label}
            </a>
          </div>
        </div>

        <aside className="hero-visual" aria-label="UI/UX Designer and Frontend Developer workspace">
          <div className="hero-visual-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-workspace.jpg`}
              alt="UI/UX Designer and Frontend Developer workspace showcasing web design, code editor, and creative tools"
              width={1024}
              height={768}
              className="hero-visual-image"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
