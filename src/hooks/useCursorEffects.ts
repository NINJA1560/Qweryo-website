import { useMediaQuery } from './useMediaQuery';

/** True when cursor-driven effects may run: a fine pointer and motion that isn't reduced. */
export function useCursorEffects(): boolean {
  const coarse = useMediaQuery('(pointer: coarse)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return !coarse && !reduced;
}
