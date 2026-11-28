import { PROJECTS } from '../data/portfolioData';

export default function Projects({ onSelectProject }) {
  return (
    <section id="work" className="section work" aria-labelledby="work-heading">
      <div className="container">
        <div className="work-header" data-reveal>
          <p className="section-kicker">
            <span className="section-kicker-index">03</span>
            <span>/ Selected Work</span>
          </p>
          <h2 id="work-heading" className="section-title">
            Selected Projects
          </h2>
        </div>

        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="project-split"
            data-reveal
            aria-labelledby={`project-${project.id}`}
          >
            <div className="project-split-info">
              <div className="project-meta-row">
                <span className="project-index">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <h3 id={`project-${project.id}`} className="project-title">
                {project.title}
              </h3>

              <p className="project-summary">{project.summary}</p>

              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-footer-row">
                <ul className="tech-list" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tech-tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-links-group">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action"
                    >
                      Visit Live Site <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action"
                    >
                      GitHub Repo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="project-action"
                    onClick={() => onSelectProject(project)}
                  >
                    View Case Study <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="project-split-visual">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1024}
                height={488}
                className="project-image"
                loading="eager"
                decoding="async"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
