# QWERYO (קווריו) — Flagship Agency Website

> **"תחשוב קדימה, תחשוב קווריו."**

Israeli web-engineering & advanced UI/UX studio founded by **Avraham Rokni (אברהם רוקני)**,
Founder & Lead Developer. This repo is the flagship marketing site, deployed to Vercel straight from
GitHub (often edited from a tablet).

- **Production:** https://qweryo.vercel.app (Vercel project `qweryo`, auto-deploys on every push to the
  production branch; other branches get preview deployments).
- Absolute URLs in `index.html` (canonical, Open Graph, JSON-LD) point at the production domain — update
  them if a custom domain is added.

## Positioning (drives all copy)

- **Mission:** the most advanced web development and UI/UX design in Israel at **fair, accessible prices**,
  well below traditional overpriced studios — no inflated overhead, no middlemen.
- **Signature offer:** every website from **10,000 ₪** includes **QWER Control** — a custom management app
  for **desktop and mobile** to run the client's store, blog or business site.

## Design system — always load the skill first

Every UI change follows **`.claude/skills/qweryo-liquid-cinema/SKILL.md`** (Liquid Glass, Framer Motion
springs, Lenis, icon roles, RTL rules, 60fps mobile GPU guardrails) — **in its Spatial OLED Dark variant**,
which overrides the skill's pearl canvas:

| Material | Value |
| --- | --- |
| Canvas | OLED obsidian `#05070B` (`bg-obsidian`), raised panels `#0A0E15` (`obsidian-raised`) |
| Glass surface | `bg-white/[0.06]` + `backdrop-blur-2xl backdrop-saturate-[180%]` (`.liquid-blur`) |
| Rim | `1px` diagonal specular rim, `border-white/15` |
| Shadow | `inset 0 1px 1px rgba(255,255,255,0.28), 0 24px 48px -16px rgba(0,0,0,0.65)` |
| Caustics | brand-colour glows at 10–16% opacity behind key surfaces (wrap glow boxes in `.glow-fade`) |

All of it lives in `src/index.css` (`.liquid-surface`, `.liquid-blur`, `.liquid-sheen`, `.glass-lite`,
`.liquid-rim-brand`, `.glow-fade`) and `src/components/ui/LiquidGlass.tsx`.

## Brand constants (source of truth: `src/config/brand.ts`)

| Token | Value |
| --- | --- |
| Hebrew / English name | קווריו / QWERYO |
| Slogan | תחשוב קדימה, תחשוב קווריו. |
| Founder | אברהם רוקני · Avraham Rokni — מייסד ומפתח ראשי / Founder & Lead Developer |
| Cerulean Blue | `#2B88D8` (`brand-blue`; small text on dark: `brand-blue-soft` `#6CB2F0`) |
| Solar Gold | `#F2CA38` (`brand-gold`) |
| Emerald Green | `#5AC15A` (`brand-green`) |

Never hard-code these strings or colours in components — import from `brand.ts` or use the Tailwind tokens.
Text on the dark canvas: `text-white`, secondary `text-white/60`, never below `text-white/50` for real text.

## Business rule — QWER Control (10,000 ₪+)

**Every client whose website project is 10,000 ₪ or more receives the QWER Control app for desktop and
phone, customized to manage their store, blog or website.**

- The threshold lives in `brand.qwerControlMinPrice` (10000); format it with `qwerControlThreshold` from
  `src/lib/format.ts`. Never type "10,000 ₪" by hand.
- Any copy that presents QWER Control as included must tie it to the 10,000 ₪+ threshold.
- Inside Hebrew sentences use `productNameNoBreak` (or `whitespace-nowrap`) so "QWER Control" never breaks.

## Commands

```bash
npm ci            # install (lockfile is the source of truth)
npm run dev       # local dev server
npx tsc --noEmit  # strict typecheck (CI runs this)
npm run build     # tsc + tsc (vite config) + vite build → dist/
```

`npm run build` must pass with zero TypeScript errors and zero unused variables before every commit.
CI (`.github/workflows/ci.yml`) runs `npm ci`, `npx tsc --noEmit` and `npm run build` on every push and PR.

## Stack

Vite 8 · React 18.3 · TypeScript 5.9 (strict) · Tailwind CSS 4 (CSS-first tokens in `src/index.css`) ·
framer-motion · lenis · Phosphor / Lucide / Tabler icons · @number-flow/react · sonner ·
react-wrap-balancer · clsx + tailwind-merge (`cn()`). No 3D runtime — depth comes from CSS perspective,
scroll-linked transforms and glass.

## Page structure (numbered section tags)

| # | Section (id) | Component |
| --- | --- | --- |
| — | Floating navbar | `components/layout/SiteHeader.tsx` (links in `navigation.ts`) |
| — | Hero + interactive glass browser showcase (`top`) | `sections/Hero.tsx`, `showcase/BrowserShowcase.tsx` |
| 01 | היתרון שלנו (`advantage`) | `sections/AdvantageSection.tsx` |
| 02 | QWER Control simulator (`control`) | `sections/QwerControlSection.tsx`, `simulator/*` |
| 03 | תיק עבודות (`work`) | `sections/PortfolioSection.tsx`, `portfolio/*`, `data/projects.ts` |
| 04 | מי עומד מאחורי קווריו (`founder`) | `sections/FounderSection.tsx`, `founder/FounderPortrait.tsx` |
| 05 | Tiers + inquiry (`pricing`, `contact`) | `sections/PricingSection.tsx`, `pricing/*`, `data/tiers.ts` |

## Portfolio (tablet-friendly)

`src/data/projects.ts` holds every card. Real projects only — currently **תוקאר הנדסה** and **טוקר מורשת** —
plus reserved slots (`isPlaceholder: true`) rendered as frosted "פרויקט בפיתוח" frames.

1. Upload a screenshot to `public/projects/` (e.g. `public/projects/my-site.webp`).
2. Turn a reserved slot into a live project: `isPlaceholder: false`, fill `title`, `url`, `category`,
   `description`, `tags`, and set `screenshotUrl: '/projects/my-site.webp'`.
3. Commit → CI → Vercel redeploys. Empty `screenshotUrl` renders a generated cover (never a broken image).

## Founder portrait

- `public/images/founder.webp` (primary) + `public/images/founder.png` (fallback): a transparent cut-out
  keyed from the original magenta-backdrop photo, so it melts into the OLED canvas; the base is feathered
  with `.founder-feather`.
- To replace it, upload new transparent files with the same names and update `portraitWidth`,
  `portraitHeight` and `logoFocus` (the hovering logo position in %, which anchors its glow) in `brand.ts`.
- If the files are missing, `FounderPortrait` shows a branded fallback instead of a broken image.
- Never use stock or AI-generated imagery; all other visuals are inline SVG / React.

## Contact form

`brand.contact.whatsapp` (digits, international format) or `brand.contact.email` decides where the inquiry
form sends leads. While both are empty the form only shows the in-page confirmation — fill one in before
relying on it for real leads.

## Engineering guardrails

- **RTL first**: `<html lang="he" dir="rtl">`; logical utilities (`ms-* me-* ps-* pe-* start-* end-*`). Wrap
  Latin product names and numbers in `dir="ltr"` spans; prices/metrics use `tabular-nums`
  (`AnimatedNumber` / `AnimatedPrice` already do).
- **GPU budget**: only top-level surfaces get `.liquid-blur`; anything nested inside a blurred surface uses
  `.glass-lite` or `LiquidSurface blur={false}`. Never nest backdrop blurs. Animate transform/opacity only.
- **Zero external assets**: logos are inline SVG (`QweryoLogo.tsx`); `brand.assets.logoSrc` can point to an
  override in `public/brand/` and falls back to the SVG if the file is missing.
- Respect `prefers-reduced-motion` (MotionConfig `reducedMotion="user"`, Lenis smoothing off, no autoplay
  in the hero showcase, no scroll tilt).
