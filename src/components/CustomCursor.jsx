import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

export default function CustomCursor() {
  const isDesktop = !useMediaQuery('(pointer: coarse)');
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const followerX = useMotionValue(-100);
  const followerY = useMotionValue(-100);
  const dotRef = useRef(null);
  const followerRef = useRef(null);

  const springX = useSpring(followerX, { stiffness: 120, damping: 20 });
  const springY = useSpring(followerY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (!isDesktop) return;

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      followerX.set(e.clientX);
      followerY.set(e.clientY);
    };

    const onEnter = (e) => {
      const el = e.target.closest('[data-cursor]');
      if (!el) return;
      const label = el.dataset.cursor;
      if (followerRef.current) {
        followerRef.current.setAttribute('data-label', label);
        followerRef.current.classList.add('expanded');
      }
    };

    const onLeave = () => {
      if (followerRef.current) {
        followerRef.current.removeAttribute('data-label');
        followerRef.current.classList.remove('expanded');
      }
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseenter', onEnter, true);
    document.addEventListener('mouseleave', onLeave, true);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseenter', onEnter, true);
      document.removeEventListener('mouseleave', onLeave, true);
    };
  }, [isDesktop, cursorX, cursorY, followerX, followerY]);

  if (!isDesktop) return null;

  return (
    <>
      <motion.div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[10000]"
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%', background: 'var(--red)' }}
      />
      <motion.div
        ref={followerRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border flex items-center justify-center transition-all duration-200"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          width: 36,
          height: 36,
          borderColor: 'var(--red)',
        }}
      />
      <style>{`
        [data-cursor] { cursor: none; }
        .expanded {
          width: 80px !important;
          height: 80px !important;
          background: var(--red) !important;
          border-color: var(--red) !important;
        }
        .expanded::after {
          content: attr(data-label);
          color: var(--white);
          font-family: 'Manrope', sans-serif;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-align: center;
          line-height: 1.2;
          white-space: pre-line;
        }
      `}</style>
    </>
  );
}
