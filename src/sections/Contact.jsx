import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';

import useAlert from '../hooks/useAlert.js';
import Alert from '../components/Alert.jsx';

const Contact = () => {
  const formRef = useRef();

  const { alert, showAlert, hideAlert } = useAlert();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = ({ target: { name, value } }) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: 'WucHuy',
          from_email: form.email,
          to_email: 'tuan10062205@gmail.com',
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          setLoading(false);
          showAlert({
            show: true,
            text: 'Thank you for your message!',
            type: 'success',
          });

          setTimeout(() => {
            hideAlert(false);
            setForm({
              name: '',
              email: '',
              message: '',
            });
          }, [3000]);
        },
        (error) => {
          setLoading(false);
          console.error(error);

          showAlert({
            show: true,
            text: "I didn't receive your message!",
            type: 'danger',
          });
        },
      );
  };

  return (
    <section className="c-space my-20" id="contact">
      {alert.show && <Alert {...alert} />}

      <div className="relative min-h-screen flex items-center justify-center flex-col py-10">
        
        {/* Background Glowing Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-sky-400/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="bg-black-200/60 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[40px] shadow-2xl w-full max-w-2xl relative z-10 transition-all">
          <h3 className="text-4xl md:text-5xl font-bold text-white font-generalsans">Let's build together</h3>
          <p className="text-lg text-white-600 mt-4 leading-relaxed">
            Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col space-y-8">
            <label className="space-y-3">
              <span className="text-white-500 text-sm font-medium tracking-wide uppercase">Full Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-black-300 md:px-6 px-5 py-3 md:py-4 rounded-xl placeholder:text-white-600 text-white shadow-inner border border-white/5 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all"
                placeholder="What should I call you?"
              />
            </label>

            <label className="space-y-3">
              <span className="text-white-500 text-sm font-medium tracking-wide uppercase">Email address</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-black-300 md:px-6 px-5 py-3 md:py-4 rounded-xl placeholder:text-white-600 text-white shadow-inner border border-white/5 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all"
                placeholder="Where can I reach you?"
              />
            </label>

            <label className="space-y-3">
              <span className="text-white-500 text-sm font-medium tracking-wide uppercase">Your message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-black-300 md:px-6 px-5 py-3 md:py-4 rounded-xl placeholder:text-white-600 text-white shadow-inner border border-white/5 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all resize-none"
                placeholder="Hi, I think we need a design system for our products..."
              />
            </label>

            <button className="bg-sky-500 hover:bg-sky-400 text-black px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(56,189,248,0.3)] flex justify-center items-center text-lg font-bold gap-3 transition-all active:scale-95 w-full md:w-auto self-start mt-4" type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
              <img src="/assets/arrow-up.png" alt="arrow-up" className="w-4 h-4 object-contain brightness-0" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
