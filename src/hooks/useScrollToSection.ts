import { useLenis } from 'lenis/react';
import { useCallback } from 'react';

/**
 * Smoothly scrolls to a section id (or element) through Lenis, with a native fallback.
 * Header clearance comes from the target's CSS `scroll-margin-top` (sections: 6rem).
 * The destination is computed from the real scroll position, so it stays exact even
 * when triggered mid-inertia.
 */
export function useScrollToSection() {
  const lenis = useLenis();

  return useCallback(
    (target: string | HTMLElement) => {
      const element = typeof target === 'string' ? document.getElementById(target) : target;
      if (!element) return;
      if (lenis) {
        const margin = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
        const destination = element.getBoundingClientRect().top + window.scrollY - margin;
        lenis.scrollTo(destination, { duration: 1.4 });
      } else {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [lenis],
  );
}
