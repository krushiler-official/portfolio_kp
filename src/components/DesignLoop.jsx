import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Mail } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const services = [
  'Business Websites',
  'Landing Pages',
  'UI Development',
  'Website Redesign',
  'AI-Powered Web Experiences',
];

export default function DesignLoop() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const marqueeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.querySelectorAll('.reveal-line span'), {
        yPercent: 110,
        stagger: 0.06,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 80%' },
      });

      gsap.from('.dl-service', {
        opacity: 0,
        x: -20,
        stagger: 0.08,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.dl-services', start: 'top 85%' },
      });

      // Marquee
      if (marqueeRef.current && !prefersReducedMotion()) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 18,
          ease: 'none',
          repeat: -1,
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="designloop"
      className="py-20 sm:py-24 lg:py-28 overflow-hidden"
      style={{ background: 'var(--dark)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--red-on-dark)' }}>05 — Agency</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <div ref={headingRef} className="mb-8">
              {['WE TURN IDEAS', 'INTO DIGITAL', 'EXPERIENCES.'].map((line) => (
                <div key={line} className="reveal-line overflow-hidden leading-none">
                  <span
                    className="block font-display font-bold"
                    style={{
                      fontSize: 'clamp(2rem, 4.5vw, 4rem)',
                      color: 'var(--white)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1.05,
                    }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-body text-base leading-relaxed mb-10" style={{ color: 'var(--taupe-on-dark)' }}>
              DesignLoop is an independent creative development initiative focused on building modern websites, landing pages, and digital experiences for businesses.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={socialLinks.designloop}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-7 py-3.5 font-body font-semibold text-sm tracking-wider transition-all duration-200"
                style={{ background: 'var(--red)', color: 'var(--white)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--white)';
                  e.currentTarget.style.color = 'var(--charcoal)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--red)';
                  e.currentTarget.style.color = 'var(--white)';
                }}
                data-cursor="EXPLORE"
              >
                EXPLORE DESIGNLOOP <ExternalLink size={14} />
              </a>
              <a
                href={`mailto:${socialLinks.designloopEmail}`}
                className="flex items-center gap-2 px-7 py-3.5 font-body font-semibold text-sm tracking-wider border transition-all duration-200"
                style={{ borderColor: 'var(--taupe)', color: 'var(--white)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--white)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--taupe)'; }}
                data-cursor="EMAIL"
              >
                <Mail size={14} /> GET IN TOUCH
              </a>
            </div>
          </div>

          {/* Right — Services */}
          <div>
            <p className="font-body text-xs font-semibold tracking-[0.2em] uppercase mb-6" style={{ color: 'var(--taupe-on-dark)' }}>
              Services
            </p>
            <div className="dl-services space-y-0">
              {services.map((service, i) => (
                <div
                  key={service}
                  className="dl-service flex items-center justify-between py-5 border-b group cursor-default"
                  style={{ borderColor: 'rgba(130,120,110,0.3)' }}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display font-bold text-xs" style={{ color: 'var(--red-on-dark)' }}>0{i + 1}</span>
                    <span
                      className="font-display font-semibold text-lg transition-colors duration-200 group-hover:text-(--red-on-dark)"
                      style={{ color: 'var(--white)' }}
                    >
                      {service}
                    </span>
                  </div>
                  <span
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: 'var(--red-on-dark)' }}
                  >
                    →
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t" style={{ borderColor: 'rgba(130,120,110,0.3)' }}>
              <p className="font-body text-xs" style={{ color: 'var(--taupe-on-dark)' }}>Contact</p>
              <a
                href={`mailto:${socialLinks.designloopEmail}`}
                className="font-body text-sm mt-1 block transition-colors duration-200 hover:text-(--red-on-dark)"
                style={{ color: 'var(--white)' }}
              >
                {socialLinks.designloopEmail}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20 overflow-hidden border-t border-b py-5" style={{ borderColor: 'rgba(130,120,110,0.2)' }}>
        <div ref={marqueeRef} className="flex gap-12 whitespace-nowrap" style={{ width: 'max-content' }}>
          {Array(8).fill('DESIGNLOOP · CREATIVE DEVELOPMENT · DIGITAL EXPERIENCES · ').map((t, i) => (
            <span key={i} className="font-display font-bold text-2xl tracking-widest" style={{ color: 'rgba(255,253,249,0.08)' }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
