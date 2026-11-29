import { motion, type HTMLMotionProps } from 'framer-motion';
import { softSpring } from '@/lib/motion';

export type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number;
  /** Vertical travel in px. */
  distance?: number;
};

/** Scroll-triggered entrance (opacity + rise). Honours reduced motion via MotionConfig. */
export function Reveal({ delay = 0, distance = 28, transition, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ ...softSpring, delay, ...transition }}
      {...rest}
    />
  );
}
