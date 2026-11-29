import { CERTIFICATIONS_DATA } from '../data/portfolioData';

export default function Certifications() {
  const hasCertificates = CERTIFICATIONS_DATA.length > 0;

  return (
    <section
      id="certifications"
      className="certifications section"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <h2 id="certifications-heading" className="section__title" data-reveal>
          Verified <span>Certifications</span>
        </h2>

        {hasCertificates ? (
          <div className="certifications__grid">
            {CERTIFICATIONS_DATA.map((cert, index) => (
              <article
                key={cert.id}
                className="cert__card"
                data-reveal
                style={{ '--stagger-delay': `${index * 80}ms` }}
              >
                {cert.image && (
                  <div className="cert__image-wrap">
                    <img
                      src={cert.image}
                      alt={cert.imageAlt || `${cert.title} certificate`}
                      className="cert__image"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="cert__body">
                  <div className="cert__meta">
                    <span className="cert__issuer">{cert.issuer}</span>
                    {cert.issueDate && (
                      <span className="cert__date">{cert.issueDate}</span>
                    )}
                  </div>

                  <h3 className="cert__title">{cert.title}</h3>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert__link"
                    >
                      View Certificate <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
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
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
            </div>
            <h3 className="empty-state-card__title">Certifications Coming Soon</h3>
            <p className="empty-state-card__text">
              Verified courses, design credentials, and technical certifications will be published here as they are completed.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
