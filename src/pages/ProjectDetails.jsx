import { useEffect } from 'react';

export default function ProjectDetails({ project, onBack, onSelectProject, allProjects }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project?.id]);

  if (!project) return null;

  const { caseStudy } = project;
  const otherProjects = allProjects.filter((item) => item.id !== project.id);

  return (
    <article className="project-details-page page-transition" aria-labelledby="details-title">
      <div className="container">
        <div className="details-topbar">
          <button type="button" className="details-back-btn" onClick={onBack}>
            <span aria-hidden="true">←</span> Back to Selected Work
          </button>
          <span className="details-index">
            PROJECT {project.number} / {project.category}
          </span>
        </div>

        <header className="details-header">
          <h1 id="details-title" className="details-title">
            {project.title}
          </h1>
          <p className="details-summary">{project.summary}</p>

          <ul className="tech-list" aria-label="Technologies and focus areas">
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-tag">
                {tech}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.repoUrl) && (
            <div className="details-external-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Visit Live Website <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  View GitHub Repository <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
        </header>

        <figure className="details-figure">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="details-image"
            loading="eager"
          />
        </figure>

        <section className="details-case-study" aria-label="Project case study">
          <div className="case-study-grid">
            <div className="case-study-block">
              <h2>Problem</h2>
              <p>{caseStudy.problem}</p>
            </div>
            <div className="case-study-block">
              <h2>Solution</h2>
              <p>{caseStudy.solution}</p>
            </div>
            <div className="case-study-block">
              <h2>Design Approach</h2>
              <p>{caseStudy.designApproach}</p>
            </div>
            <div className="case-study-block">
              <h2>Implementation</h2>
              <p>{caseStudy.implementation}</p>
            </div>
          </div>
        </section>

        <section className="details-highlights" aria-label="Key project highlights">
          <h2 className="details-subheading">Key Scope &amp; Deliverables</h2>
          <ul className="project-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {otherProjects.length > 0 && (
          <nav className="details-more" aria-label="Other projects">
            <h2 className="details-subheading">More Selected Projects</h2>
            <div className="details-more-grid">
              {otherProjects.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  className="details-more-item"
                  onClick={() => onSelectProject(other)}
                >
                  <span className="project-index">{other.number}</span>
                  <strong className="details-more-title">{other.title}</strong>
                  <span className="details-more-cat">{other.category}</span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </article>
  );
}
