import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, Download } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';
import { getScrollBehavior } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'DESIGNLOOP', href: '#designloop' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map(({ href }) => document.querySelector(href));
    const triggers = sections.map((el, i) => {
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActive(navItems[i].href),
        onEnterBack: () => setActive(navItems[i].href),
      });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, []);

  useEffect(() => {
    if (!mobileMenuRef.current) return;
    if (menuOpen) {
      gsap.fromTo(mobileMenuRef.current,
        { yPercent: -100, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }
      );
    } else {
      gsap.to(mobileMenuRef.current, { yPercent: -100, autoAlpha: 0, duration: 0.3, ease: 'power3.in' });
    }
  }, [menuOpen]);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: getScrollBehavior() });
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-100 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(245,239,230,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : 'none',
          padding: scrolled ? '12px 0' : '20px 0',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: getScrollBehavior() })}
            className="font-display font-bold text-lg tracking-widest"
            style={{ color: 'var(--charcoal)' }}
            data-cursor="HOME"
          >
            KRUSHIL<span style={{ color: 'var(--red)' }}>®</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="font-body text-xs font-semibold tracking-widest transition-colors duration-200 relative"
                style={{ color: active === href ? 'var(--red)' : 'var(--taupe)' }}
                data-cursor={label}
              >
                {label}
                {active === href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px" style={{ background: 'var(--red)' }} />
                )}
              </button>
            ))}
            <a
              href={socialLinks.resume}
              download
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-widest transition-all duration-200 border"
              style={{ borderColor: 'var(--charcoal)', color: 'var(--charcoal)' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--charcoal)'; e.currentTarget.style.color = 'var(--white)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--charcoal)'; }}
              data-cursor="DOWNLOAD"
            >
              <Download size={12} /> RESUME
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            style={{ color: 'var(--charcoal)' }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-99 flex flex-col items-center justify-center gap-8 md:hidden"
        style={{ background: 'var(--charcoal)', visibility: 'hidden', opacity: 0 }}
      >
        <button
          className="absolute top-5 right-6"
          style={{ color: 'var(--white)' }}
          onClick={() => setMenuOpen(false)}
        >
          <X size={24} />
        </button>
        {navItems.map(({ label, href }) => (
          <button
            key={href}
            onClick={() => scrollTo(href)}
            className="font-display font-bold text-4xl tracking-widest"
            style={{ color: 'var(--white)' }}
          >
            {label}
          </button>
        ))}
        <a
          href={socialLinks.resume}
          download
          className="flex items-center gap-2 px-6 py-3 text-sm font-semibold tracking-widest border mt-4"
          style={{ borderColor: 'var(--red)', color: 'var(--red)' }}
        >
          <Download size={14} /> RESUME
        </a>
      </div>
    </>
  );
}
