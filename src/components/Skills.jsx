import { SKILLS_DATA } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="services section" aria-labelledby="skills-heading">
      <div className="container">
        <h2 id="skills-heading" className="section__title" data-reveal>
          What I <span>Offer</span>
        </h2>

        <div className="services__container" data-reveal>
          <article className="services__card">
            <div className="blob-animate services__blob" aria-hidden="true" />
            <div className="services__data">
              <h3 className="services__title">Development Skills</h3>
              <p className="services__description">
                Building clean, responsive user interfaces and interactive web applications with modern frontend fundamentals and UI/UX design principles.
              </p>
            </div>

            <div className="services__info">
              <h4 className="services__subtitle">Core Skills</h4>
              <ul className="services__skills">
                {SKILLS_DATA.developmentSkills.map((skill) => (
                  <li key={skill} className="services__skill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="services__card">
            <div className="blob-animate services__blob services__blob--2" aria-hidden="true" />
            <div className="services__data">
              <h3 className="services__title">Tools &amp; Technologies</h3>
              <p className="services__description">
                Design, prototyping, database, and version-control tools used to plan, craft, and ship digital projects efficiently.
              </p>
            </div>

            <div className="services__info">
              <h4 className="services__subtitle">Tools</h4>
              <ul className="services__skills">
                {SKILLS_DATA.tools.map((tool) => (
                  <li key={tool} className="services__skill">
                    {tool}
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
