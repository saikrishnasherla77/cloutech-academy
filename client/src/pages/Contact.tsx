import React, { useState } from 'react';
import './pages.css';

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

const initialForm: ContactFormData = { name: '', email: '', message: '' };

const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  function validate(values: ContactFormData): Partial<ContactFormData> {
    const newErrors: Partial<ContactFormData> = {};
    if (!values.name.trim()) newErrors.name = 'Name is required';
    if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email is required';
    if (values.message.trim().length < 10) newErrors.message = 'Message should be at least 10 characters';
    return newErrors;
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      try {
        const base = process.env.REACT_APP_API_BASE;
        const endpoint = base ? `${base}/api/contact` : '/api/contact';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Failed to submit');
        setSubmitted(true);
        setForm(initialForm);
      } catch (_err) {
        setErrors((prev) => ({ ...prev, message: 'Submission failed. Please try again.' }));
      }
    }
  }

  return (
    <main className="page" role="main">
      <section className="section container">
        <h2>Contact Us</h2>
        <p>We typically reply within 1 business day.</p>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form__field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" value={form.name} onChange={handleChange} required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
            {errors.name && <span id="name-error" className="form__error">{errors.name}</span>}
          </div>

          <div className="form__field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
            {errors.email && <span id="email-error" className="form__error">{errors.email}</span>}
          </div>

          <div className="form__field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
            {errors.message && <span id="message-error" className="form__error">{errors.message}</span>}
          </div>

          <button type="submit" className="button">Send</button>
          {submitted && <p role="status" className="form__success">Thanks! Your message has been sent.</p>}
        </form>
      </section>
    </main>
  );
};

export default Contact;


