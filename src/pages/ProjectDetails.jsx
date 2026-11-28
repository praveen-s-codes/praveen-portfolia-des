import { useEffect } from 'react';

export default function ProjectDetails({ project, onBack, onSelectProject, allProjects }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project?.id]);

  if (!project) return null;

  const { caseStudy } = project;
  const otherProjects = allProjects.filter((item) => item.id !== project.id);

  return (
    <article className="project-details section" aria-labelledby="details-title">
      <div className="container">
        <div className="details__topbar">
          <button type="button" className="button button--ghost" onClick={onBack}>
            <span aria-hidden="true">←</span> Back to Projects
          </button>
          <span className="details__index">
            {project.number} · {project.category}
          </span>
        </div>

        <header className="details__header">
          <h1 id="details-title" className="details__title">
            {project.title}
          </h1>
          <p className="details__summary">{project.summary}</p>

          <ul className="projects__tech-list" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <li key={tech} className="projects__tech-tag">
                {tech}
              </li>
            ))}
          </ul>

          {project.liveUrl && (
            <div className="details__cta">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button"
              >
                View Live Project <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </header>

        <figure className="details__figure">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="details__image"
            loading="eager"
          />
        </figure>

        <section className="details__case-study" aria-label="Case study details">
          <div className="details__grid">
            <div className="details__block">
              <h2>Problem</h2>
              <p>{caseStudy.problem}</p>
            </div>
            <div className="details__block">
              <h2>Solution</h2>
              <p>{caseStudy.solution}</p>
            </div>
            <div className="details__block">
              <h2>Design Approach</h2>
              <p>{caseStudy.designApproach}</p>
            </div>
            <div className="details__block">
              <h2>Implementation</h2>
              <p>{caseStudy.implementation}</p>
            </div>
          </div>
        </section>

        {otherProjects.length > 0 && (
          <nav className="details__more" aria-label="Other projects">
            <h2 className="details__more-heading">More Projects</h2>
            <div className="details__more-grid">
              {otherProjects.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  className="details__more-card"
                  onClick={() => onSelectProject(other)}
                >
                  <span className="projects__num">{other.number}</span>
                  <strong>{other.title}</strong>
                  <span>{other.category}</span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </article>
  );
}
