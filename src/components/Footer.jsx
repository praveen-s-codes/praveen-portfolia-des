import { CONTACT_DATA, NAV_ITEMS } from '../data/portfolioData';
import { IconGitHub, IconLinkedIn, IconMail, IconMapPin } from './Icons';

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
          </div>
        </div>

        {/* ── Col 2: Quick Links ── */}
        <div className="footer__col footer__col--links">
          <h3 className="footer__col-heading">Quick Links</h3>
          <nav aria-label="Footer navigation">
            <ul className="footer__nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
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
                <span className="footer__contact-icon"><IconMail size={18} /></span>
                <span>{CONTACT_DATA.email}</span>
              </a>
            </li>
            <li>
              <span className="footer__contact-item footer__contact-item--plain">
                <span className="footer__contact-icon"><IconMapPin size={18} /></span>
                <span>Chennai, Tamil Nadu, India</span>
              </span>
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
