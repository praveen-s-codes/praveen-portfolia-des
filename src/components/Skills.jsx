import { SKILLS_DATA } from '../data/portfolioData';
import SkillLoop from './SkillLoop';

export default function Skills() {
  return (
    <section id="skills" className="services section" aria-labelledby="skills-heading">
      <div className="container">
        <h2 id="skills-heading" className="section__title" data-reveal>
          Technical <span>Skills</span>
        </h2>

        <div className="services__stack">
          {/* 1. Development Skills */}
          <article className="services__card services__card--loop" data-reveal>
            <div className="blob-animate services__blob" aria-hidden="true" />

            <div className="services__header-row">
              <div className="services__data">
                <span className="services__subtitle">Core Skills</span>
                <h3 className="services__title">Development Skills</h3>
                <p className="services__description">
                  Core web technologies used to build fast, readable, and responsive interfaces across desktop and mobile devices.
                </p>
              </div>
              <span className="services__count-pill" aria-label="6 development skills">
                {SKILLS_DATA.developmentSkills.length} Skills
              </span>
            </div>

            <SkillLoop
              items={SKILLS_DATA.developmentSkills}
              badgeLabel="Skill"
              ariaLabel="Development Skills continuous loop"
              direction="left"
              duration={26}
            />
          </article>

          {/* 2. Tools & Technologies */}
          <article className="services__card services__card--loop" data-reveal>
            <div className="blob-animate services__blob services__blob--2" aria-hidden="true" />

            <div className="services__header-row">
              <div className="services__data">
                <span className="services__subtitle">Tools</span>
                <h3 className="services__title">Tools &amp; Technologies</h3>
                <p className="services__description">
                  UI/UX design, prototyping, backend, version-control, and media tools used from wireframing through deployment.
                </p>
              </div>
              <span className="services__count-pill" aria-label="9 tools and technologies">
                {SKILLS_DATA.tools.length} Tools
              </span>
            </div>

            <SkillLoop
              items={SKILLS_DATA.tools}
              badgeLabel="Tool"
              ariaLabel="Tools and Technologies continuous loop"
              direction="right"
              duration={34}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
