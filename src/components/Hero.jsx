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
