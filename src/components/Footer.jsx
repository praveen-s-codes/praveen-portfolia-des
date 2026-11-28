export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-brand">
          PRAVEEN<span className="wordmark-dot" aria-hidden="true">.</span> — UI/UX Designer &amp; Frontend Developer
        </p>
        <p className="footer-copy">&copy; {year} Praveen. Designed and built with React.</p>
      </div>
    </footer>
  );
}
