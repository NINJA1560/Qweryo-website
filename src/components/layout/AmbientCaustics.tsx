/**
 * Soft drifting brand caustics on the OLED canvas (10–16% opacity) plus a fine
 * film grain that prevents gradient banding. Transform-only animation, no filters.
 */
export function AmbientCaustics() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian">
      <div className="caustic caustic-blue" />
      <div className="caustic caustic-gold" />
      <div className="caustic caustic-green" />
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
