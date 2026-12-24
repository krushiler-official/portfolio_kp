export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const getScrollBehavior = () =>
  (prefersReducedMotion() ? 'auto' : 'smooth');
