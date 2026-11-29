import { CONTACT_DATA, NAV_ITEMS } from '../data/portfolioData';

/* ── SVG Icons ─────────────────────────────────────────── */
function IconGitHub() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  );
}

function IconLocation() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function IconBehance() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.65.673 1.43.673 2.33 0 .74-.14 1.38-.425 1.93-.28.55-.67 1.01-1.16 1.39-.49.38-1.065.67-1.73.86-.66.19-1.35.29-2.07.29H0V4.503h6.938zm-.34 5.57c.6 0 1.09-.15 1.47-.45.38-.3.57-.77.57-1.41 0-.36-.06-.65-.18-.88a1.5 1.5 0 0 0-.5-.56 2.1 2.1 0 0 0-.73-.3 3.9 3.9 0 0 0-.88-.09H2.57v3.69h4.03zm.16 5.89c.34 0 .66-.03.96-.1.3-.07.57-.18.8-.35.23-.17.42-.4.55-.69.14-.29.2-.65.2-1.09 0-.87-.24-1.5-.73-1.86-.49-.37-1.13-.55-1.94-.55H2.57v4.64h4.19zm9.165-1.45c.41.4.99.6 1.76.6.55 0 1.02-.14 1.42-.4.4-.27.64-.56.74-.86h2.56c-.41 1.27-1.04 2.18-1.9 2.73-.86.55-1.9.83-3.12.83-.85 0-1.61-.14-2.3-.41-.69-.27-1.27-.66-1.76-1.17-.49-.5-.86-1.1-1.12-1.8-.26-.69-.39-1.46-.39-2.3 0-.82.13-1.58.4-2.27.27-.7.65-1.3 1.14-1.8.49-.5 1.08-.9 1.76-1.18.68-.28 1.43-.42 2.25-.42.92 0 1.72.18 2.4.52.68.35 1.24.82 1.68 1.42.44.6.75 1.28.95 2.06.2.78.27 1.6.21 2.47h-7.64c.04.9.33 1.57.74 1.97zm3.08-5.3c-.33-.36-.83-.54-1.5-.54-.44 0-.8.07-1.1.22-.29.15-.52.33-.7.56-.18.22-.3.46-.37.72-.07.26-.11.5-.12.72h4.5c-.1-.74-.38-1.32-.71-1.68zM15.73 5.03h5.44v1.44H15.73V5.03z"/>
    </svg>
  );
}

/* ── Quick Links (all portfolio sections) ─────────────── */
const FOOTER_NAV = [
  { id: 'top',            label: 'Home' },
  { id: 'about',         label: 'About' },
  { id: 'skills',        label: 'Skills' },
  { id: 'projects',      label: 'Projects' },
  { id: 'experience',    label: 'Experience' },
  { id: 'certifications',label: 'Certifications' },
  { id: 'publications',  label: 'Publications' },
  { id: 'contact',       label: 'Contact' },
];

/* ── Smooth scroll helper ─────────────────────────────── */
function scrollTo(id) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ── Component ────────────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Site footer">

      {/* ── Three-column body ── */}
      <div className="footer__body container">

        {/* ── Col 1: Brand ── */}
        <div className="footer__col footer__col--brand">
          <a
            href="#top"
            className="footer__logo"
            aria-label="S Praveen home"
            onClick={(e) => { e.preventDefault(); scrollTo('top'); }}
          >
            <span className="footer__logo-initial">S</span> PRAVEEN
            <span className="footer__logo-dot">.</span>
          </a>

          <p className="footer__desc">
            UI/UX Designer &amp; Frontend Developer crafting intuitive digital
            experiences. Passionate about clean design, accessible interfaces,
            and thoughtful engineering.
          </p>

          <div className="footer__socials" aria-label="Social profiles">
            <a
              href={CONTACT_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <IconGitHub />
            </a>
            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <IconLinkedIn />
            </a>
            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="Behance portfolio"
              title="Behance"
            >
              <IconBehance />
            </a>
          </div>
        </div>

        {/* ── Col 2: Quick Links ── */}
        <div className="footer__col footer__col--links">
          <h3 className="footer__col-heading">Quick Links</h3>
          <nav aria-label="Footer navigation">
            <ul className="footer__nav-list">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="footer__nav-link"
                    onClick={(e) => { e.preventDefault(); scrollTo(item.id); }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ── Col 3: Contact Info ── */}
        <div className="footer__col footer__col--contact">
          <h3 className="footer__col-heading">Contact Info</h3>

          <ul className="footer__contact-list">
            <li>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="footer__contact-item"
                aria-label="Send email"
              >
                <span className="footer__contact-icon"><IconEmail /></span>
                <span>{CONTACT_DATA.email}</span>
              </a>
            </li>
            <li>
              <span className="footer__contact-item footer__contact-item--plain">
                <span className="footer__contact-icon"><IconLocation /></span>
                <span>Chennai, Tamil Nadu, India</span>
              </span>
            </li>
            <li>
              <a
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__contact-item"
                aria-label="LinkedIn profile"
              >
                <span className="footer__contact-icon"><IconLinkedIn /></span>
                <span>linkedin.com/in/praveen-s</span>
              </a>
            </li>
            <li>
              <a
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__contact-item"
                aria-label="GitHub profile"
              >
                <span className="footer__contact-icon"><IconGitHub /></span>
                <span>github.com/praveen-s-codes</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            &copy; {year} S Praveen. All rights reserved.
          </p>
          <p className="footer__made">
            Designed &amp; built by{' '}
            <span className="footer__made-name">S Praveen</span>
          </p>
        </div>
      </div>

    </footer>
  );
}
