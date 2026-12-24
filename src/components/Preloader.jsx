import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const barRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(curtainRef.current, {
            yPercent: -100,
            duration: 0.9,
            ease: 'power3.inOut',
            onComplete,
          });
        },
      });

      tl.set(rootRef.current, { autoAlpha: 1 })
        .from(logoRef.current, { yPercent: 120, duration: 0.6, ease: 'power3.out' }, 0.1)
        .from(textRef.current, { clipPath: 'inset(0 100% 0 0)', duration: 0.8, ease: 'power3.inOut' }, 0.4)
        .to(barRef.current, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, 0.5)
        .to({}, { duration: 0.3 });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
      style={{ background: 'var(--beige)', visibility: 'hidden' }}
    >
      <div ref={curtainRef} className="absolute inset-0" style={{ background: 'var(--beige)', transformOrigin: 'top' }} />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="overflow-hidden">
          <div ref={logoRef} className="font-display font-bold tracking-widest text-2xl" style={{ color: 'var(--charcoal)' }}>
            KRUSHIL<span style={{ color: 'var(--red)' }}>®</span>
          </div>
        </div>

        <div
          ref={textRef}
          className="font-display font-bold text-6xl md:text-8xl tracking-tight leading-none"
          style={{ color: 'var(--charcoal)', clipPath: 'inset(0 100% 0 0)' }}
        >
          LOADING
        </div>

        <div className="w-48 h-px overflow-hidden" style={{ background: 'var(--border)' }}>
          <div
            ref={barRef}
            className="h-full origin-left"
            style={{ background: 'var(--red)', transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
