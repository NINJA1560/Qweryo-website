import { useEffect, useRef } from 'react';

export interface Tilt {
  x: number;
  y: number;
}

const clamp = (value: number) => Math.min(1, Math.max(-1, value));

/**
 * Normalised (-1…1) pointer / touch position across the window, plus device
 * tilt where the browser exposes it without a permission prompt. Stored in a ref
 * so the render loop reads it without React re-renders.
 */
export function usePointerTilt() {
  const tilt = useRef<Tilt>({ x: 0, y: 0 });

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      tilt.current.x = clamp((event.clientX / window.innerWidth) * 2 - 1);
      tilt.current.y = clamp((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      tilt.current.x = clamp(event.gamma / 35);
      tilt.current.y = clamp((event.beta - 45) / 35);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, []);

  return tilt;
}
