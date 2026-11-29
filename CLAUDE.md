# QWERYO (קווריו) — Flagship Agency Website

> **"תחשוב קדימה, תחשוב קווריו."**

Elite Israeli web-engineering & advanced UI/UX studio. This repo is the flagship marketing site,
deployed to Vercel straight from GitHub (often edited from a tablet).

- **Production:** https://qweryo.vercel.app (Vercel project `qweryo`, auto-deploys on every push to the
  production branch; other branches get preview deployments).
- Absolute URLs in `index.html` (canonical, Open Graph, JSON-LD) point at the production domain — update
  them if a custom domain is added.

## Design system — always load the skill first

Every UI change must follow **`.claude/skills/qweryo-liquid-cinema/SKILL.md`**
(Apple Liquid Glass, R3F optical glass, Framer Motion springs, Lenis, icon roles, RTL rules,
60fps mobile GPU guardrails).

## Brand constants (source of truth: `src/config/brand.ts`)

| Token | Value |
| --- | --- |
| Hebrew name | קווריו |
| English name | QWERYO |
| Slogan | תחשוב קדימה, תחשוב קווריו. |
| Cerulean Blue | `#2B88D8` |
| Solar Gold | `#F2CA38` |
| Emerald Green | `#5AC15A` |
| Canvas | pearl `#F8FAFC` / white `#FFFFFF`, ink `#0B0D12` |

Never hard-code these strings or colors in components — import from `brand.ts` or use the Tailwind
tokens (`brand-blue`, `brand-gold`, `brand-green`, `pearl`, `ink`, plus `*-deep` variants for
accessible text). Gold and green are decorative; use `text-brand-gold-deep` / `text-brand-green-deep`
for text.

## Business rule — QWER Control (10,000 ₪+)

**Every client whose website project is 10,000 ₪ or more receives the QWER Control app for desktop
and phone, customized to manage their site or store.**

- The threshold lives in `brand.qwerControlMinPrice` (10000); format it with `qwerControlThreshold`
  from `src/lib/format.ts`. Never type "10,000 ₪" by hand.
- Any copy that mentions QWER Control as included must tie it to the 10,000 ₪+ threshold
  (flagship / store tier, inquiry budget "10,000 ₪ ומעלה", portfolio placeholder).
- Inside Hebrew sentences use `productNameNoBreak` (or `whitespace-nowrap`) so "QWER Control" never
  breaks across lines.

## Commands

```bash
npm ci            # install (lockfile is the source of truth)
npm run dev       # local dev server
npx tsc --noEmit  # strict typecheck (CI runs this)
npm run build     # tsc + tsc (vite config) + vite build → dist/
```

`npm run build` must pass with zero TypeScript errors and zero unused variables before every commit.
CI (`.github/workflows/ci.yml`) runs `npm ci`, `npx tsc --noEmit` and `npm run build` on every push
and pull request.

## Stack (pinned for React 18 compatibility)

Vite 8 · React 18.3 · TypeScript 5.9 (strict) · Tailwind CSS 4 (CSS-first tokens in `src/index.css`) ·
three 0.173 + @react-three/fiber 8 + @react-three/drei 9 · framer-motion · lenis · Phosphor / Lucide /
Tabler icons · @number-flow/react · sonner · react-wrap-balancer · clsx + tailwind-merge (`cn()`).

Do **not** bump React to 19 or R3F to v9 / drei to v10 without migrating together — the R3F 8 / drei 9
pair requires React 18.

## Project map

```
src/
  config/brand.ts            brand constants, contact config, logo override
  data/projects.ts           portfolio entries (edit this array to add a site)
  data/tiers.ts              pricing tiers + inquiry options
  components/brand/          QweryoLogo (inline SVG emblem), QwerControlBadge
  components/ui/             LiquidSurface / LiquidCard / LiquidButton, SegmentedControl, Switch,
                             AnimatedNumber, Reveal, SectionHeading
  components/three/          lazy-loaded R3F hero (glass prism + 3D emblem)
  components/simulator/      QWER Control live simulator (reducer, controller, live preview)
  components/sections/       Hero, Standard, QwerControl, Portfolio, Pricing
  components/layout/         floating header, footer, ambient caustics
```

## Adding a portfolio project (tablet-friendly)

1. Open `src/data/projects.ts` on GitHub and copy one object in the `projects` array.
2. Edit `id`, `name`, `domain`, `url`, `category` (`'stores'` | `'branding'`), `summary`,
   `services`, `qwerControl`, `accent` (`'blue'` | `'gold'` | `'green'`).
3. Optional: upload a screenshot to `public/projects/` and set `cover: '/projects/<file>.webp'`.
   Without it a branded vector cover is generated automatically.
4. Commit → CI checks → Vercel redeploys.

## Contact form

`brand.contact.whatsapp` (digits, international format) or `brand.contact.email` decides where the
inquiry form sends leads. While both are empty the form only shows the in-page confirmation —
fill one in before relying on it for real leads.

## Engineering guardrails

- **RTL first**: `<html lang="he" dir="rtl">`; use logical utilities (`ms-* me-* ps-* pe-* start-* end-*`).
  Wrap Latin product names and numbers in `dir="ltr"` spans; prices/metrics use `tabular-nums`
  (`AnimatedNumber` / `AnimatedPrice` already do).
- **GPU budget**: only top-level surfaces get `.liquid-blur`; anything nested inside a blurred surface
  uses `.glass-lite` or `LiquidSurface blur={false}`. Never nest backdrop blurs.
- **3D**: the hero canvas is lazy-loaded, wrapped in `<Suspense>` + `CanvasErrorBoundary`, renders only
  while on screen, `dpr` capped at `[1, 2]` (1.5 on phones), lower transmission samples on phones.
- **Zero external assets**: logos are inline SVG (`QweryoLogo.tsx`); `brand.assets.logoSrc` can point to
  an override in `public/brand/` and falls back to the SVG if the file is missing.
- Respect `prefers-reduced-motion` (MotionConfig `reducedMotion="user"`, Lenis smoothing off, no auto-spin).
