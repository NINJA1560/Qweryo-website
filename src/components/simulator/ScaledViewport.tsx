import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ScaledViewportProps {
  /** Design width of the rendered page in px. */
  width: number;
  /** Design height in px. */
  height: number;
  /** Optional cap on the rendered height. */
  maxHeight?: number;
  children: ReactNode;
  className?: string;
}

/**
 * Renders children at a fixed design size and scales them to fit the available
 * width — a pixel-perfect miniature of a real desktop / phone page at any viewport.
 */
export function ScaledViewport({ width, height, maxHeight, children, className }: ScaledViewportProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      let next = Math.min(1, element.clientWidth / width);
      if (maxHeight) next = Math.min(next, maxHeight / height);
      setScale(next);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [width, height, maxHeight]);

  return (
    <div ref={ref} className={cn('relative w-full', className)} style={{ height: height * scale }}>
      <div
        className="absolute top-0 left-1/2"
        style={{
          width,
          height,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: 'top center',
          visibility: scale === 0 ? 'hidden' : 'visible',
        }}
      >
        {children}
      </div>
    </div>
  );
}
