import {
  useEffect,
  useRef,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { mechanical } from '@/config/mechanical';
import { useCursorEffects } from '@/hooks/useCursorEffects';
import { claimZone, interaction, isCursorEvent, onFrame, releaseZone, trackPointer } from '@/lib/interaction';

/** The droplet steps aside over controls, opted-out regions and other territories. */
const BLOCKED =
  'a, button, input, select, textarea, [role="button"], [data-magnifier-ignore], [data-interaction-zone]';

/** The zone that holds, or last held, the pointer. Only its droplet is shown. */
let owner: Element | null = null;

export interface LiquidMagnifierZoneProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div';
}

/**
 * Scopes the magnifier to one region of the page. While the mouse is inside, a clear glass droplet
 * follows the cursor and the page grid turns the dots under it into rings (zone 'magnifier').
 * Children marked `data-magnifier-ignore` and any control keep the plain cursor. Touch devices and
 * reduced motion render the children only.
 */
export function LiquidMagnifierZone({
  as: Tag = 'div',
  children,
  onPointerOver,
  onPointerLeave,
  ...rest
}: LiquidMagnifierZoneProps) {
  const dropletRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<Element | null>(null);
  const enabled = useCursorEffects();

  useEffect(() => {
    const droplet = dropletRef.current;
    if (!enabled || !droplet) return;

    const { radius } = mechanical;
    let shown = 0;
    const stop = onFrame(() => {
      const weight = owner !== null && owner === zoneRef.current ? interaction.magnifier : 0;
      if (weight === 0 && shown === 0) return;
      shown = weight;
      droplet.style.opacity = weight.toFixed(3);
      droplet.style.transform = `translate3d(${(interaction.smoothX - radius).toFixed(2)}px, ${(
        interaction.smoothY - radius
      ).toFixed(2)}px, 0) scale(${(0.72 + 0.28 * weight).toFixed(3)})`;
    });

    return () => {
      stop();
      if (zoneRef.current) releaseZone(zoneRef.current);
    };
  }, [enabled]);

  const handleOver = (event: ReactPointerEvent<HTMLElement>) => {
    const zone = event.currentTarget;
    if (dropletRef.current && isCursorEvent(event)) {
      const blocker = (event.target as Element).closest(BLOCKED);
      if (blocker && blocker !== zone && zone.contains(blocker)) {
        releaseZone(zone);
      } else {
        trackPointer(event);
        zoneRef.current = zone;
        owner = zone;
        claimZone(zone, 'magnifier');
      }
    }
    onPointerOver?.(event);
  };

  const handleLeave = (event: ReactPointerEvent<HTMLElement>) => {
    releaseZone(event.currentTarget);
    onPointerLeave?.(event);
  };

  return (
    <Tag {...rest} onPointerOver={handleOver} onPointerLeave={handleLeave}>
      {children}
      {enabled ? (
        <div
          ref={dropletRef}
          aria-hidden
          className="liquid-droplet"
          style={{ width: mechanical.radius * 2, height: mechanical.radius * 2 }}
        />
      ) : null}
    </Tag>
  );
}
