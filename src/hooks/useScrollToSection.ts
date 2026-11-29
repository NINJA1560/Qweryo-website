import { useLenis } from 'lenis/react';
import { useCallback } from 'react';

const HEADER_OFFSET = -96;

/** Smoothly scrolls to a section id through Lenis, with a native fallback. */
export function useScrollToSection() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [lenis],
  );
}
