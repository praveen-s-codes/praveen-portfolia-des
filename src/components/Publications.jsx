import { PUBLICATIONS_DATA } from '../data/portfolioData';

export default function Publications() {
  const hasPublications = PUBLICATIONS_DATA.length > 0;

  return (
    <section
      id="publications"
      className="publications section"
      aria-labelledby="publications-heading"
    >
      <div className="container">
        <h2 id="publications-heading" className="section__title" data-reveal>
          Technical <span>Publications</span>
        </h2>

        {hasPublications ? (
          <div className="publications__list">
            {PUBLICATIONS_DATA.map((pub, index) => (
              <article
                key={pub.id}
                className="publication__card"
                data-reveal
                style={{ '--stagger-delay': `${index * 80}ms` }}
              >
                <div className="publication__meta">
                  {pub.date && <span className="publication__date">{pub.date}</span>}
                  {pub.sourceName && (
                    <span className="publication__source">{pub.sourceName}</span>
                  )}
                </div>

                <h3 className="publication__title">{pub.title}</h3>
                {pub.description && (
                  <p className="publication__description">{pub.description}</p>
                )}

                {pub.sourceUrl && (
                  <a
                    href={pub.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="publication__link"
                  >
                    Read Publication <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state-card" data-reveal>
            <div className="empty-state-card__icon" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                <line x1="8" y1="7" x2="16" y2="7" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </div>
            <h3 className="empty-state-card__title">No Publications Listed Yet</h3>
            <p className="empty-state-card__text">
              Articles, UI/UX case-study write-ups, and technical notes will appear here once published.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
