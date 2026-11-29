import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ activeSection, onSectionClick, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  /* ── Scroll detection ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close menu on outside click ── */
  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        triggerRef.current && !triggerRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [menuOpen]);

  /* ── Close menu on Escape key ── */
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  /* ── Lock body scroll when menu open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onSectionClick) onSectionClick(id);
  };

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      {/* Ambient glow blob */}
      <div className="blob-animate header__blob" aria-hidden="true" />

      <nav className="nav container" aria-label="Primary navigation">
        {/* ── Logo ── */}
        <a
          href="#top"
          className="nav__logo"
          aria-label="S Praveen home"
          onClick={(e) => handleNavClick(e, 'top')}
        >
          <span className="nav__logo-initial">S</span> PRAVEEN
          <span className="nav__logo-dot">.</span>
        </a>

        {/* ── Desktop links (hidden on mobile) ── */}
        <div className="nav__desktop-links" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                role="listitem"
                className={`nav__link ${isActive ? 'active-link' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* ── Right: theme toggle + hamburger ── */}
        <div className="nav__right">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-pressed={theme === 'light'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span className="theme-toggle-icon" aria-hidden="true">
              {theme === 'dark' ? '🌙' : '☀️'}
            </span>
          </button>

          <button
            ref={triggerRef}
            type="button"
            className={`nav__hamburger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-panel"
          >
            <span className="hamburger__bar" />
            <span className="hamburger__bar" />
            <span className="hamburger__bar" />
          </button>
        </div>
      </nav>

      {/* ── Mobile / Overlay panel ── */}
      <div
        id="nav-panel"
        ref={menuRef}
        className={`nav__panel ${menuOpen ? 'nav__panel--open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav aria-label="Site sections">
          <ul className="nav__panel-list">
            {NAV_ITEMS.map((item, i) => {
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  className="nav__panel-item"
                  style={{ '--i': i }}
                >
                  <a
                    href={item.href}
                    className={`nav__panel-link ${isActive ? 'active-link' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    <span className="nav__panel-num">0{i + 1}</span>
                    <span className="nav__panel-label">{item.label}</span>
                    <svg className="nav__panel-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav__panel-footer">
          <span className="nav__panel-brand">S PRAVEEN<span className="nav__logo-dot">.</span></span>
          <span className="nav__panel-tagline">UI/UX · Frontend Dev</span>
        </div>
      </div>

      {/* ── Backdrop overlay ── */}
      <div
        className={`nav__backdrop ${menuOpen ? 'nav__backdrop--visible' : ''}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />
    </header>
  );
}
