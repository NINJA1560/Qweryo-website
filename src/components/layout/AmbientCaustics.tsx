/**
 * Page canvas — clean OLED obsidian. Ambient brand light is intentionally limited
 * to the hero stage (see Hero.tsx); every other section relies on crisp glass edges,
 * spacing and typography.
 */
export function AmbientCaustics() {
  return <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-obsidian" />;
}
