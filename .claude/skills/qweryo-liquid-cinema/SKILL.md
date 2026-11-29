---
name: qweryo-liquid-cinema
description: Flagship Apple Liquid Glass, 3D WebGL refraction, GPU shaders, spring physics, and precision icon library arsenal for QWERYO ("תחשוב קדימה, תחשוב קווריו."). Use whenever creating, designing, or upgrading any frontend website, interactive showcase, or web app in React/TypeScript.
---

# QWERYO Liquid Cinema & Frontend Arsenal
- **Brand:** QWERYO (קווריו)
- **Slogan:** "תחשוב קדימה, תחשוב קווריו."
- **Brand Colors (Refractive Caustics):** Cerulean Blue `#2B88D8`, Solar Gold `#F2CA38`, Emerald Green `#5AC15A` on bright optical white/pearl `#F8FAFC` and `#FFFFFF`.
- **Core Philosophy:** Apple-caliber restraint. Generous negative space (`py-28` to `py-36`), zero visual clutter, tactile glass depth, RTL-first Hebrew typography, and locked 60fps performance across desktop, tablet, and mobile.

---

## 1. Curated React Library Stack (Pre-Verified for Clean CI Builds)

### 3D WebGL, Optical Glass & GPU Shaders
- **`three` + `@types/three` + `@react-three/fiber` + `@react-three/drei`**:
  - Use `<MeshTransmissionMaterial>` with `thickness`, `ior={1.45}`, `chromaticAberration={0.04}`, and `roughness={0.08}` inside `<Environment>` + `<Lightformer>` for true physical glass refraction in hero centerpieces.
  - Always wrap 3D canvases in `<Suspense fallback={null}>` and limit `dpr={[1, 2]}` for smooth tablet/mobile GPU performance.
- **`@paper-design/shaders-react`**: Lightweight GPU mesh gradients and liquid caustic waves without heavy 3D scene cost.
- **`ogl`**: Ultra-lightweight WebGL fluid distortion ripples.

### Motion, Inertia & Scroll Choreography
- **`framer-motion`**: Primary animation engine — spring physics (`stiffness: 320, damping: 30`), shared `layoutId` pill indicators, `useScroll` + `useTransform` optical depth tilt, and pointer-tracked light reflections.
- **`lenis` (`lenis/react`)**: Silky-smooth inertia scrolling matching Apple product launches.
- **`gsap` + `@gsap/react`**: Multi-step `ScrollTrigger` choreography when needed.
- **`@formkit/auto-animate`**: Zero-config smooth layout transitions for portfolio filtering.

### Curated React Icon Libraries (Use by Role)
- **`@phosphor-icons/react`**: Use `weight="duotone"` and `weight="fill"` inside translucent Liquid Glass badges and feature headers.
- **`lucide-react`**: Crisp geometric UI icons for buttons, navigation, and directional arrows.
- **`@tabler/icons-react`**: Precision `1.5px` stroke icons for dashboards, analytics, and the **QWER Control** management app simulator.
- **`react-icons`**: Simple Icons (`react-icons/si`) for tech stack and platform badges.

### Tactile Micro-Interactions, Numbers & Headless UI
- **`@number-flow/react`**: Digit-by-digit rolling number animations for live pricing and metrics in **QWER Control**.
- **`sonner`**: Translucent glass toast notifications for simulated live customer orders and updates.
- **`vaul`**: Tactile iOS-style gesture drawers for mobile navigation and quick previews.
- **`cmdk`**: Instant `⌘K` / `Ctrl+K` command palette for power navigation.
- **`react-wrap-balancer`**: Prevents orphan single words on Hebrew and English headlines.
- **`@radix-ui/react-dialog`, `@radix-ui/react-tabs`, `@radix-ui/react-switch`, `@radix-ui/react-tooltip`**: Accessible unstyled primitives styled with Liquid Glass surfaces.
- **`clsx` + `tailwind-merge`**: Clean class composition (`cn()`).

---

## 2. Apple Liquid Glass Material Rules
- **Multi-Layered Glass Surface:**
  - Background: `bg-white/65 backdrop-blur-2xl backdrop-saturate-[180%]`
  - Specular Rim Border: `1px` gradient or luminous edge (`border-white/80`)
  - Optical Shadow & Inner Glow: `shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_24px_48px_-16px_rgba(11,13,18,0.08)]`
  - Interactive Light Sheen: Track pointer/touch coordinates (`--mx`, `--my`) to project a subtle radial highlight across glass cards.
- **Mobile & Tablet GPU Budget:** Never nest multiple heavy `backdrop-blur` layers inside each other; cap active blurred surfaces per viewport to maintain locked 60fps.

---

## 3. GitHub & Tablet-First Engineering Guardrails
- **Zero External Asset Dependency:** Always provide crisp inline vector SVG components for brand logos (`QweryoLogo.tsx`) alongside optional `/public/brand/` overrides so Vercel preview builds never show broken images.
- **Strict TypeScript:** Ensure `npm run build` (`tsc && vite build`) passes with zero errors or unused variables on every commit.
- **RTL Standards:** Set `dir="rtl"` and `lang="he"` on `<html>`. Use logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) and `tabular-nums` on all prices and numbers.
