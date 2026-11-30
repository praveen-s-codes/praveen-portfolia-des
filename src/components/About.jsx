import { ABOUT_DATA } from '../data/portfolioData';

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
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
