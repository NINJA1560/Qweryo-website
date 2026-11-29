---
name: qweryo-design-arsenal
description: QWERYO's registered React/TypeScript frontend arsenal — framer-motion, lenis, three / @react-three/fiber / @react-three/drei, @paper-design/shaders-react, Phosphor / Lucide / Tabler icons, @number-flow/react, sonner, react-wrap-balancer — plus RTL Hebrew standards and 60fps mobile GPU blur guardrails. Use whenever building or upgrading a website, web app or software UI for QWERYO or for a QWERYO client.
---

# QWERYO Design Arsenal

**QWERYO (קווריו)** — בניית אתרים ופתרונות תוכנה · *"תחשוב קדימה, תחשוב קווריו."* · Founder: Avraham Rokni (אברהם רוקני).

## 0. The client's taste comes first

The arsenal serves **any** aesthetic a client asks for — transparent glass, opaque / solid modern UI,
minimalist, or complex and highly animated. Never push a house style onto a client and never describe
QWERYO's offer as "Liquid Glass" in marketing copy. Liquid Glass is only the visual identity of QWERYO's
own website (see `qweryo-liquid-cinema`).

## 1. Registered libraries (pick per project — install only what is used)

| Package | Role | Notes |
| --- | --- | --- |
| `framer-motion` | Primary motion engine | Springs `stiffness: 320, damping: 30`; shared `layoutId` pills; `useScroll` + `useTransform` depth; wrap the app in `<MotionConfig reducedMotion="user">`. |
| `lenis` (`lenis/react`) | Inertia scrolling | `<ReactLenis root />`; disable `smoothWheel` for reduced motion; keep native touch scrolling. |
| `three` + `@react-three/fiber` + `@react-three/drei` | 3D / optical glass | **React 18 projects:** `three@0.173`, `@react-three/fiber@8.18`, `@react-three/drei@9.122` (fiber 9 / drei 10 need React 19). Lazy-load the canvas, wrap in `<Suspense>` + an error boundary, `dpr={[1, 2]}`, `frameloop="never"` off-screen, build environments from `<Lightformer>` (presets fetch remote HDRs). |
| `@paper-design/shaders-react` | GPU mesh gradients, caustic waves | React 18/19. One shader surface per viewport; pause off-screen; provide a static CSS gradient fallback. |
| `@phosphor-icons/react` | Feature / badge icons | `weight="duotone"` or `"fill"`; import the `*Icon` names (`DropIcon`) — the unsuffixed names are deprecated. |
| `lucide-react` | Buttons, navigation, arrows | In RTL the "forward" arrow is `ArrowLeft`; external links use `ArrowUpLeft`. |
| `@tabler/icons-react` | Dashboards, admin UIs, QWER Control | `stroke={1.5}` precision line icons. |
| `@number-flow/react` | Rolling prices and live metrics | Always inside a `dir="ltr"` span with `tabular-nums`. |
| `sonner` | Toast notifications | `<Toaster dir="rtl" />`; fully styled toasts via `toast.custom()`. |
| `react-wrap-balancer` | Balanced headlines | Prevents orphaned Hebrew / English words. |
| `clsx` + `tailwind-merge` | Class composition | One `cn()` helper. |

Every dependency set must install with plain `npm ci` — no `--legacy-peer-deps`. Pin majors that are
tied to the React version.

## 2. RTL Hebrew standards

- `<html lang="he" dir="rtl">`; Hebrew-first fonts (Heebo, Rubik) with a Latin display face for brand names.
- Logical utilities only for direction-dependent spacing and position: `ms-* me-* ps-* pe-* start-* end-*`,
  `text-start`, `inset-inline-*`.
- Wrap Latin brand names, URLs, prices, ranges and numbers in `dir="ltr"` spans (isolates) so punctuation
  never jumps; keep product names together with `whitespace-nowrap` or a no-break space.
- `tabular-nums` on every price, metric and counter. Format shekels consistently (e.g. `10,000 ₪`).
- Switches, sliders and carousels must mirror correctly (flex `justify-start/end`, not physical offsets).

## 3. 60fps mobile GPU guardrails

- **Never nest `backdrop-filter` blurs.** Only top-level surfaces blur; anything inside a blurred surface uses
  a non-blurred translucent fill. Budget roughly three or four blurred surfaces per viewport.
- Animate only `transform` and `opacity`; never animate `filter: blur()` on large elements.
- Large ambient glows are radial gradients (never `filter: blur` on big layers); fade decorative glow boxes
  at their edges with a radial mask so no rectangle shows.
- Pause loops, canvases and autoplay off-screen (`useInView` / IntersectionObserver) and when
  `prefers-reduced-motion` is set.
- Lazy-load heavy chunks (3D, shaders) and keep the initial bundle lean.

## 4. Quality gates

- Strict TypeScript, zero unused variables: `npx tsc --noEmit` and `npm run build` must pass before finishing.
- No stock or AI-generated images; logos are inline SVG with safe fallbacks for optional `/public` overrides.
- Accessible by default: semantic landmarks, focus-visible rings, `aria-pressed` / `role="switch"`, alt text.
