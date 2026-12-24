import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { socialLinks } from '../data/socialLinks';

gsap.registerPlugin(ScrollTrigger);

const INITIAL = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState({ state: 'idle', message: '' });
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.querySelectorAll('.reveal-line span'), {
        yPercent: 110,
        stagger: 0.06,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submission.state === 'sending') return;

    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setSubmission({ state: 'idle', message: '' });
      return;
    }
    setErrors({});

    if (!accessKey) {
      setSubmission({
        state: 'error',
        message: 'The contact form is not configured yet. Please email me directly instead.',
      });
      return;
    }

    setSubmission({ state: 'sending', message: '' });
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: accessKey, ...form }),
      });
      const result = await response.json();

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Your message could not be sent. Please try again.');
      }

      setForm(INITIAL);
      setSubmission({ state: 'success', message: 'Thanks for reaching out! Your message has been sent.' });
    } catch (error) {
      setSubmission({
        state: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      });
    }
  };

  const field = (key, label, type = 'text', multiline = false) => (
    <div key={key}>
      <label htmlFor={key} className="block font-body text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'var(--taupe)' }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={5}
          id={key}
          value={form[key]}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `${key}-error` : undefined}
          className="w-full bg-transparent border px-4 py-3 font-body text-sm outline-none transition-colors duration-200 resize-none"
          style={{ borderColor: errors[key] ? 'var(--red)' : 'var(--border)', color: 'var(--charcoal)' }}
          onFocus={(e) => { e.target.style.borderColor = 'var(--charcoal)'; }}
          onBlur={(e) => { e.target.style.borderColor = errors[key] ? 'var(--red)' : 'var(--border)'; }}
        />
      ) : (
        <input
          id={key}
          type={type}
          value={form[key]}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `${key}-error` : undefined}
          className="w-full bg-transparent border px-4 py-3 font-body text-sm outline-none transition-colors duration-200"
          style={{ borderColor: errors[key] ? 'var(--red)' : 'var(--border)', color: 'var(--charcoal)' }}
          onFocus={(e) => { e.target.style.borderColor = 'var(--charcoal)'; }}
          onBlur={(e) => { e.target.style.borderColor = errors[key] ? 'var(--red)' : 'var(--border)'; }}
        />
      )}
      {errors[key] && <p id={`${key}-error`} className="font-body text-xs mt-1" style={{ color: 'var(--red)' }}>{errors[key]}</p>}
    </div>
  );

  return (
    <section ref={sectionRef} id="contact" className="py-20 sm:py-24 lg:py-28" style={{ background: 'var(--beige)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--red)' }}>06 — Contact</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <div ref={headingRef} className="mb-8">
              {['HAVE SOMETHING', 'INTERESTING', 'IN MIND?'].map((line) => (
                <div key={line} className="reveal-line overflow-hidden leading-none">
                  <span
                    className="block font-display font-bold"
                    style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', color: 'var(--charcoal)', letterSpacing: '-0.02em', lineHeight: 1.05 }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-body text-base leading-relaxed mb-12" style={{ color: 'var(--taupe)' }}>
              Let's connect, collaborate, and create something meaningful.
            </p>

            <div className="space-y-4">
              <a href={`mailto:${socialLinks.email}`} className="flex items-center gap-3 group" style={{ color: 'var(--taupe)' }}>
                <Mail size={16} />
                <span className="font-body text-sm group-hover:text-(--red) transition-colors">{socialLinks.email}</span>
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 group" style={{ color: 'var(--taupe)' }}>
                <LinkedinIcon size={16} />
                <span className="font-body text-sm group-hover:text-(--red) transition-colors">linkedin.com/in/krushil-prajapati</span>
              </a>
              <a href={socialLinks.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 group" style={{ color: 'var(--taupe)' }}>
                <GithubIcon size={16} />
                <span className="font-body text-sm group-hover:text-(--red)transition-colors">github.com/krushiler-official</span>
              </a>
              <a href={socialLinks.resume} download className="flex items-center gap-3 group" style={{ color: 'var(--taupe)' }}>
                <Download size={16} />
                <span className="font-body text-sm group-hover:text-(--red) transition-colors">Download Resume</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {field('name', 'Name')}
              {field('email', 'Email', 'email')}
            </div>
            {field('subject', 'Subject')}
            {field('message', 'Message', 'text', true)}
            {submission.message && (
              <p
                className="font-body text-sm"
                style={{ color: submission.state === 'error' ? 'var(--red)' : 'var(--taupe)' }}
                role={submission.state === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {submission.message}
              </p>
            )}
            <button
              type="submit"
              disabled={submission.state === 'sending'}
              className="flex items-center gap-3 px-8 py-4 font-body font-semibold text-sm tracking-wider transition-all duration-200 w-full justify-center"
              style={{
                background: submission.state === 'sending' ? 'var(--taupe)' : 'var(--charcoal)',
                color: 'var(--white)',
                cursor: submission.state === 'sending' ? 'wait' : 'pointer',
              }}
              onMouseEnter={(e) => {
                if (submission.state !== 'sending') e.currentTarget.style.background = 'var(--red)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = submission.state === 'sending' ? 'var(--taupe)' : 'var(--charcoal)';
              }}
              data-cursor="SEND"
            >
              <Send size={14} /> {submission.state === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
            </button>
          </form>
        </div>

        <div className="mt-16 border-t pt-10" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--charcoal)' }}>FIND ME</h3>
              <p className="font-body text-sm mt-1" style={{ color: 'var(--taupe)' }}>
                Abadnagar, Bopal, Ahmedabad, Gujarat, India — 380058
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Abadnagar%2C%20Bopal%2C%20Ahmedabad%2C%20Gujarat%2C%20India%20380058"
              target="_blank"
              rel="noreferrer"
              className="font-body text-sm font-semibold underline underline-offset-4"
              style={{ color: 'var(--red)' }}
            >
              Open in Google Maps
            </a>
          </div>
          <iframe
            title="Map showing Abadnagar, Bopal, Ahmedabad"
            src="https://www.google.com/maps?q=Abadnagar%2C%20Bopal%2C%20Ahmedabad%2C%20Gujarat%2C%20India%20380058&output=embed"
            className="w-full border-0"
            style={{ height: 'clamp(260px, 38vw, 420px)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
