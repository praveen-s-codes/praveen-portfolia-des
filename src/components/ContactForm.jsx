import { useRef, useState } from 'react';
import { CONTACT_DATA, CONTACT_PURPOSES } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_VALUES = {
  name: '',
  email: '',
  purpose: '',
  message: '',
  company: '', // Honeypot field for spam bots
};

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Full Name is required.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Email Address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.purpose || !CONTACT_PURPOSES.includes(values.purpose)) {
    errors.purpose = 'Please select a purpose of contact.';
  }

  if (!trimmedMessage) {
    errors.message = 'Message is required.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Please enter at least 10 characters.';
  }

  return errors;
}

export default function ContactForm({ onClose }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const lastSubmittedRef = useRef('');

  const isSubmitting = status.type === 'loading';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type === 'error' || status.type === 'success') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      purpose: values.purpose,
      message: values.message.trim(),
      company: values.company,
    };

    const fingerprint = JSON.stringify({
      name: payload.name,
      email: payload.email,
      purpose: payload.purpose,
      message: payload.message,
    });

    if (lastSubmittedRef.current === fingerprint) {
      setStatus({
        type: 'error',
        message: 'This message was already submitted. Please wait or update your message.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your message...' });

    const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL || '/api/contact';

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus({
          type: 'error',
          message:
            data.error ||
            'Unable to send message right now. Please try emailing directly below.',
        });
        return;
      }

      lastSubmittedRef.current = fingerprint;
      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus({
        type: 'success',
        message:
          data.message ||
          'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Could not reach the contact service. Please email directly using the link below.',
      });
    }
  };

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Project inquiry contact form"
    >
      {/* Honeypot field hidden from human visitors */}
      <div className="contact-form__honeypot" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={handleChange}
        />
      </div>

      <div className="contact-form__grid">
        <div className="contact-form__field">
          <label htmlFor="contact-name" className="contact-form__label">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            className={`contact-form__input ${errors.name ? 'is-invalid' : ''}`}
            placeholder="Your full name"
            value={values.name}
            onChange={handleChange}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && (
            <span id="contact-name-error" className="contact-form__error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-email" className="contact-form__label">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className={`contact-form__input ${errors.email ? 'is-invalid' : ''}`}
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && (
            <span id="contact-email-error" className="contact-form__error" role="alert">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-purpose" className="contact-form__label">
          Purpose of Contact <span aria-hidden="true">*</span>
        </label>
        <select
          id="contact-purpose"
          name="purpose"
          className={`contact-form__input contact-form__select ${errors.purpose ? 'is-invalid' : ''}`}
          value={values.purpose}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          aria-invalid={Boolean(errors.purpose)}
          aria-describedby={errors.purpose ? 'contact-purpose-error' : undefined}
        >
          <option value="">Select a purpose...</option>
          {CONTACT_PURPOSES.map((purpose) => (
            <option key={purpose} value={purpose}>
              {purpose}
            </option>
          ))}
        </select>
        {errors.purpose && (
          <span id="contact-purpose-error" className="contact-form__error" role="alert">
            {errors.purpose}
          </span>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-message" className="contact-form__label">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          className={`contact-form__input contact-form__textarea ${errors.message ? 'is-invalid' : ''}`}
          placeholder="Tell me about your project, timeline, or how we can collaborate..."
          value={values.message}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message && (
          <span id="contact-message-error" className="contact-form__error" role="alert">
            {errors.message}
          </span>
        )}
      </div>

      {status.message && (
        <div
          className={`contact-form__status contact-form__status--${status.type}`}
          role="status"
          aria-live="polite"
        >
          <span>{status.message}</span>
          {status.type === 'error' && (
            <a href={`mailto:${CONTACT_DATA.email}`} className="contact-form__fallback-link">
              Email {CONTACT_DATA.email}
            </a>
          )}
        </div>
      )}

      <div className="contact-form__actions">
        <button
          type="submit"
          className="button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>

        {onClose && (
          <button
            type="button"
            className="button button--ghost"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
