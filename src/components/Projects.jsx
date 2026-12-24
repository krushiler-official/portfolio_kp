import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from(headingRef.current.querySelectorAll('.reveal-line span'), {
        yPercent: 115,
        stagger: 0.07,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 82%' },
      });

      // Each row slides up + fades in with stagger
      gsap.utils.toArray('.proj-row').forEach((row, i) => {
        gsap.from(row, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 88%' },
          delay: i * 0.04,
        });

        // Clip-path reveal on the image panel
        const img = row.querySelector('.proj-img-wrap');
        if (img) {
          gsap.from(img, {
            clipPath: 'inset(0 100% 0 0)',
            duration: 1,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: row, start: 'top 85%' },
          });
        }

        // Number counter animation
        const num = row.querySelector('.proj-num');
        if (num) {
          gsap.from(num, {
            opacity: 0,
            x: -20,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: row, start: 'top 88%' },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-16 sm:py-20 lg:py-24" style={{ background: 'var(--beige)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="w-6 h-px" style={{ background: 'var(--red)' }} />
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--red)' }}>
            02 — Work
          </span>
        </div>

        {/* Heading */}
        <div ref={headingRef} className="mb-10 md:mb-12">
          {["THINGS I'VE", 'BUILT.'].map((line) => (
            <div key={line} className="reveal-line overflow-hidden leading-none">
              <span
                className="block font-display font-bold"
                style={{
                  fontSize: 'clamp(3rem, 8vw, 7rem)',
                  color: 'var(--charcoal)',
                  letterSpacing: '-0.03em',
                  lineHeight: 0.95,
                }}
              >
                {line}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Project rows */}
      <div className="max-w-7xl mx-auto px-6 space-y-0">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
