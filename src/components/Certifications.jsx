import { CERTIFICATIONS_DATA } from '../data/portfolioData';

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
            {CERTIFICATIONS_DATA.map((cert, index) => {
              const thumbnail = cert.previewImage || cert.image;
              const viewUrl = cert.pdfUrl || thumbnail || cert.credentialUrl;
              const downloadUrl = cert.pdfUrl || cert.downloadUrl || thumbnail;
              const downloadLabel = cert.pdfUrl ? 'Download PDF' : 'Download';

              return (
                <article
                  key={cert.id}
                  className="cert__card"
                  data-reveal
                  style={{ '--stagger-delay': `${index * 80}ms` }}
                >
                  {(thumbnail || cert.pdfUrl) && (
                    <a
                      href={viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert__image-wrap"
                      aria-label={`Open ${cert.title} certificate in a new tab`}
                    >
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={cert.imageAlt || `${cert.title} certificate preview`}
                          className="cert__image"
                          loading="lazy"
                        />
                      ) : (
                        <iframe
                          src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                          title={`${cert.title} PDF preview`}
                          className="doc-preview__frame"
                          loading="lazy"
                          tabIndex={-1}
                        />
                      )}

                      {cert.pdfUrl && (
                        <span className="doc-preview__badge" aria-hidden="true">
                          PDF
                        </span>
                      )}
                    </a>
                  )}

                  <div className="cert__body">
                    <div className="cert__meta">
                      <span className="cert__issuer">{cert.issuer}</span>
                      {cert.issueDate && (
                        <span className="cert__date">{cert.issueDate}</span>
                      )}
                    </div>

                    <h3 className="cert__title">{cert.title}</h3>

                    <div className="doc-card__actions">
                      {viewUrl && (
                        <a
                          href={viewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="doc-btn doc-btn--primary"
                        >
                          <IconEye />
                          <span>View Certificate</span>
                        </a>
                      )}

                      {downloadUrl && (
                        <a
                          href={downloadUrl}
                          download={cert.downloadName || true}
                          className="doc-btn doc-btn--secondary"
                        >
                          <IconDownload />
                          <span>{downloadLabel}</span>
                        </a>
                      )}
                    </div>

                    {cert.pdfUrl && cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert__verify-link"
                      >
                        Verify Credential <span aria-hidden="true">↗</span>
                      </a>
                    )}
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
