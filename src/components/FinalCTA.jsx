import { useRef, useState } from 'react';
import ContactForm from './ContactForm';
import StarCtaButton from './StarCtaButton';

export default function FinalCTA({ theme = 'dark' }) {
  const [formOpen, setFormOpen] = useState(false);
  const formWrapperRef = useRef(null);

  const handleOpenForm = () => {
    setFormOpen(true);
    requestAnimationFrame(() => {
      formWrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  return (
    <section
      id="project-cta"
      className="final-cta section"
      aria-labelledby="final-cta-heading"
    >
      <div className="container">
        <div className="final-cta__card" data-reveal>
          <div className="blob-animate final-cta__blob" aria-hidden="true" />

          <div className="final-cta__header">
            <span className="final-cta__eyebrow">Available for Projects &amp; Roles</span>
            <h2 id="final-cta-heading" className="final-cta__title">
              Have a Project in Mind?
            </h2>
            <p className="final-cta__subtitle">
              Share your project scope, role details, or collaboration idea to start a conversation.
            </p>

            {!formOpen ? (
              <StarCtaButton
                as="button"
                className="final-cta__btn"
                onClick={handleOpenForm}
                aria-expanded={formOpen}
                aria-controls="visitor-contact-form"
                theme={theme}
                variant="primary"
                stars={2}
                radius={12}
              >
                Let&apos;s Work Together <span aria-hidden="true">→</span>
              </StarCtaButton>
            ) : (
              <button
                type="button"
                className="button button--ghost final-cta__close-btn"
                onClick={() => setFormOpen(false)}
                aria-expanded={formOpen}
                aria-controls="visitor-contact-form"
              >
                Hide Contact Form
              </button>
            )}
          </div>

          {formOpen && (
            <div
              id="visitor-contact-form"
              ref={formWrapperRef}
              className="final-cta__form-wrap"
            >
              <ContactForm onClose={() => setFormOpen(false)} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
