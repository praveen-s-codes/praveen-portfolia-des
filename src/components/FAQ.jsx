import { useState } from 'react';
import { FAQ_DATA } from '../data/portfolioData';

export default function FAQ() {
  const [openId, setOpenId] = useState(FAQ_DATA[0]?.id || null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="faq section" aria-labelledby="faq-heading">
      <div className="container">
        <h2 id="faq-heading" className="section__title" data-reveal>
          Frequently Asked <span>Questions</span>
        </h2>

        <div className="faq__list" data-reveal>
          {FAQ_DATA.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <article
                key={item.id}
                className={`faq__item ${isOpen ? 'is-open' : ''}`}
              >
                <h3 className="faq__heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq__question"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq__answer-wrap"
                  hidden={!isOpen}
                >
                  <p className="faq__answer">{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
