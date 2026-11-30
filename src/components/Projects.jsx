import { PROJECTS } from '../data/portfolioData';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="projects section" aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading" className="section__title" data-reveal>
          Selected <span>Projects</span>
        </h2>

        <div className="projects__list">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="projects__card"
              data-reveal
              aria-labelledby={`project-${project.id}`}
            >
              <div className="blob-animate projects__blob" aria-hidden="true" />

              <div className="projects__content">
                <div className="projects__number">
                  <span className="projects__num">{project.number}</span>
                  <span className="projects__cat">{project.category}</span>
                </div>

                <h3 id={`project-${project.id}`} className="projects__title">
                  {project.title}
                </h3>

                <p className="projects__description">{project.summary}</p>

                <div className="projects__tech-wrap">
                  <span className="projects__subtitle">Technologies Used</span>
                  <ul className="projects__tech-list" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="projects__tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="projects__actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button"
                    >
                      View Project <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="button button--ghost"
                    onClick={() => onSelectProject(project)}
                  >
                    Case Study <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div className="projects__image">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="projects__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
