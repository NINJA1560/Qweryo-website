/**
 * "Mechanical Precision under Liquid Glass": the numbers shared by the page grid canvas and the
 * magnifier droplet. The matching CSS tokens (--color-focal, --lg-*) live in src/index.css.
 */
export const mechanical = {
  /** Lattice pitch of the page grid, CSS px. */
  pitch: 26,
  /** Resting micro-dot radius, CSS px. */
  dotRadius: 1.1,
  /** Resting dot opacity. */
  restAlpha: 0.09,
  /** Reach of the cursor proximity effect and radius of the magnifier droplet, CSS px. */
  radius: 100,
  /** Cool-white specular light, RGB. */
  specular: [255, 255, 255],
  /** Electric lime, RGB. Active focal energy only; mirrors --color-focal. */
  focal: [184, 255, 59],
} as const;
