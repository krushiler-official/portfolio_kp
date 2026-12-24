import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillCategories } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

const marqueeSkills = skillCategories.flatMap(({ skills }) => skills.map(({ name }) => name));

const highlights = [
  { label: 'Full Stack Development', desc: 'End-to-end web applications from database to UI.' },
  { label: 'AI & GenAI Applications', desc: 'Intelligent products powered by LLMs and APIs.' },
  { label: 'Product Building', desc: 'Turning ideas into complete, usable digital products.' },
];

export default function About() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.querySelectorAll('.reveal-line span'), {
        yPercent: 110,
        stagger: 0.06,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 80%' },
      });

      gsap.from(textRef.current?.querySelectorAll('p'), {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: textRef.current, start: 'top 80%' },
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-14 sm:py-16 lg:py-20"
      style={{ background: 'var(--white)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-8">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--red)' }}>01 — About</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left — Heading */}
          <div ref={headingRef}>
            {['THE DEVELOPER', 'BEHIND THE', 'IDEAS.'].map((line) => (
              <div key={line} className="reveal-line overflow-hidden leading-none mb-1">
                <span
                  className="block font-display font-bold"
                  style={{
                    fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
                    color: 'var(--charcoal)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.05,
                  }}
                >
                  {line}
                </span>
              </div>
            ))}

            {/* Education block */}
            <div className="mt-10 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
              <p className="font-body text-xs tracking-widest uppercase mb-2" style={{ color: 'var(--taupe)' }}>Education</p>
              <p className="font-display font-semibold text-lg" style={{ color: 'var(--charcoal)' }}>B.Tech Computer Engineering</p>
              <p className="font-body text-sm mt-1" style={{ color: 'var(--taupe)' }}>Indus University · 2022–2026</p>
              <p className="font-body text-sm" style={{ color: 'var(--taupe)' }}>Ahmedabad, Gujarat, India</p>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <div ref={textRef} className="space-y-5">
              <p className="font-editorial italic text-xl leading-relaxed" style={{ color: 'var(--charcoal)' }}>
                "I'm a Computer Engineering student in Ahmedabad who enjoys building useful web products and exploring how AI can make them smarter."
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: 'var(--taupe)' }}>
                I work across the stack—from React interfaces to Python or Node.js backends, APIs, and databases. I enjoy understanding how each part fits together and turning an idea into a complete, practical product.
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: 'var(--taupe)' }}>
                Recent projects include AI tools for meeting insights and document Q&A, alongside full-stack products for service bookings and café operations. I’m especially interested in thoughtful user experiences, real-time features, and grounded AI integrations using tools like Gemini and RAG.
              </p>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {highlights.map(({ label, desc }, i) => (
            <div
              key={label}
              className="highlight-card flex items-start gap-4 p-4 sm:p-5 border transition-all duration-300 group"
              style={{ borderColor: 'var(--border)' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.background = 'var(--beige)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'transparent'; }}
            >
              <span className="font-display font-bold text-xs mt-1" style={{ color: 'var(--red)' }}>0{i + 1}</span>
              <div>
                <p className="font-display font-semibold text-sm mb-1" style={{ color: 'var(--charcoal)' }}>{label}</p>
                <p className="font-body text-sm" style={{ color: 'var(--taupe)' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px" style={{ background: 'var(--red)' }} />
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--taupe)' }}>
              Tools I work with
            </span>
          </div>
          <div className="overflow-hidden" aria-label="Skills and technologies">
            <div className="about-skills-track flex w-max">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 items-center gap-3 pr-3"
                >
                  {marqueeSkills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border font-body text-xs font-semibold whitespace-nowrap"
                      style={{ borderColor: 'var(--border)', color: 'var(--charcoal)', background: 'var(--beige)' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--red)' }} />
                      {skill}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
