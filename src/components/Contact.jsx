import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiLoader, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { PERSONAL_INFO, EMAILJS_CONFIG } from '../constants/data.js';
import { isValidEmail } from '../utils/helpers.js';
import './Contact.css';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };
const STATUS = { IDLE: 'idle', SENDING: 'sending', SUCCESS: 'success', ERROR: 'error' };

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(STATUS.IDLE);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.';
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus(STATUS.SENDING);
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        EMAILJS_CONFIG.publicKey
      );
      setStatus(STATUS.SUCCESS);
      setForm(INITIAL_FORM);
    } catch (error) {
      setStatus(STATUS.ERROR);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s work together</h2>
          <p className="section-subtitle">Have a role or project in mind? Send a message and I&apos;ll get back to you.</p>
        </div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
          >
            <a className="contact-info-item" href={`mailto:${PERSONAL_INFO.email}`}>
              <span className="contact-info-icon">
                <FiMail size={18} />
              </span>
              <div>
                <span className="contact-info-label">Email</span>
                <span className="contact-info-value">{PERSONAL_INFO.email}</span>
              </div>
            </a>

            <a className="contact-info-item" href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`}>
              <span className="contact-info-icon">
                <FiPhone size={18} />
              </span>
              <div>
                <span className="contact-info-label">Phone</span>
                <span className="contact-info-value">{PERSONAL_INFO.phone}</span>
              </div>
            </a>

            <a className="contact-info-item" href={PERSONAL_INFO.github} target="_blank" rel="noreferrer">
              <span className="contact-info-icon">
                <FiGithub size={18} />
              </span>
              <div>
                <span className="contact-info-label">GitHub</span>
                <span className="contact-info-value">View profile</span>
              </div>
            </a>

            <a className="contact-info-item" href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-info-icon">
                <FiLinkedin size={18} />
              </span>
              <div>
                <span className="contact-info-label">LinkedIn</span>
                <span className="contact-info-value">View profile</span>
              </div>
            </a>
          </motion.div>

          <motion.form
            className="card contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about the opportunity or project."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary contact-submit" disabled={status === STATUS.SENDING}>
              {status === STATUS.SENDING ? (
                <>
                  <FiLoader className="spin" size={17} /> Sending...
                </>
              ) : (
                'Send Message'
              )}
            </button>

            {status === STATUS.SUCCESS && (
              <p className="form-status form-status-success">
                <FiCheckCircle size={16} /> Message sent successfully. I&apos;ll reply soon.
              </p>
            )}
            {status === STATUS.ERROR && (
              <p className="form-status form-status-error">
                <FiAlertCircle size={16} /> Something went wrong. Please try again.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
