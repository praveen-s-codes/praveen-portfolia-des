import { SKILLS_DATA } from '../data/portfolioData';
import RotatingCards3D from './RotatingCards3D';

export default function Skills() {
  return (
    <section id="skills" className="services section" aria-labelledby="skills-heading">
      <div className="container">
        <h2 id="skills-heading" className="section__title" data-reveal>
          Technical <span>Skills</span>
        </h2>

        <div className="services__stack">
          {/* 1. Development Skills */}
          <article className="services__card services__card--carousel" data-reveal>
            <div className="blob-animate services__blob" aria-hidden="true" />

            <div className="services__header-row">
              <div className="services__data">
                <span className="services__subtitle">Core Skills</span>
                <h3 className="services__title">Development Skills</h3>
                <p className="services__description">
                  Building clean, responsive user interfaces and interactive web applications with modern frontend fundamentals and UI/UX design principles.
                </p>
              </div>
              <span className="services__count-pill" aria-label="6 development skills">
                {SKILLS_DATA.developmentSkills.length} Skills
              </span>
            </div>

            <RotatingCards3D
              items={SKILLS_DATA.developmentSkills}
              badgeLabel="Skill"
              ariaLabel="Development Skills 3D rotating cards"
              autoSpeed={13}
              direction={1}
            />
          </article>

          {/* 2. Tools & Technologies */}
          <article className="services__card services__card--carousel" data-reveal>
            <div className="blob-animate services__blob services__blob--2" aria-hidden="true" />

            <div className="services__header-row">
              <div className="services__data">
                <span className="services__subtitle">Tools</span>
                <h3 className="services__title">Tools &amp; Technologies</h3>
                <p className="services__description">
                  Design, prototyping, database, and version-control tools used to plan, craft, and ship digital projects efficiently.
                </p>
              </div>
              <span className="services__count-pill" aria-label="9 tools and technologies">
                {SKILLS_DATA.tools.length} Tools
              </span>
            </div>

            <RotatingCards3D
              items={SKILLS_DATA.tools}
              badgeLabel="Tool"
              ariaLabel="Tools and Technologies 3D rotating cards"
              autoSpeed={11}
              direction={-1}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
