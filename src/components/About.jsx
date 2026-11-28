import { ABOUT_DATA } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-layout">
          <div className="about-content" data-reveal>
            <div className="about-header">
              <p className="section-kicker">
                <span className="section-kicker-index">{ABOUT_DATA.index}</span>
                <span>/ {ABOUT_DATA.kicker}</span>
              </p>
              <h2 id="about-heading" className="section-title">
                {ABOUT_DATA.title}
              </h2>
            </div>

            <div className="about-narrative">
              <p className="about-lead">{ABOUT_DATA.lead}</p>
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index} className="about-body">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-pillars">
              <h3 className="about-pillars-heading">Design &amp; Development Philosophy</h3>
              <ol className="pillar-list">
                {ABOUT_DATA.pillars.map((pillar) => (
                  <li key={pillar.number} className="pillar-item">
                    <span className="pillar-number">{pillar.number}</span>
                    <div>
                      <h4 className="pillar-title">{pillar.title}</h4>
                      <p className="pillar-desc">{pillar.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="about-media" data-reveal>
            <figure className="about-portrait-frame">
              <img
                src={`${import.meta.env.BASE_URL}images/WhatsApp%20Image%202026-11-27%20at%209.52.46%20PM.jpeg`}
                alt="Portrait of Praveen, UI/UX Developer and Frontend Developer"
                className="about-portrait"
                loading="lazy"
              />
              <figcaption className="about-portrait-caption">
                <span>PRAVEEN</span>
                <span className="about-portrait-role">B.Tech IT</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
