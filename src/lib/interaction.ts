/**
 * Shared pointer state for the "Mechanical Precision under Liquid Glass" layers.
 *
 * A plain mutable object and a single requestAnimationFrame ticker, never React state: it changes
 * on every mouse move. Every layer reads the same lerped cursor, so the page grid, the glass
 * highlights and the magnifier droplet move as one light.
 *
 * Territories are mutually exclusive. Exactly one zone owns the pointer at a time:
 * 'global' wakes the page grid, 'magnifier' turns its lit dots into rings inside the droplet,
 * 'dock' and 'card' rest the grid so their own layer has the focus.
 *
 * Elements claim a zone while hovered, but the active zone is always resolved against the element
 * the pointer is really over: a claim only counts while its element contains it, and the innermost
 * one wins. A missed pointerleave therefore can never leave the page stuck in the wrong zone.
 */
export type ActiveZone = 'global' | 'dock' | 'card' | 'magnifier';
export type ClaimableZone = Exclude<ActiveZone, 'global'>;

/** Runs once per animation frame with the elapsed milliseconds. Return true while still animating. */
export type FrameListener = (dt: number) => boolean | void;

/** Time constants in ms. Every lerp is frame-rate independent: alpha = 1 - exp(-dt / tau). */
const POINTER_TAU = 80;
const ZONE_TAU = 160;

export const interaction = {
  /** The territory that owns the pointer right now. */
  activeZone: 'global' as ActiveZone,
  /** Raw mouse position, viewport px. */
  pointerX: 0,
  pointerY: 0,
  /** True while a mouse is inside the window and cursor effects are allowed. */
  pointerInside: false,
  /** Viscous (lerped) mouse position that every layer follows. */
  smoothX: 0,
  smoothY: 0,
  /** 0–1 weight of the page grid's reaction. Eases to 0 inside the dock and cards. */
  proximity: 0,
  /** 0–1 weight of the magnifier droplet. */
  magnifier: 0,
};

const mediaQuery = (query: string) => (typeof window === 'undefined' ? null : window.matchMedia(query));

export const coarsePointer = mediaQuery('(pointer: coarse)');
export const reducedMotion = mediaQuery('(prefers-reduced-motion: reduce)');

/** Cursor-driven effects need a fine pointer and motion that isn't reduced. */
export function cursorEffectsAllowed(): boolean {
  return !coarsePointer?.matches && !reducedMotion?.matches;
}

/** True for a real mouse on a device where cursor effects are allowed (never touch or pen). */
export function isCursorEvent(event: { pointerType: string }): boolean {
  return event.pointerType === 'mouse' && cursorEffectsAllowed();
}

const listeners = new Set<FrameListener>();
const claims = new Map<Element, ClaimableZone>();
/** The element the pointer was last seen over. */
let hovered: Node | null = null;
let frame = 0;
let last = 0;

function approach(value: number, target: number, alpha: number, epsilon: number): number {
  const next = value + (target - value) * alpha;
  return Math.abs(target - next) < epsilon ? target : next;
}

function tick(now: number) {
  const dt = last ? Math.min(now - last, 48) : 1000 / 60;
  last = now;
  frame = 0;

  const { activeZone, pointerInside } = interaction;
  const proximityTarget = pointerInside && (activeZone === 'global' || activeZone === 'magnifier') ? 1 : 0;
  const magnifierTarget = pointerInside && activeZone === 'magnifier' ? 1 : 0;
  const follow = 1 - Math.exp(-dt / POINTER_TAU);
  const blend = 1 - Math.exp(-dt / ZONE_TAU);

  interaction.smoothX = approach(interaction.smoothX, interaction.pointerX, follow, 0.05);
  interaction.smoothY = approach(interaction.smoothY, interaction.pointerY, follow, 0.05);
  interaction.proximity = approach(interaction.proximity, proximityTarget, blend, 0.002);
  interaction.magnifier = approach(interaction.magnifier, magnifierTarget, blend, 0.002);

  let busy =
    interaction.smoothX !== interaction.pointerX ||
    interaction.smoothY !== interaction.pointerY ||
    interaction.proximity !== proximityTarget ||
    interaction.magnifier !== magnifierTarget;

  for (const listener of listeners) {
    if (listener(dt) === true) busy = true;
  }

  if (busy) wake();
  if (!frame) last = 0;
}

/** Asks for a frame. The ticker sleeps again as soon as every layer has settled. */
export function wake() {
  if (frame || listeners.size === 0 || document.hidden) return;
  frame = requestAnimationFrame(tick);
}

function resolveZone() {
  let owner: Element | null = null;
  if (hovered) {
    for (const element of claims.keys()) {
      if (element.contains(hovered) && (!owner || owner.contains(element))) owner = element;
    }
  }
  const zone = (owner && claims.get(owner)) || 'global';
  if (zone === interaction.activeZone) return;
  interaction.activeZone = zone;
  wake();
}

/**
 * Records the mouse position and the element under it. The first move after entering the window
 * snaps the lerped cursor to the pointer.
 */
export function trackPointer(event: {
  pointerType: string;
  clientX: number;
  clientY: number;
  target: EventTarget | null;
}) {
  if (!isCursorEvent(event)) return;
  interaction.pointerX = event.clientX;
  interaction.pointerY = event.clientY;
  if (!interaction.pointerInside) {
    interaction.pointerInside = true;
    interaction.smoothX = event.clientX;
    interaction.smoothY = event.clientY;
  }
  hovered = event.target instanceof Node ? event.target : null;
  resolveZone();
  wake();
}

function releasePointer() {
  hovered = null;
  resolveZone();
  if (!interaction.pointerInside) return;
  interaction.pointerInside = false;
  wake();
}

function handleVisibility() {
  if (document.hidden) {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  } else {
    wake();
  }
}

function handleCapability() {
  if (cursorEffectsAllowed()) return;
  claims.clear();
  releasePointer();
}

function attach() {
  window.addEventListener('pointermove', trackPointer, { passive: true });
  window.addEventListener('pointerdown', trackPointer, { passive: true });
  window.addEventListener('blur', releasePointer);
  document.documentElement.addEventListener('mouseleave', releasePointer);
  document.addEventListener('visibilitychange', handleVisibility);
  coarsePointer?.addEventListener('change', handleCapability);
  reducedMotion?.addEventListener('change', handleCapability);
}

function detach() {
  window.removeEventListener('pointermove', trackPointer);
  window.removeEventListener('pointerdown', trackPointer);
  window.removeEventListener('blur', releasePointer);
  document.documentElement.removeEventListener('mouseleave', releasePointer);
  document.removeEventListener('visibilitychange', handleVisibility);
  coarsePointer?.removeEventListener('change', handleCapability);
  reducedMotion?.removeEventListener('change', handleCapability);
  cancelAnimationFrame(frame);
  frame = 0;
  last = 0;
}

/** Subscribes a layer to the shared ticker. Returns the unsubscribe function. */
export function onFrame(listener: FrameListener): () => void {
  if (listeners.size === 0) attach();
  listeners.add(listener);
  wake();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) detach();
  };
}

/**
 * Claims the pointer for a territory while it is over `element`. Call trackPointer with the event
 * first, so the claim is resolved against the element the pointer is over now.
 */
export function claimZone(element: Element, zone: ClaimableZone) {
  if (claims.get(element) === zone) return;
  claims.set(element, zone);
  resolveZone();
}

/** Drops the element's claim. With no claim under the pointer it belongs to the page ('global'). */
export function releaseZone(element: Element) {
  if (claims.delete(element)) resolveZone();
}
