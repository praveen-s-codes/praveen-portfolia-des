import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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

function IconClose() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function Certifications() {
  const hasCertificates = CERTIFICATIONS_DATA.length > 0;
  const total = CERTIFICATIONS_DATA.length;

  const [activeIndex, setActiveIndex] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const activeCert = activeIndex !== null ? CERTIFICATIONS_DATA[activeIndex] : null;

  const openModal = (index, triggerEl) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    lastTriggerRef.current = triggerEl || document.activeElement;
    setActiveIndex(index);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
  };

  const closeModal = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setIsVisible(false);

    const finalizeClose = () => {
      setActiveIndex(null);
      if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
        lastTriggerRef.current.focus();
      }
    };

    if (prefersReducedMotion) {
      finalizeClose();
    } else {
      closeTimerRef.current = setTimeout(finalizeClose, 220);
    }
  }, []);

  const showPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const showNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Lock background scroll & focus close button when modal opens
  useEffect(() => {
    if (activeIndex === null) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [activeIndex]);

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeThumbnail = activeCert ? activeCert.previewImage || activeCert.image : null;
  const activeDownloadUrl = activeCert
    ? activeCert.pdfUrl || activeCert.downloadUrl || activeThumbnail
    : null;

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
              const downloadUrl = cert.pdfUrl || cert.downloadUrl || thumbnail;
              const downloadLabel = cert.pdfUrl ? 'Download PDF' : 'Download';
              const canPreview = Boolean(cert.pdfUrl || thumbnail);

              return (
                <article
                  key={cert.id}
                  className="cert__card"
                  data-reveal
                  style={{ '--stagger-delay': `${index * 80}ms` }}
                >
                  {canPreview && (
                    <button
                      type="button"
                      className="cert__image-wrap cert__preview-trigger"
                      onClick={(e) => openModal(index, e.currentTarget)}
                      aria-label={`Preview ${cert.title}`}
                    >
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={cert.imageAlt || `${cert.title} certificate preview`}
                          className="cert__image"
                          loading="lazy"
                          decoding="async"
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
                    </button>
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
                      {canPreview ? (
                        <button
                          type="button"
                          className="doc-btn doc-btn--primary"
                          onClick={(e) => openModal(index, e.currentTarget)}
                        >
                          <IconEye />
                          <span>View Certificate</span>
                        </button>
                      ) : (
                        cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="doc-btn doc-btn--primary"
                          >
                            <IconEye />
                            <span>View Certificate</span>
                          </a>
                        )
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

                    {cert.credentialUrl && canPreview && (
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

      {activeCert &&
        createPortal(
          <div
            className={`cert-modal__backdrop ${isVisible ? 'is-visible' : ''}`}
            role="presentation"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div
              className={`cert-modal ${isVisible ? 'is-visible' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
            >
              <header className="cert-modal__header">
                <div className="cert-modal__heading-group">
                  <div className="cert-modal__meta">
                    <span className="cert-modal__issuer">{activeCert.issuer}</span>
                    {activeCert.issueDate && (
                      <span className="cert-modal__date">{activeCert.issueDate}</span>
                    )}
                    {total > 1 && (
                      <span className="cert-modal__counter" aria-label="Certificate position">
                        {activeIndex + 1} / {total}
                      </span>
                    )}
                  </div>
                  <h3 id="cert-modal-title" className="cert-modal__title">
                    {activeCert.title}
                  </h3>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  className="cert-modal__close"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  title="Close (Esc)"
                >
                  <IconClose />
                </button>
              </header>

              <div className="cert-modal__body">
                {activeCert.pdfUrl ? (
                  <iframe
                    key={activeCert.id}
                    src={`${activeCert.pdfUrl}#view=FitH`}
                    title={`${activeCert.title} PDF`}
                    className="cert-modal__pdf"
                  />
                ) : activeThumbnail ? (
                  <img
                    key={activeCert.id}
                    src={activeThumbnail}
                    alt={activeCert.imageAlt || `${activeCert.title} certificate`}
                    className="cert-modal__img"
                  />
                ) : null}
              </div>

              <footer className="cert-modal__footer">
                <div className="cert-modal__nav">
                  <button
                    type="button"
                    className="doc-btn doc-btn--secondary"
                    onClick={showPrev}
                    disabled={total <= 1}
                    aria-label="Previous certificate"
                  >
                    <IconChevronLeft />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    className="doc-btn doc-btn--secondary"
                    onClick={showNext}
                    disabled={total <= 1}
                    aria-label="Next certificate"
                  >
                    <span>Next</span>
                    <IconChevronRight />
                  </button>
                </div>

                <div className="cert-modal__actions">
                  {activeDownloadUrl && (
                    <a
                      href={activeDownloadUrl}
                      download={activeCert.downloadName || true}
                      className="doc-btn doc-btn--primary"
                    >
                      <IconDownload />
                      <span>Download Certificate</span>
                    </a>
                  )}
                </div>
              </footer>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
