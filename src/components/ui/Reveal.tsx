import { motion, type HTMLMotionProps } from 'framer-motion';

export type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number;
};

/** Quiet scroll entrance — a short opacity fade, no sliding. Honours reduced motion via MotionConfig. */
export function Reveal({ delay = 0, transition, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay, ...transition }}
      {...rest}
    />
  );
}
