import {
  forwardRef,
  useCallback,
  useRef,
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { LiquidGlassSurface, type LiquidGlassSurfaceProps } from '@/components/ui/LiquidGlass';
import { cn } from '@/lib/cn';

/**
 * Floating Liquid Glass pill. It claims the 'dock' territory, so the page grid rests while the
 * cursor is on it and the rail inside is the only thing that reacts.
 */
export const LiquidDock = forwardRef<HTMLDivElement, Omit<LiquidGlassSurfaceProps, 'zone'>>(function LiquidDock(
  props,
  ref,
) {
  return <LiquidGlassSurface ref={ref} zone="dock" {...props} />;
});

const RAIL_DOTS = 132;
const ITEM = '[data-dock-item]';

export interface LiquidDockRailProps {
  children: ReactNode;
  className?: string;
}

/**
 * The dock's back layer: a tight rail of micro-dots running under its items. Hovering (or keyboard
 * focusing) a child marked `data-dock-item` lights only the dots directly behind that item.
 * Works in physical pixels inside an LTR rail, so it behaves the same in RTL.
 */
export function LiquidDockRail({ children, className }: LiquidDockRailProps) {
  const railRef = useRef<HTMLSpanElement>(null);
  const hovered = useRef<Element | null>(null);
  const focused = useRef<Element | null>(null);

  const light = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const item = hovered.current ?? focused.current;
    const dots = Array.from(rail.children as HTMLCollectionOf<HTMLElement>);
    // Read every position first, then write, so the loop never forces a second layout.
    const railLeft = rail.getBoundingClientRect().left;
    const itemRect = item?.getBoundingClientRect();
    const reach = itemRect ? itemRect.width / 2 : 0;
    const center = itemRect ? itemRect.left + reach - railLeft : 0;
    const positions = dots.map((dot) => dot.offsetLeft + dot.offsetWidth / 2);

    dots.forEach((dot, index) => {
      const offset = reach > 0 ? Math.abs(positions[index] - center) / reach : 1;
      if (offset >= 1) {
        dot.style.removeProperty('--e');
        dot.style.removeProperty('--f');
        dot.style.removeProperty('--d');
        return;
      }
      const energy = (1 - offset * offset) ** 1.2;
      dot.style.setProperty('--e', energy.toFixed(3));
      dot.style.setProperty('--f', (Math.max(0, (energy - 0.6) / 0.4) ** 1.5 * 0.9).toFixed(3));
      dot.style.setProperty('--d', String(Math.round(offset * 70)));
    });
  }, []);

  const handleOver = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const item = (event.target as Element).closest(ITEM);
    if (item === hovered.current) return;
    hovered.current = item;
    light();
  };

  const handleLeave = () => {
    if (!hovered.current) return;
    hovered.current = null;
    light();
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const item = event.target.closest(ITEM);
    if (!item || !event.target.matches(':focus-visible')) return;
    focused.current = item;
    light();
  };

  const handleBlur = () => {
    if (!focused.current) return;
    focused.current = null;
    light();
  };

  return (
    <div
      className={cn('relative', className)}
      onPointerOver={handleOver}
      onPointerLeave={handleLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <span ref={railRef} aria-hidden dir="ltr" className="dock-rail">
        {Array.from({ length: RAIL_DOTS }, (_, index) => (
          <span key={index} />
        ))}
      </span>
      {children}
    </div>
  );
}
