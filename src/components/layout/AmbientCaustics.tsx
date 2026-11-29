/**
 * Soft drifting brand caustics behind the whole page (12–16% opacity).
 * Pure radial gradients animated on transform only — no filters, GPU-cheap.
 */
export function AmbientCaustics() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="caustic caustic-blue" />
      <div className="caustic caustic-gold" />
      <div className="caustic caustic-green" />
      <div className="absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(ellipse_at_top,rgb(255_255_255/0.85),rgb(255_255_255/0)_70%)]" />
    </div>
  );
}
