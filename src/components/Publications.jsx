import { PUBLICATIONS_DATA } from '../data/portfolioData';

function IconEye() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconDownload() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function IconExternal() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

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
          Research &amp; <span>Publications</span>
        </h2>

        {hasPublications ? (
          <div className="publications__list">
            {PUBLICATIONS_DATA.map((pub, index) => {
              const conferenceName = pub.conference || pub.sourceName;
              const abstractText = pub.abstract || pub.description;
              const officialUrl = pub.doiUrl || pub.sourceUrl;
              const thumbnail = pub.previewImage || pub.image;
              const viewUrl = pub.pdfUrl || officialUrl;
              const authorsText = Array.isArray(pub.authors)
                ? pub.authors.join(', ')
                : pub.authors;

              return (
                <article
                  key={pub.id}
                  className={`publication__card${thumbnail || pub.pdfUrl ? ' publication__card--with-preview' : ''}`}
                  data-reveal
                  style={{ '--stagger-delay': `${index * 80}ms` }}
                >
                  {(thumbnail || pub.pdfUrl) && (
                    <a
                      href={viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="publication__preview-wrap"
                      aria-label={`Open ${pub.title} paper in a new tab`}
                    >
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${pub.title} preview`}
                          className="publication__preview-img"
                          loading="lazy"
                        />
                      ) : (
                        <iframe
                          src={`${pub.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                          title={`${pub.title} PDF preview`}
                          className="doc-preview__frame"
                          loading="lazy"
                          tabIndex={-1}
                        />
                      )}

                      {pub.pdfUrl && (
                        <span className="doc-preview__badge" aria-hidden="true">
                          PDF
                        </span>
                      )}
                    </a>
                  )}

                  <div className="publication__body">
                    <div className="publication__meta">
                      {pub.date && <span className="publication__date">{pub.date}</span>}
                      {conferenceName && (
                        <span className="publication__source">{conferenceName}</span>
                      )}
                    </div>

                    <h3 className="publication__title">{pub.title}</h3>

                    {authorsText && (
                      <p className="publication__authors">
                        <IconUsers />
                        <span>{authorsText}</span>
                      </p>
                    )}

                    {abstractText && (
                      <p className="publication__description">{abstractText}</p>
                    )}

                    <div className="doc-card__actions">
                      {viewUrl && (
                        <a
                          href={viewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="doc-btn doc-btn--primary"
                        >
                          <IconEye />
                          <span>View Paper</span>
                        </a>
                      )}

                      {pub.pdfUrl && (
                        <a
                          href={pub.pdfUrl}
                          download={pub.downloadName || true}
                          className="doc-btn doc-btn--secondary"
                        >
                          <IconDownload />
                          <span>Download Paper</span>
                        </a>
                      )}

                      {officialUrl && pub.pdfUrl && (
                        <a
                          href={officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="doc-btn doc-btn--ghost"
                        >
                          <IconExternal />
                          <span>{pub.doiLabel || 'DOI / Publication'}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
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
              Conference papers, research publications, and technical write-ups will appear here once published.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
