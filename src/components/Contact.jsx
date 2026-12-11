import { useState } from 'react';
import { CONTACT_DATA } from '../data/portfolioData';
import StarCtaButton from './StarCtaButton';

export default function Contact({ theme = 'dark' }) {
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
    <section id="contact" className="contact section" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading" className="section__title" data-reveal>
          Get In <span>Touch</span>
        </h2>

        <div className="contact__container" data-reveal>
          <div className="contact__content">
            <h3 className="contact__headline">{CONTACT_DATA.headline}</h3>
            <p className="contact__subtext">{CONTACT_DATA.subtext}</p>

            <div className="contact__actions">
              <StarCtaButton as="a" href={`mailto:${CONTACT_DATA.email}`} theme={theme} variant="primary">
                Send Email <span aria-hidden="true">→</span>
              </StarCtaButton>
              <button
                type="button"
                className="button button--ghost"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copied ? 'Email Copied ✓' : CONTACT_DATA.email}
              </button>
            </div>
          </div>

          <div className="contact__links">
            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__link-card"
            >
              <div>
                <span className="contact__link-title">LinkedIn</span>
                <span className="contact__link-sub">linkedin.com/in/praveen-s-089a62327</span>
              </div>
              <span className="contact__arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href={CONTACT_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__link-card"
            >
              <div>
                <span className="contact__link-title">GitHub</span>
                <span className="contact__link-sub">github.com/praveen-s-codes</span>
              </div>
              <span className="contact__arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href={CONTACT_DATA.resumeHref}
              download="Praveen_Resume.pdf"
              className="contact__link-card"
            >
              <div>
                <span className="contact__link-title">Resume (PDF)</span>
                <span className="contact__link-sub">Download Praveen_Resume.pdf</span>
              </div>
              <span className="contact__arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
