import { motion, useAnimationControls } from 'framer-motion';
import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

const IDLE = '0 0 0 0px rgba(43, 136, 216, 0)';
const LIT = '0 0 0 6px rgba(43, 136, 216, 0.28)';

/** Briefly rings an element with brand light whenever `trigger` changes. */
export function Flash({ trigger, children, className }: { trigger: unknown; children: ReactNode; className?: string }) {
  const controls = useAnimationControls();
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    void controls.start({ boxShadow: [IDLE, LIT, IDLE], transition: { duration: 0.9, ease: 'easeOut' } });
  }, [trigger, controls]);

  return (
    <motion.div animate={controls} className={cn('rounded-xl', className)} style={{ boxShadow: IDLE }}>
      {children}
    </motion.div>
  );
}
