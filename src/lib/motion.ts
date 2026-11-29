import type { Transition } from 'framer-motion';

/** Signature QWERYO spring — tactile, quick, no overshoot wobble. */
export const spring: Transition = { type: 'spring', stiffness: 320, damping: 30 };

/** Softer spring for large surfaces and reveals. */
export const softSpring: Transition = { type: 'spring', stiffness: 140, damping: 22, mass: 0.9 };

export const easeLiquid = [0.22, 1, 0.36, 1] as const;
