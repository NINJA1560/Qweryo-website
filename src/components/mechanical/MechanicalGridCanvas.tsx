import { useEffect, useRef } from 'react';
import { mountMechanicalGrid } from './gridEngine';

/**
 * The page's only <canvas>: a fixed lattice of micro-dots behind all content. It reacts to the
 * cursor within the 'global' territory, opens into rings inside the magnifier droplet and rests
 * under the dock and cards (see src/lib/interaction.ts). Sized to the large viewport so mobile
 * browser bars sliding in and out never resize it.
 */
export function MechanicalGridCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    return mountMechanicalGrid(canvas);
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh w-full bg-obsidian"
    />
  );
}
