import { CONTACT_DATA, HERO_DATA } from '../data/portfolioData';
import SplitText from './SplitText';
import StarCtaButton from './StarCtaButton';
import { IconDownload, IconGitHub, IconLinkedIn, IconMail } from './Icons';

export default function Hero({ introReady = true, theme = 'dark' }) {
  return (
    <section id="top" className="home section" aria-labelledby="hero-heading">
      <div className="home__shadow" aria-hidden="true" />

      <div className="home__container container">
        {/* Left: Greeting, Name, Intro & CTAs */}
        <div className="home__data">
          <span className="home__greeting">{HERO_DATA.greeting}</span>

          {introReady ? (
            <SplitText
              id="hero-heading"
              text={HERO_DATA.name}
              tag="h1"
              className="home__name"
              splitType="chars"
              effect="rise"
              mask={true}
              delay={55}
              duration={1.0}
              trigger="load"
              hoverEffect="wave"
              accentColor={theme === 'light' ? '#946A05' : '#F4D35E'}
              textAlign="left"
            />
          ) : (
            <h1 id="hero-heading" className="home__name" style={{ visibility: 'hidden' }}>
              {HERO_DATA.name}
            </h1>
          )}

          <p className="home__headline">{HERO_DATA.headline}</p>
          <p className="home__intro">{HERO_DATA.intro}</p>

          <div className="home__actions">
            <StarCtaButton as="a" href="#projects" theme={theme} variant="primary">
              View My Work <span aria-hidden="true">→</span>
            </StarCtaButton>
            <StarCtaButton
              as="a"
              href={HERO_DATA.resumeHref}
              download="Praveen_Resume.pdf"
              theme={theme}
              variant="secondary"
            >
              <IconDownload size={15} />
              Download Resume
            </StarCtaButton>
          </div>
        </div>

        {/* Center: Profile Image with Ambient Blob Glow */}
        <div className="home__image">
          <div className="blob-animate home__blob" aria-hidden="true" />
          <div className="home__profile-frame">
            <img
              src={HERO_DATA.profileImage}
              alt={HERO_DATA.profileAlt}
              className="home__profile"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        {/* Right: Role & Social Links */}
        <div className="home__info">
          <span className="home__split">{HERO_DATA.splitLabel}</span>

          {introReady ? (
            <>
              <SplitText
                text={HERO_DATA.roleLine1}
                tag="h2"
                className="home__profession-1"
                splitType="chars"
                effect="rise"
                mask={true}
                delay={30}
                duration={0.9}
                trigger="load"
                hoverEffect="wave"
                accentColor={theme === 'light' ? '#946A05' : '#F4D35E'}
                textAlign=""
              />
              <SplitText
                text={HERO_DATA.roleLine2}
                tag="h2"
                className="home__profession-2"
                splitType="chars"
                effect="rise"
                mask={true}
                delay={30}
                duration={0.95}
                trigger="load"
                hoverEffect="wave"
                accentColor={theme === 'light' ? '#946A05' : '#F4D35E'}
                textAlign=""
              />
            </>
          ) : (
            <>
              <h2 className="home__profession-1" style={{ visibility: 'hidden' }}>
                {HERO_DATA.roleLine1}
              </h2>
              <h2 className="home__profession-2" style={{ visibility: 'hidden' }}>
                {HERO_DATA.roleLine2}
              </h2>
            </>
          )}

          <div className="home__social" aria-label="Social links">
            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-link"
              aria-label="LinkedIn"
            >
              <IconLinkedIn size={17} />
            </a>
            <a
              href={CONTACT_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-link"
              aria-label="GitHub"
            >
              <IconGitHub size={17} />
            </a>
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="home__social-link"
              aria-label="Email"
            >
              <IconMail size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
