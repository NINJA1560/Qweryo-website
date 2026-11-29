import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Loose marker underline — drawn once when it scrolls into view. */
export function HandUnderline({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 18"
      preserveAspectRatio="none"
      className={cn('pointer-events-none absolute inset-x-0 -bottom-2 h-3.5 w-full overflow-visible', className)}
    >
      <motion.path
        d="M4 11 C 52 5, 98 4, 150 7 S 236 13, 296 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeInOut', delay: 0.6 }}
      />
    </svg>
  );
}

/** Small hand-drawn curved arrow. `flip` mirrors it horizontally. */
export function HandArrow({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 80 60"
      className={cn('pointer-events-none overflow-visible', flip && '-scale-x-100', className)}
    >
      <motion.path
        d="M6 8 C 30 6, 58 18, 64 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
      />
      <motion.path
        d="M54 40 L 64 50 L 71 37"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, delay: 1.45 }}
      />
    </svg>
  );
}

/** A short handwritten note (Amatic SC), slightly tilted like a margin scribble. */
export function HandNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('font-hand text-[1.75rem] font-bold leading-none text-brand-gold -rotate-3', className)}>
      {children}
    </p>
  );
}
