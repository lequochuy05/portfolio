import emailjs from '@emailjs/browser';
import { useEffect, useRef, useState } from 'react';

import useAlert from '../hooks/useAlert.js';
import Alert from '../components/Alert.jsx';
import { profile } from '../constants/index.js';

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254;
const MESSAGE_MIN_LENGTH = 10;
const MESSAGE_MAX_LENGTH = 2000;
const SUCCESS_TOAST_MS = 3000;
const ERROR_TOAST_MS = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const formRef = useRef();
  const alertTimeoutRef = useRef(null);

  const { alert, showAlert, hideAlert } = useAlert();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const clearAlertTimeout = () => {
    if (alertTimeoutRef.current) {
      clearTimeout(alertTimeoutRef.current);
      alertTimeoutRef.current = null;
    }
  };

  const dismissAlert = () => {
    clearAlertTimeout();
    hideAlert();
  };

  const displayAlert = ({ text, type, duration }) => {
    clearAlertTimeout();
    showAlert({ text, type });
    alertTimeoutRef.current = setTimeout(() => {
      alertTimeoutRef.current = null;
      hideAlert();
    }, duration);
  };

  useEffect(() => {
    return () => clearAlertTimeout();
  }, []);

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    const trimmedForm = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (trimmedForm.name.length < NAME_MIN_LENGTH) {
      displayAlert({
        text: `Please enter your name (at least ${NAME_MIN_LENGTH} characters).`,
        type: 'danger',
        duration: ERROR_TOAST_MS,
      });
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedForm.email)) {
      displayAlert({
        text: 'Please enter a valid email address.',
        type: 'danger',
        duration: ERROR_TOAST_MS,
      });
      return;
    }

    if (trimmedForm.message.length < MESSAGE_MIN_LENGTH) {
      displayAlert({
        text: `Please enter a message (at least ${MESSAGE_MIN_LENGTH} characters).`,
        type: 'danger',
        duration: ERROR_TOAST_MS,
      });
      return;
    }

    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: trimmedForm.name,
          to_name: profile.alias,
          from_email: trimmedForm.email,
          to_email: profile.email,
          message: trimmedForm.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          setLoading(false);
          setForm({
            name: '',
            email: '',
            message: '',
          });
          displayAlert({
            text: 'Thank you for your message! I will get back to you soon.',
            type: 'success',
            duration: SUCCESS_TOAST_MS,
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);

          displayAlert({
            text: "I didn't receive your message. Please email me directly instead.",
            type: 'danger',
            duration: ERROR_TOAST_MS,
          });
        },
      );
  };

  return (
    <section className="c-space my-20 scroll-mt-28" id="contact">
      {alert.show && <Alert {...alert} onClose={dismissAlert} />}

      <div className="relative flex min-h-[720px] flex-col items-center justify-center py-10">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vw] max-h-[600px] w-[60vw] max-w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/10 blur-[120px]" />

        <div className="glass-card relative z-10 w-full max-w-2xl rounded-[40px] p-8 transition-all md:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Contact</p>
          <h3 className="mt-4 font-generalsans text-4xl font-bold text-white md:text-5xl">Let's build together</h3>
          <p className="mt-4 text-lg leading-relaxed text-white-600">
            Have a backend idea, internship opportunity, or engineering question? Send a message or email me at{' '}
            <a href={`mailto:${profile.email}`} className="focus-ring rounded text-sky-300 hover:text-sky-200">
              {profile.email}
            </a>
            .
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="mt-10 flex flex-col space-y-7">
            <label className="space-y-3" htmlFor="name">
              <span className="text-sm font-medium uppercase tracking-wide text-white-500">Full name</span>
              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={NAME_MAX_LENGTH}
                className="focus-ring w-full rounded-xl border border-white/5 bg-black-300 px-5 py-3 text-white shadow-inner transition-all placeholder:text-white-600 focus:border-sky-400 md:px-6 md:py-4"
                placeholder="What should I call you?"
              />
            </label>

            <label className="space-y-3" htmlFor="email">
              <span className="text-sm font-medium uppercase tracking-wide text-white-500">Email address</span>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                maxLength={EMAIL_MAX_LENGTH}
                className="focus-ring w-full rounded-xl border border-white/5 bg-black-300 px-5 py-3 text-white shadow-inner transition-all placeholder:text-white-600 focus:border-sky-400 md:px-6 md:py-4"
                placeholder="Where can I reach you?"
              />
            </label>

            <label className="space-y-3" htmlFor="message">
              <span className="text-sm font-medium uppercase tracking-wide text-white-500">Your message</span>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                maxLength={MESSAGE_MAX_LENGTH}
                rows={5}
                className="focus-ring w-full resize-none rounded-xl border border-white/5 bg-black-300 px-5 py-3 text-white shadow-inner transition-all placeholder:text-white-600 focus:border-sky-400 md:px-6 md:py-4"
                placeholder="Hi Huy, I want to talk about a backend opportunity..."
              />
            </label>

            <button
              className="btn w-full self-start md:w-auto"
              type="submit"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? 'Sending...' : 'Send message'}
              <img src="/assets/arrow-up.png" alt="" className="h-4 w-4 object-contain brightness-0" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
