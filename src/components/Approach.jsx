import { APPROACH_PILLARS } from '../data/portfolioData';

export default function Approach() {
  return (
    <section className="approach section" aria-labelledby="approach-heading">
      <div className="container">
        <h2 id="approach-heading" className="section__title" data-reveal>
          What I <span>Bring</span>
        </h2>

        <div className="approach__grid" data-reveal>
          {APPROACH_PILLARS.map((pillar) => (
            <article key={pillar.number} className="approach__card">
              <span className="approach__num">{pillar.number}</span>
              <h3 className="approach__title">{pillar.title}</h3>
              <p className="approach__desc">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
