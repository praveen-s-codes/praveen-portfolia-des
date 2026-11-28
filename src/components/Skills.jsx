import { SKILLS_BENTO, SKILLS_INTRO } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section skills-bento-section" aria-labelledby="skills-heading">
      <div className="container">
        <header className="bento-intro" data-reveal>
          <p className="bento-kicker">{SKILLS_INTRO.label}</p>
          <h2 id="skills-heading" className="bento-heading">
            {SKILLS_INTRO.title}
          </h2>
          <p className="bento-subtitle">{SKILLS_INTRO.description}</p>
        </header>

        <div className="bento-grid" data-reveal>
          {SKILLS_BENTO.map((card) => {
            const hasImage = Boolean(card.image);

            return (
              <article
                key={card.id}
                className={`bento-card bento-card--${card.id} ${hasImage ? 'bento-card--has-media' : ''}`}
                aria-labelledby={`bento-title-${card.id}`}
              >
                <div className="bento-card-content">
                  <div className="bento-card-top">
                    <span className="bento-card-index">{card.number}</span>
                    {card.variant === 'exploring' && (
                      <span className="bento-badge">Exploring</span>
                    )}
                  </div>

                  <div className="bento-card-body">
                    <h3 id={`bento-title-${card.id}`} className="bento-card-title">
                      {card.title}
                    </h3>
                    <p className="bento-card-desc">{card.description}</p>
                  </div>

                  <ul className="bento-tags" aria-label={`${card.title} skills`}>
                    {card.skills.map((skill) => (
                      <li key={skill} className="bento-tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                {hasImage && (
                  <div className="bento-card-media">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      width={682}
                      height={1024}
                      className="bento-card-image"
                      loading="lazy"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
