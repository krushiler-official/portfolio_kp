import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { socialLinks } from '../data/socialLinks';
import { getScrollBehavior } from '../utils/motion';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const scrollToWork = () => document.querySelector('#projects')?.scrollIntoView({ behavior: getScrollBehavior() });
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: getScrollBehavior() });

  return (
    <section id="hero" className="hero-section relative min-h-[92svh] flex items-center overflow-hidden">
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="hero-accent absolute pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full pt-28 pb-24 lg:pt-36 lg:pb-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative z-10">
          <motion.div
            className="flex items-center gap-3 mb-7"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-status-dot" />
            <span className="font-body text-xs font-semibold tracking-[0.18em] uppercase" style={{ color: 'var(--taupe)' }}>
              Full Stack &amp; GenAI Developer
            </span>
          </motion.div>

          <motion.h1
            className="hero-title font-display font-bold mb-7"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.11, delayChildren: 0.18 }}
          >
            <span className="block overflow-hidden"><motion.span className="block" variants={reveal}>IDEAS INTO</motion.span></span>
            <span className="block overflow-hidden"><motion.span className="block hero-title-accent" variants={reveal}>DIGITAL</motion.span></span>
            <span className="block overflow-hidden"><motion.span className="block" variants={reveal}>EXPERIENCES.</motion.span></span>
          </motion.h1>

          <motion.p
            className="font-body text-base md:text-lg leading-relaxed mb-8 max-w-lg"
            style={{ color: 'var(--taupe)' }}
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.65, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            I'm Krushil — a Full Stack &amp; GenAI Developer building intelligent applications and thoughtful digital products.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 mb-10"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.74, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" onClick={scrollToWork} className="hero-button hero-button-primary" data-cursor="EXPLORE">
              Explore my work <ArrowUpRight size={16} />
            </button>
            <button type="button" onClick={scrollToContact} className="hero-button hero-button-secondary" data-cursor="CONNECT">
              Let's connect
            </button>
          </motion.div>

          <motion.div
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.86, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-body text-xs tracking-wide" style={{ color: 'var(--taupe)' }}>Based in Ahmedabad, India</span>
            <span className="hidden sm:block h-4 w-px" style={{ background: 'var(--border)' }} />
            <span className="flex items-center gap-2 font-body text-xs tracking-wide" style={{ color: 'var(--taupe)' }}>
              <span className="hero-status-dot" /> Available for opportunities
            </span>
            <span className="hidden sm:block h-4 w-px" style={{ background: 'var(--border)' }} />
            <div className="flex items-center gap-3">
              <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hero-social-link" data-cursor="GITHUB">
                <GithubIcon size={16} />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hero-social-link" data-cursor="LINKEDIN">
                <LinkedinIcon size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-art relative"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Abstract illustration representing creative development"
          role="img"
        >
          <div className="hero-art-grid absolute inset-0" />
          <div className="hero-art-index absolute top-6 left-6 font-body text-xs tracking-[0.16em] uppercase">Creative practice <span>— 01</span></div>
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-core">
            <span className="hero-core-mark">K<span>.</span></span>
          </div>
          <div className="hero-float-card hero-float-card-top">
            <Sparkles className="hero-float-icon" size={21} />
            <span><strong>Curious by nature</strong><small>Always learning, always building</small></span>
          </div>
          <div className="hero-float-card hero-float-card-bottom">
            <span className="hero-code-mark">&lt;/&gt;</span>
            <span><strong>From idea to impact</strong><small>Design · Engineering · AI</small></span>
          </div>
          <span className="hero-art-caption absolute bottom-6 right-6 font-body text-xs tracking-[0.14em] uppercase">Make it useful. Make it feel good.</span>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={scrollToWork}
        className="hero-scroll absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-2"
        aria-label="Scroll to selected work"
      >
        <span className="font-body text-[10px] tracking-[0.18em] uppercase">Scroll to explore</span>
        <ArrowDown size={13} />
      </button>
    </section>
  );
}
