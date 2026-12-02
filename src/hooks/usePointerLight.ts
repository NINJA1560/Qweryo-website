import {
  useCallback,
  useEffect,
  useRef,
  type ForwardedRef,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  claimZone,
  interaction,
  isCursorEvent,
  onFrame,
  releaseZone,
  trackPointer,
  type ClaimableZone,
} from '@/lib/interaction';

export type PointerLightHandlers<T extends HTMLElement> = {
  onPointerEnter?: (event: ReactPointerEvent<T>) => void;
  onPointerLeave?: (event: ReactPointerEvent<T>) => void;
};

export interface PointerLightOptions {
  /** Follow the cursor with --mouse-x / --mouse-y and switch --sheen on while it is inside. */
  light?: boolean;
  /** Territory to claim in the shared interaction state while the cursor is inside. */
  zone?: ClaimableZone;
}

/**
 * Lights a glass element from the cursor. While the mouse is inside, --mouse-x / --mouse-y follow the
 * shared lerped cursor (written straight to the element once per frame, no React re-render) and
 * --sheen is 1. Mouse only: touch devices and reduced motion keep the resting material.
 */
export function usePointerLight<T extends HTMLElement>(
  forwardedRef: ForwardedRef<T>,
  handlers: PointerLightHandlers<T> = {},
  { light = true, zone }: PointerLightOptions = {},
) {
  const nodeRef = useRef<T | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const claimedRef = useRef<T | null>(null);

  const setRef = useCallback(
    (node: T | null) => {
      nodeRef.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  const follow = useCallback(() => {
    const node = nodeRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mouse-x', `${(interaction.smoothX - rect.left).toFixed(1)}px`);
    node.style.setProperty('--mouse-y', `${(interaction.smoothY - rect.top).toFixed(1)}px`);
  }, []);

  const release = useCallback(() => {
    if (stopRef.current) {
      stopRef.current();
      stopRef.current = null;
      nodeRef.current?.style.setProperty('--sheen', '0');
    }
    if (claimedRef.current) {
      releaseZone(claimedRef.current);
      claimedRef.current = null;
    }
  }, []);

  useEffect(() => release, [release]);

  const { onPointerEnter, onPointerLeave } = handlers;

  return {
    ref: setRef,
    onPointerEnter: (event: ReactPointerEvent<T>) => {
      if (isCursorEvent(event)) {
        trackPointer(event);
        if (zone) {
          claimedRef.current = event.currentTarget;
          claimZone(event.currentTarget, zone);
        }
        if (light && !stopRef.current) {
          follow();
          nodeRef.current?.style.setProperty('--sheen', '1');
          stopRef.current = onFrame(follow);
        }
      }
      onPointerEnter?.(event);
    },
    onPointerLeave: (event: ReactPointerEvent<T>) => {
      release();
      onPointerLeave?.(event);
    },
  };
}
