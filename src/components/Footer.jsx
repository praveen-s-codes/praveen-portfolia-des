import { CONTACT_DATA } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();
  const linkedIn = CONTACT_DATA.links.find((l) => l.label === 'LinkedIn');
  const gitHub = CONTACT_DATA.links.find((l) => l.label === 'GitHub');
  const resume = CONTACT_DATA.links.find((l) => l.label === 'Resume');

  return (
    <>
      {/* Dedicated Mobile Bottom Contact & Social Section (< 768px) */}
      <section className="mobile-connect-section" aria-label="Quick contact and social links">
        <div className="container">
          <p className="mobile-connect-kicker">Connect</p>
          <div className="mobile-connect-grid">
            <a href="#/contact" className="mobile-connect-card">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>Contact Me</span>
            </a>

            {linkedIn && (
              <a
                href={linkedIn.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-connect-card"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
              </a>
            )}

            {gitHub && (
              <a
                href={gitHub.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-connect-card"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>GitHub</span>
              </a>
            )}

            {resume && (
              <a
                href={resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-connect-card"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M8 13h8M8 17h5" />
                </svg>
                <span>Resume</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-brand">
            PRAVEEN<span className="wordmark-dot" aria-hidden="true">.</span> — UI/UX Designer &amp; Frontend Developer
          </p>
          <p className="footer-copy">&copy; {year} Praveen. Designed and built with React.</p>
        </div>
      </footer>
    </>
  );
}
