import { useEffect, useState } from 'react';
import { CONTACT_DATA, HERO_DATA } from '../data/portfolioData';
import MagicRings from './MagicRings';
import SplitText from './SplitText';
import StarCtaButton from './StarCtaButton';
import SwarmCursor from './SwarmCursor';
import { IconDownload, IconGitHub, IconLinkedIn, IconMail } from './Icons';

export default function Hero({ introReady = true, theme = 'dark' }) {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event) => setIsCompact(event.matches);
    setIsCompact(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return (
    <section id="top" className="home section home--swarm" aria-labelledby="hero-heading">
      <SwarmCursor
        className="home__swarm"
        count={isCompact ? 140 : 320}
        size={isCompact ? 1.9 : 2.15}
        spread={isCompact ? 62 : 90}
        swirl={0.6}
        tail={0.5}
        trail={0.5}
        wander={0.45}
        depth={0.65}
        speed={0.95}
        color={theme === 'light' ? '#CBD5E1' : '#8C877C'}
        accentColor={theme === 'light' ? '#3B82F6' : '#D49B6E'}
        clickEffect="burst"
        idle="roam"
        lightMode={theme === 'light'}
        targets="a, button, [data-swarm-target]"
        enabled={introReady}
        dpr={1.5}
      >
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
              accentColor={theme === 'light' ? '#1E40AF' : '#D49B6E'}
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

        {/* Center: Profile Image with MagicRings Background */}
        <div className="home__image">
          <div className="blob-animate home__blob" aria-hidden="true" />
          <div className="home__rings" aria-hidden="true">
            <MagicRings
              color={theme === 'light' ? '#1D4ED8' : '#C88A5B'}
              colorTwo={theme === 'light' ? '#64748B' : '#8C877C'}
              motion="pulse"
              ringCount={6}
              speed={0.75}
              lineThickness={theme === 'light' ? 1.45 : 1.35}
              glow={theme === 'light' ? 0.2 : 0.34}
              baseRadius={0.295}
              radiusStep={0.031}
              expansion={0.022}
              taper={1.22}
              spin={0.18}
              hoverScale={1.035}
              hoverIntensity={0.55}
              parallax={0.025}
              clickBurst
              intro
              opacity={theme === 'light' ? 0.56 : 0.72}
              theme={theme}
              maxDevicePixelRatio={1.5}
            />
          </div>
          <div className="home__profile-frame" data-swarm-target>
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
                accentColor={theme === 'light' ? '#1E40AF' : '#D49B6E'}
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
                accentColor={theme === 'light' ? '#1E40AF' : '#D49B6E'}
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
      </SwarmCursor>
    </section>
  );
}
