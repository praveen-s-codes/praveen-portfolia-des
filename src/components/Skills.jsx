import { SKILLS_DATA } from '../data/portfolioData';
import SkillIcon from './SkillIcon';

export default function Skills() {
  return (
    <section id="skills" className="services section" aria-labelledby="skills-heading">
      <div className="container">
        <h2 id="skills-heading" className="section__title" data-reveal>
          Technical <span>Skills</span>
        </h2>

        <div className="services__container">
          <article className="services__card" data-reveal>
            <div className="blob-animate services__blob" aria-hidden="true" />
            <div className="services__data">
              <h3 className="services__title">Development Skills</h3>
              <p className="services__description">
                Building clean, responsive user interfaces and interactive web applications with modern frontend fundamentals and UI/UX design principles.
              </p>
            </div>

            <div className="services__info">
              <h4 className="services__subtitle">Core Skills</h4>
              <ul className="services__skills-grid" data-reveal>
                {SKILLS_DATA.developmentSkills.map((skill, index) => (
                  <li
                    key={skill}
                    className="skill-item"
                    style={{ '--stagger-delay': `${index * 55}ms` }}
                  >
                    <span className="skill-item__icon-wrap">
                      <SkillIcon name={skill} />
                    </span>
                    <span className="skill-item__name">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="services__card" data-reveal>
            <div className="blob-animate services__blob services__blob--2" aria-hidden="true" />
            <div className="services__data">
              <h3 className="services__title">Tools &amp; Technologies</h3>
              <p className="services__description">
                Design, prototyping, database, and version-control tools used to plan, craft, and ship digital projects efficiently.
              </p>
            </div>

            <div className="services__info">
              <h4 className="services__subtitle">Tools</h4>
              <ul className="services__skills-grid" data-reveal>
                {SKILLS_DATA.tools.map((tool, index) => (
                  <li
                    key={tool}
                    className="skill-item"
                    style={{ '--stagger-delay': `${index * 55}ms` }}
                  >
                    <span className="skill-item__icon-wrap">
                      <SkillIcon name={tool} />
                    </span>
                    <span className="skill-item__name">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
