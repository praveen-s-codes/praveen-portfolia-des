import { CONTACT_DATA } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__brand">
          <span className="nav__logo-initial">S</span> PRAVEEN<span className="nav__logo-dot">.</span>
        </div>

        <div className="footer__links">
          <a href={CONTACT_DATA.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={CONTACT_DATA.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={CONTACT_DATA.resumeHref} download="Praveen_Resume.pdf">
            Resume
          </a>
          <a href="#contact">Contact</a>
        </div>

        <p className="footer__copy">&copy; {year} S Praveen. All rights reserved.</p>
      </div>
    </footer>
  );
}
