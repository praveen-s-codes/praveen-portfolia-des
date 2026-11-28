import { useState } from 'react';
import { TIMELINE_DATA } from '../data/portfolioData';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('education');
  const items = activeTab === 'education' ? TIMELINE_DATA.education : TIMELINE_DATA.journey;

  return (
    <section id="experience" className="work section" aria-labelledby="experience-heading">
      <div className="container">
        <h2 id="experience-heading" className="section__title" data-reveal>
          <span>Education</span> &amp; Journey
        </h2>

        <div className="work__container" data-reveal>
          <div className="work__tabs" role="tablist" aria-label="Experience and education tabs">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              className={`work__button ${activeTab === 'education' ? 'work-active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              Education
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'journey'}
              className={`work__button ${activeTab === 'journey' ? 'work-active' : ''}`}
              onClick={() => setActiveTab('journey')}
            >
              Focus &amp; Skills Journey
            </button>
          </div>

          <div className="work__area">
            <div className="work__line" aria-hidden="true" />

            <div className="work__content">
              {items.map((entry) => (
                <article key={entry.title} className="work__card">
                  <div className="work__data">
                    <div>
                      <h3 className="work__title">{entry.title}</h3>
                      <p className="work__subtitle">{entry.subtitle}</p>
                    </div>
                    <span className="work__year">{entry.year}</span>
                  </div>
                  <p className="work__description">{entry.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
