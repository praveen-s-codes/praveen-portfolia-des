import { useState } from 'react';
import { CONTACT_DATA } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_DATA.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-layout" data-reveal>
          <div className="contact-main">
            <p className="section-kicker">
              <span className="section-kicker-index">{CONTACT_DATA.index}</span>
              <span>/ {CONTACT_DATA.kicker}</span>
            </p>

            <h2 id="contact-heading" className="contact-headline">
              {CONTACT_DATA.headline}
            </h2>

            <p className="contact-subtext">{CONTACT_DATA.subtext}</p>

            <div className="contact-email-group">
              <a href={`mailto:${CONTACT_DATA.email}`} className="btn btn-primary">
                Send an Email <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copied ? 'Email Copied ✓' : CONTACT_DATA.email}
              </button>
            </div>
          </div>

          <div className="contact-links-panel">
            <h3 className="contact-links-heading">Elsewhere &amp; Resume</h3>
            <ul className="contact-link-list">
              {CONTACT_DATA.links.map((item) => (
                <li key={item.label} className="contact-link-item">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={item.download ? 'Praveen_Resume.pdf' : undefined}
                    className="contact-link-anchor"
                  >
                    <div>
                      <span className="contact-link-label">{item.label}</span>
                      <span className="contact-link-detail">{item.detail}</span>
                    </div>
                    <span className="contact-link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
