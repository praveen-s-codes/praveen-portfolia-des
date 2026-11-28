export default function Preloader({ onDone }) {
  return (
    <div className="preloader" aria-hidden="true">
      {/* Ambient blobs */}
      <div className="preloader__blob preloader__blob--1" />
      <div className="preloader__blob preloader__blob--2" />

      <div className="preloader__inner">
        {/* Greeting line */}
        <span className="preloader__hello">Hello, World 👋</span>

        {/* Name letter-by-letter */}
        <h1 className="preloader__name" aria-label="S PRAVEEN">
          {'S PRAVEEN'.split('').map((char, i) => (
            <span
              key={i}
              className="preloader__letter"
              style={{ animationDelay: `${0.25 + i * 0.08}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        {/* Role tag */}
        <p className="preloader__role">UI/UX Designer &amp; Frontend Developer</p>

        {/* Progress bar */}
        <div className="preloader__bar-wrap">
          <div className="preloader__bar" />
        </div>
      </div>
    </div>
  );
}
