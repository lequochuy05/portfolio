import emailjs from '@emailjs/browser';
import { useCallback, useEffect, useRef, useState } from 'react';

import Alert from '../components/Alert.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { profile } from '../constants/index.js';
import useAlert from '../hooks/useAlert.js';

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254;
const MESSAGE_MIN_LENGTH = 10;
const MESSAGE_MAX_LENGTH = 2000;
const SUCCESS_TOAST_MS = 3000;
const ERROR_TOAST_MS = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);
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
    alertTimeoutRef.current = window.setTimeout(() => {
      alertTimeoutRef.current = null;
      hideAlert();
    }, duration);
  };

  useEffect(() => {
    return () => clearAlertTimeout();
  }, []);

  const handleSpotlightMove = useCallback((event) => {
    if (event.pointerType !== 'mouse') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--y', `${event.clientY - rect.top}px`);
  }, []);

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (loading) return;

    const trimmedForm = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (trimmedForm.name.length < NAME_MIN_LENGTH) {
      nameInputRef.current?.focus();
      displayAlert({
        text: `Please enter your name (at least ${NAME_MIN_LENGTH} characters).`,
        type: 'danger',
        duration: ERROR_TOAST_MS,
      });
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedForm.email)) {
      emailInputRef.current?.focus();
      displayAlert({
        text: 'Please enter a valid email address.',
        type: 'danger',
        duration: ERROR_TOAST_MS,
      });
      return;
    }

    if (trimmedForm.message.length < MESSAGE_MIN_LENGTH) {
      messageInputRef.current?.focus();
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
          setForm({ name: '', email: '', message: '' });
          displayAlert({
            text: 'Message sent. Expect a reply soon.',
            type: 'success',
            duration: SUCCESS_TOAST_MS,
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          displayAlert({
            text: `Could not send message. Please email ${profile.email} directly.`,
            type: 'danger',
            duration: ERROR_TOAST_MS,
          });
        },
      );
  };

  return (
    <section
      id="contact"
      className="w-container flex min-h-[820px] scroll-mt-24 flex-col items-center justify-end pb-16 pt-48 sm:pt-60"
    >
      {alert.show && <Alert {...alert} onClose={dismissAlert} />}

      <div className="mb-10 flex flex-col items-center gap-4 text-center">
        <h2 className="display-font bg-gradient-to-r from-[#4DF3FF] via-[#7B5CFF] to-[#FF4D9D] bg-clip-text pb-2 text-[clamp(52px,10vw,144px)] font-extrabold text-transparent">
          Let’s talk
        </h2>
        <p className="text-sm text-[#AEB4D6]">
          Tip: click anywhere on the page to send a shockwave.
        </p>
        <p className="max-w-xl text-[17px] leading-[1.7] text-[#AEB4D6]">
          Looking for a backend intern or building something interesting? Send a message below or
          email{' '}
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring rounded font-semibold text-[#4DF3FF] hover:underline"
          >
            {profile.email}
          </a>
          .
        </p>
      </div>

      <div
        onPointerMove={handleSpotlightMove}
        className="project-panel w-full max-w-2xl"
        style={{ '--c': '123,92,255' }}
      >
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-name"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AEB4D6]"
            >
              Full name
            </label>
            <input
              ref={nameInputRef}
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={NAME_MAX_LENGTH}
              placeholder="Your name…"
              className="focus-ring w-full rounded-2xl border border-white/15 bg-[#05060F] px-5 py-3.5 text-[#F4F6FF] placeholder:text-[#AEB4D6]/65 transition-colors focus:border-[#4DF3FF]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-email"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AEB4D6]"
            >
              Email address
            </label>
            <input
              ref={emailInputRef}
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              spellCheck={false}
              value={form.email}
              onChange={handleChange}
              required
              maxLength={EMAIL_MAX_LENGTH}
              placeholder="you@company.com…"
              className="focus-ring w-full rounded-2xl border border-white/15 bg-[#05060F] px-5 py-3.5 text-[#F4F6FF] placeholder:text-[#AEB4D6]/65 transition-colors focus:border-[#4DF3FF]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-message"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AEB4D6]"
            >
              Your message
            </label>
            <textarea
              ref={messageInputRef}
              id="contact-message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
              maxLength={MESSAGE_MAX_LENGTH}
              placeholder="Tell me about your role, team, or backend project…"
              className="focus-ring w-full resize-none rounded-2xl border border-white/15 bg-[#05060F] px-5 py-3.5 text-[#F4F6FF] placeholder:text-[#AEB4D6]/65 transition-colors focus:border-[#4DF3FF]"
            />
          </div>

          <MagneticButton
            type="submit"
            variant="hot"
            disabled={loading}
            aria-busy={loading}
            className="w-full sm:w-fit"
          >
            <span>{loading ? 'Sending…' : 'Send message'}</span>
            <span aria-hidden="true">↗</span>
          </MagneticButton>
        </form>
      </div>
    </section>
  );
};

export default Contact;
