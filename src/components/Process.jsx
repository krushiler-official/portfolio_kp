import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: '01',
    title: 'DISCOVER',
    desc: 'Understand requirements, user problems, and project goals before writing a single line of code.',
  },
  {
    id: '02',
    title: 'ARCHITECT',
    desc: 'Plan frontend, backend, databases, APIs, and AI integrations with a clear technical blueprint.',
  },
  {
    id: '03',
    title: 'DEVELOP',
    desc: 'Build interfaces, application logic, APIs, and AI features with clean, maintainable code.',
  },
  {
    id: '04',
    title: 'REFINE',
    desc: 'Test, optimize, deploy, and continuously improve based on real-world feedback.',
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.querySelectorAll('.reveal-line span'), {
        yPercent: 110,
        stagger: 0.06,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 80%' },
      });

      gsap.utils.toArray('.process-step').forEach((step, i) => {
        gsap.from(step, {
          opacity: 0,
          x: -30,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: step, start: 'top 85%' },
          delay: i * 0.05,
        });
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-20 sm:py-24 lg:py-28"
      style={{ background: 'var(--white)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--red)' }}>04 — Process</span>
        </div>

        <div ref={headingRef} className="mb-14 md:mb-16">
          {['FROM IDEA TO', 'IMPLEMENTATION.'].map((line) => (
            <div key={line} className="reveal-line overflow-hidden leading-none">
              <span
                className="block font-display font-bold"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                  color: 'var(--charcoal)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                }}
              >
                {line}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {steps.map((step) => (
            <div
              key={step.id}
              className="process-step group relative p-6 md:p-8 border-r last:border-r-0 border-b md:border-b-0"
              style={{ borderColor: 'var(--border)' }}
            >
              {/* Step number */}
              <div className="mb-6">
                <span
                  className="font-display font-bold text-6xl opacity-10 select-none"
                  style={{ color: 'var(--charcoal)' }}
                >
                  {step.id}
                </span>
              </div>

              {/* Indicator dot */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--red)' }} />
                <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
              </div>

              <h3
                className="font-display font-bold text-xl mb-3"
                style={{ color: 'var(--charcoal)', letterSpacing: '-0.01em' }}
              >
                {step.title}
              </h3>
              <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--taupe)' }}>
                {step.desc}
              </p>

              {/* Active indicator on hover */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full"
                style={{ background: 'var(--red)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
