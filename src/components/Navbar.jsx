import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ activeSection, onSectionClick, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e, id) => {
    if (onSectionClick) {
      e.preventDefault();
      onSectionClick(id);
    }
  };

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="blob-animate header__blob" aria-hidden="true" />
      <nav className="nav container" aria-label="Primary navigation">
        <a
          href="#top"
          className="nav__logo"
          aria-label="S Praveen home"
          onClick={(e) => handleClick(e, 'top')}
        >
          <span className="nav__logo-initial">S</span> PRAVEEN<span className="nav__logo-dot">.</span>
        </a>

        <div className="nav__actions">
          <div className="nav__menu">
            <ul className="nav__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`nav__link ${isActive ? 'active-link' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleClick(e, item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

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
        </div>
      </nav>

      {/* Mobile Navigation Bar (< 768px) */}
      <nav className="nav__mobile" aria-label="Mobile navigation">
        <div className="container">
          <ul className="nav__mobile-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="nav__mobile-item">
                  <a
                    href={item.href}
                    className={`nav__mobile-link ${isActive ? 'active-link' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
