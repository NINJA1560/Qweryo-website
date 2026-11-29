import { useLenis } from 'lenis/react';
import { useCallback } from 'react';

/**
 * Smoothly scrolls to a section id through Lenis, with a native fallback.
 * The header clearance comes from each target's CSS `scroll-margin-top`
 * (sections: 6rem), which both Lenis and scrollIntoView respect — so no extra offset.
 */
export function useScrollToSection() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [lenis],
  );
}
