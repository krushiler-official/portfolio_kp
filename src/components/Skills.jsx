import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillCategories } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('frontend');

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

  const current = skillCategories.find((category) => category.id === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 sm:py-24 lg:py-28"
      style={{ background: 'var(--beige)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--red)' }}>03 — Skills</span>
        </div>

        <div ref={headingRef} className="mb-12 md:mb-14">
          {['TOOLS OF', "MY TRADE."].map((line) => (
            <div key={line} className="reveal-line overflow-hidden leading-none">
              <span
                className="block font-display font-bold"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                  color: 'var(--charcoal)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.0,
                }}
              >
                {line}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-9">
          {skillCategories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveCategory(id)}
              aria-pressed={activeCategory === id}
              className="px-5 py-2.5 font-body text-xs font-semibold tracking-widest uppercase transition-all duration-200 border"
              style={{
                background: activeCategory === id ? 'var(--charcoal)' : 'transparent',
                color: activeCategory === id ? 'var(--white)' : 'var(--taupe)',
                borderColor: activeCategory === id ? 'var(--charcoal)' : 'var(--border)',
              }}
              data-cursor={label}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {current?.skills.map(({ name, desc }) => (
            <div
              key={name}
              className="skill-tile group relative p-4 border cursor-default transition-all duration-200 overflow-hidden"
              style={{ borderColor: 'var(--border)', background: 'var(--white)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--red)';
                e.currentTarget.style.background = 'var(--charcoal)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--white)';
              }}
            >
              <p
                className="font-display font-semibold text-sm mb-1 transition-colors duration-200 group-hover:text-white"
                style={{ color: 'var(--charcoal)' }}
              >
                {name}
              </p>
              <p
                className="font-body text-xs leading-snug transition-colors duration-200 group-hover:text-(--border)]"
                style={{ color: 'var(--taupe)' }}
              >
                {desc}
              </p>
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-300"
                style={{ background: 'var(--red)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
