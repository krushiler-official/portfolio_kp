import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import gsap from 'gsap';

// Decorative SVG placeholder for projects without screenshots
function ProjectVisual({ project }) {
  const shapes = {
    '#E64B35': ['M20,20 L80,20 L80,80 L20,80Z', 'M50,10 L90,70 L10,70Z', 'M50,50 m-30,0 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0'],
    '#28241F': ['M15,50 L50,15 L85,50 L50,85Z', 'M20,20 L80,20 L80,80 L20,80Z', 'M50,20 L80,80 L20,80Z'],
    '#82786E': ['M50,10 L90,50 L50,90 L10,50Z', 'M25,25 L75,25 L75,75 L25,75Z', 'M50,15 a35,35 0 1,0 0.001,0'],
  };
  const color = project.color;
  const s = shapes[color] || shapes['#28241F'];

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 60% 40%, ${color}22 0%, ${color}08 60%, transparent 100%)`,
        }}
      />
      {/* Large number watermark */}
      <span
        className="absolute font-display font-bold select-none pointer-events-none"
        style={{
          fontSize: 'clamp(8rem, 20vw, 18rem)',
          color: color,
          opacity: 0.06,
          lineHeight: 1,
          right: '-2%',
          bottom: '-5%',
          letterSpacing: '-0.05em',
        }}
      >
        {project.id}
      </span>
      {/* Geometric shapes */}
      <svg viewBox="0 0 100 100" className="absolute w-32 h-32 opacity-10" style={{ top: '10%', left: '8%' }}>
        <path d={s[0]} fill="none" stroke={color} strokeWidth="1.5" />
      </svg>
      <svg viewBox="0 0 100 100" className="absolute w-20 h-20 opacity-8" style={{ bottom: '15%', right: '12%' }}>
        <path d={s[1]} fill="none" stroke={color} strokeWidth="1.5" />
      </svg>
      {/* Center content */}
      <div className="relative z-10 text-center px-8">
        <div
          className="font-display font-bold text-xs tracking-[0.3em] uppercase mb-3"
          style={{ color: color, opacity: 0.6 }}
        >
          {project.category}
        </div>
        <div
          className="font-display font-bold"
          style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', color: 'var(--charcoal)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
        >
          {project.title}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {project.tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="font-body text-xs px-2 py-0.5"
              style={{ background: color + '18', color: 'var(--taupe)', border: `1px solid ${color}30` }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const rowRef = useRef(null);
  const imgRef = useRef(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const isEven = index % 2 === 0;
  const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl !== '#');

  const openModal = (event) => {
    triggerRef.current = event.currentTarget;
    setOpen(true);
  };

  // Magnetic tilt on hover
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const onMove = (e) => {
      const rect = row.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
      gsap.to(imgRef.current, { rotateY: x, rotateX: -y, duration: 0.4, ease: 'power2.out', transformPerspective: 800 });
    };
    const onLeave = () => {
      gsap.to(imgRef.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    };
    row.addEventListener('mousemove', onMove);
    row.addEventListener('mouseleave', onLeave);
    return () => { row.removeEventListener('mousemove', onMove); row.removeEventListener('mouseleave', onLeave); };
  }, []);

  // Keep keyboard focus inside the dialog and return it to the opener when closed.
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const modal = modalRef.current;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !modal) return;

      const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) {
        event.preventDefault();
      } else if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    modal?.addEventListener('keydown', onKeyDown);
    return () => {
      modal?.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      {/* ── ROW ── */}
      <article
        ref={rowRef}
        className="proj-row group border-t"
        style={{ borderColor: 'var(--border)' }}
      >
        <div
          className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-1 gap-0 items-stretch min-h-105 lg:h-130"
        >
          {/* ── IMAGE PANEL ── */}
          <div
            className={`proj-img-wrap relative w-full aspect-16/10 overflow-hidden lg:col-span-6 lg:self-center cursor-pointer
              ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
            style={{ background: project.color + '12', clipPath: 'inset(0 0 0 0)' }}
            data-cursor="VIEW PROJECT"
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`View ${project.title} case study`}
            onClick={openModal}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openModal(event);
              }
            }}
          >
            <div ref={imgRef} className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">
                  <ProjectVisual project={project} />
                </div>
              )}
            </div>

            {/* Hover overlay */}
            <div
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400"
              style={{ background: 'rgba(40,36,31,0.75)' }}
            >
              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-sm tracking-[0.15em] uppercase" style={{ color: 'var(--white)' }}>
                  VIEW CASE STUDY
                </span>
                <ArrowUpRight size={18} color="var(--white)" />
              </div>
            </div>

            {/* Category badge */}
            <div className="absolute top-5 left-5">
              <span
                className="font-body text-xs font-semibold tracking-widest uppercase px-3 py-1.5"
                style={{ background: 'var(--beige)', color: 'var(--charcoal)' }}
              >
                {project.category}
              </span>
            </div>
          </div>

          {/* ── CONTENT PANEL ── */}
          <div
            className={`lg:col-span-6 lg:min-h-0 flex flex-col justify-between p-8 md:p-10 lg:p-9
              ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
            style={{ borderLeft: isEven ? `1px solid var(--border)` : 'none', borderRight: !isEven ? `1px solid var(--border)` : 'none' }}
          >
            {/* Top */}
            <div>
              {/* Number + title row */}
              <div className="flex items-start justify-between mb-4">
                <span
                  className="proj-num font-display font-bold"
                  style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', color: project.color, opacity: 0.15, lineHeight: 1, letterSpacing: '-0.04em' }}
                >
                  {project.id}
                </span>
                <div className="flex items-center gap-3 mt-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 border transition-all duration-200"
                    style={{ borderColor: 'var(--border)', color: 'var(--taupe)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--charcoal)'; e.currentTarget.style.color = 'var(--charcoal)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--taupe)'; }}
                    title="GitHub"
                    data-cursor="GITHUB"
                  >
                    <GithubIcon size={14} />
                  </a>
                  {hasLiveDemo && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 border transition-all duration-200"
                      style={{ borderColor: 'var(--border)', color: 'var(--taupe)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--charcoal)'; e.currentTarget.style.color = 'var(--charcoal)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--taupe)'; }}
                      title="Live Demo"
                      data-cursor="LIVE"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>

              <h3
                className="font-display font-bold mb-2 leading-tight line-clamp-2"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--charcoal)', letterSpacing: '-0.025em' }}
              >
                {project.title}
              </h3>

              <p
                className="font-body text-sm font-medium mb-3 tracking-wide"
                style={{ color: project.color }}
              >
                {project.tagline}
              </p>

              <p className="font-body text-sm leading-relaxed mb-5 line-clamp-3" style={{ color: 'var(--taupe)', maxWidth: '42ch' }}>
                {project.description}
              </p>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-body text-xs px-3 py-1 border"
                    style={{ borderColor: 'var(--border)', color: 'var(--taupe)', background: 'var(--beige)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={openModal}
                aria-haspopup="dialog"
                className="group/btn flex items-center gap-2 font-body text-xs font-bold tracking-[0.15em] uppercase transition-all duration-200"
                style={{ color: 'var(--charcoal)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--red)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--charcoal)'; }}
                data-cursor="DETAILS"
              >
                CASE STUDY
                <span className="inline-flex items-center justify-center w-6 h-6 border transition-all duration-200 group-hover/btn:bg-(--red) group-hover/btn:border-(--red)" style={{ borderColor: 'var(--charcoal)' }}>
                  <ArrowUpRight size={10} />
                </span>
              </button>

              {/* Accent line */}
              <div
                className="h-px w-0 group-hover:w-16 transition-all duration-500"
                style={{ background: project.color }}
              />
            </div>
          </div>
        </div>
      </article>

      {/* ── MODAL ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-300 flex items-end md:items-center justify-center p-0 md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0"
              style={{ background: 'rgba(28,24,20,0.88)', backdropFilter: 'blur(10px)' }}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Panel */}
            <motion.div
              ref={modalRef}
              className="relative w-full md:max-w-2xl lg:max-w-3xl max-h-[92vh] overflow-y-auto"
              style={{ background: 'var(--white)' }}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`project-dialog-title-${project.id}`}
              tabIndex={-1}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            >
              {/* Modal header image / visual */}
              <div className="relative h-52 md:h-64 overflow-hidden" style={{ background: project.color + '14' }}>
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <ProjectVisual project={project} />
                )}
                {/* Gradient fade */}
                <div className="absolute inset-x-0 bottom-0 h-20" style={{ background: 'linear-gradient(to top, var(--white), transparent)' }} />
                {/* Close */}
                <button
                  onClick={() => setOpen(false)}
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center transition-all duration-200"
                  style={{ background: 'var(--white)', color: 'var(--charcoal)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--red)'; e.currentTarget.style.color = 'var(--white)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--white)'; e.currentTarget.style.color = 'var(--charcoal)'; }}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal body */}
              <div className="px-8 md:px-10 pb-10 pt-2">
                {/* Meta row */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display font-bold text-xs tracking-widest" style={{ color: project.color }}>{project.id}</span>
                  <span className="w-px h-3" style={{ background: 'var(--border)' }} />
                  <span className="font-body text-xs tracking-widest uppercase" style={{ color: 'var(--taupe)' }}>{project.category}</span>
                </div>

                <h2
                  id={`project-dialog-title-${project.id}`}
                  className="font-display font-bold mb-2"
                  style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--charcoal)', letterSpacing: '-0.025em', lineHeight: 1.1 }}
                >
                  {project.title}
                </h2>
                <p className="font-body text-sm font-semibold mb-5" style={{ color: project.color }}>{project.tagline}</p>
                <p className="font-body text-sm leading-relaxed mb-8" style={{ color: 'var(--taupe)' }}>{project.description}</p>

                {/* Features */}
                <div className="mb-8">
                  <p className="font-body text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--charcoal)' }}>Key Features</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 font-body text-sm" style={{ color: 'var(--taupe)' }}>
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: project.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech */}
                <div className="mb-8">
                  <p className="font-body text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--charcoal)' }}>Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-body text-xs px-3 py-1.5 border"
                        style={{ borderColor: 'var(--border)', color: 'var(--taupe)', background: 'var(--beige)' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                  {hasLiveDemo && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-6 py-3 font-body text-xs font-bold tracking-[0.15em] uppercase transition-all duration-200"
                      style={{ background: 'var(--charcoal)', color: 'var(--white)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = project.color; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--charcoal)'; }}
                    >
                      <ExternalLink size={12} /> LIVE DEMO
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-6 py-3 font-body text-xs font-bold tracking-[0.15em] uppercase border transition-all duration-200"
                    style={{ borderColor: 'var(--charcoal)', color: 'var(--charcoal)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--charcoal)'; e.currentTarget.style.color = 'var(--white)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--charcoal)'; }}
                  >
                    <GithubIcon size={12} /> VIEW CODE
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
