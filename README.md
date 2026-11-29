# QWERYO · קווריו

**תחשוב קדימה, תחשוב קווריו.**

The flagship website of QWERYO — an Israeli studio for web engineering and advanced UI/UX design.
Apple-grade Liquid Glass surfaces, a real-time 3D optical glass hero, and a live simulator of the
**QWER Control** management app (included with every website from 10,000 ₪).

## Quick start

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build    # strict typecheck + production bundle in dist/
```

## Highlights

- **3D refractive hero** — React Three Fiber + drei `MeshTransmissionMaterial`, lazy-loaded, paused off-screen.
- **Liquid Glass primitives** — `LiquidSurface`, `LiquidCard`, `LiquidButton` with pointer-tracked light sheen.
- **QWER Control simulator** — every control updates a live desktop / phone preview instantly.
- **Plug & play portfolio** — add a site by editing one typed array in `src/data/projects.ts`.
- **RTL-first Hebrew typography** — Heebo, Rubik and Plus Jakarta Sans.

See [`CLAUDE.md`](./CLAUDE.md) for brand rules, architecture and contribution guidelines.
