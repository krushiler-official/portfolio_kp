import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { socialLinks } from '../data/socialLinks';
import { getScrollBehavior } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const currentYear = new Date().getFullYear();

export default function Footer() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.querySelectorAll('.reveal-line span'), {
        yPercent: 110,
        stagger: 0.06,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} id="footer" className="pt-20 sm:pt-24 lg:pt-28 pb-10 overflow-hidden" style={{ background: 'var(--charcoal)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headingRef} className="mb-16 border-b pb-16" style={{ borderColor: 'rgba(130,120,110,0.2)' }}>
          {["LET'S BUILD", 'SOMETHING', 'GREAT.'].map((line) => (
            <div key={line} className="reveal-line overflow-hidden leading-none">
              <span
                className="block font-display font-bold"
                style={{ fontSize: 'clamp(3rem, 9vw, 9rem)', color: 'var(--white)', letterSpacing: '-0.03em', lineHeight: 0.95, opacity: 0.08 }}
              >
                {line}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <p className="font-display font-bold text-2xl tracking-widest mb-3" style={{ color: 'var(--white)' }}>
              KRUSHIL<span style={{ color: 'var(--red-on-dark)' }}>®</span>
            </p>
            <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--taupe-on-dark)' }}>Creative Developer · Full Stack · GenAI</p>
            <p className="font-body text-xs mt-2" style={{ color: 'var(--taupe-on-dark)' }}>Ahmedabad, Gujarat, India</p>
          </div>

          <div>
            <p className="font-body text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--taupe-on-dark)' }}>Navigation</p>
            <div className="space-y-2">
              {['#about', '#projects', '#skills', '#designloop', '#contact'].map((href) => (
                <button
                  key={href}
                  onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: getScrollBehavior() })}
                  className="block font-body text-sm transition-colors duration-200 hover:text-(--red-on-dark)"
                  style={{ color: 'var(--white)' }}
                >
                  {href.replace('#', '').toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-body text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--taupe-on-dark)' }}>Connect</p>
            <div className="space-y-3">
              <a href={socialLinks.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-body text-sm transition-colors hover:text-(--red-on-dark)" style={{ color: 'var(--white)' }}>
                <GithubIcon size={14} /> GitHub
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-body text-sm transition-colors hover:text-(--red-on-dark)" style={{ color: 'var(--white)' }}>
                <LinkedinIcon size={14} /> LinkedIn
              </a>
              <a href={socialLinks.designloop} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-body text-sm transition-colors hover:text-(--red-on-dark)" style={{ color: 'var(--white)' }}>
                <ExternalLink size={14} /> DesignLoop
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: 'rgba(130,120,110,0.2)' }}>
          <p className="font-body text-xs" style={{ color: 'var(--taupe-on-dark)' }}>
            © {currentYear} Krushil H. Prajapati. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: getScrollBehavior() })}
            className="flex items-center gap-2 font-body text-xs font-semibold tracking-widest uppercase transition-colors hover:text-(--red-on-dark)"
            style={{ color: 'var(--taupe-on-dark)' }}
            data-cursor="TOP"
          >
            BACK TO TOP <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
