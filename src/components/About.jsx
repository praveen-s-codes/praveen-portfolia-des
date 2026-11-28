import { ABOUT_DATA, HERO_DATA } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-heading">
      <div className="about__container container">
        <div className="about__data" data-reveal>
          <h2 id="about-heading" className="section__title about__title">
            <span>{ABOUT_DATA.titleHighlight}</span>
            <br />
            {ABOUT_DATA.titleRest}
          </h2>

          <p className="about__description">{ABOUT_DATA.description}</p>
          <p className="about__description about__approach">{ABOUT_DATA.approachNote}</p>

          <a
            href={HERO_DATA.resumeHref}
            download="Praveen_Resume.pdf"
            className="button"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Resume
          </a>
        </div>

        <div className="about__image" data-reveal>
          <div className="blob-animate about__blob" aria-hidden="true" />
          <div className="about__frame">
            <img
              src={ABOUT_DATA.image}
              alt={ABOUT_DATA.imageAlt}
              width={1024}
              height={768}
              className="about__profile"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
