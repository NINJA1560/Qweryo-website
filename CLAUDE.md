# QWERYO (קווריו) — Flagship Website

> **"תחשוב קדימה, תחשוב קווריו."**

## Brand identity

- **QWERYO (קווריו)** — founded by **אברהם רוקני (Avraham Rokni)**, Founder & Lead Developer.
- **Business scope: strictly Web Development & Software Solutions (בניית אתרים ופתרונות תוכנה).**
  Never present QWERYO as a graphic-design / print studio and never mention its retired graphics
  sub-brand anywhere — code, copy, metadata or assets.
- **Production:** https://qweryo.vercel.app (Vercel project `qweryo`, auto-deploys on every push to the
  production branch; other branches get preview deployments). Absolute URLs in `index.html` (canonical,
  Open Graph, JSON-LD) and in `public/robots.txt` / `public/sitemap.xml` point at the production domain —
  update them if a custom domain is added. Keep the meta description under ~160 characters.

## Core positioning (drives all copy)

- The highest-craft engineering and custom UI/UX in Israel, at **fair, accessible prices** — no inflated
  agency overhead, no middlemen.
- **Tailored 100% to each client's requested style.** Clients get whatever aesthetic they want —
  transparent glass, opaque / solid modern UI, minimalist, or complex and highly animated.
  **Never force "Liquid Glass" in marketing copy**: Liquid Glass is only the CSS/UI identity of QWERYO's
  own site, not a limitation on what we build for clients.

## Voice & copy — a real Israeli founder, not a template

- Write like Avraham talks: first person singular ("אצלי", "אני מתקשר"), addressing visitors in the plural
  ("אתם", "שלכם"), short sentences, plain words. Specific beats grand.
- Never use robotic marketing buzzwords such as "הסטנדרט הגבוה בישראל", "ארכיטקטורת קצה", "ביצועי קצה",
  "מהירות קצה", "חוויית משתמש מוקפדת", "פתרונות דיגיטליים מתקדמים", "ברמה עולמית", "עתידני", "פרימיום",
  "שובר שוק" or "עוצרי נשימה".
- No unverifiable metrics (scores, load times) — proof points must be things the client can check.
- Wrap percentages like `20%–30%` in a `dir="ltr"` span with `tabular-nums`.
- **No em dashes (—) in visible copy** (text, `aria-label`, `<title>`, meta). Use a comma, a period or a colon,
  the way people actually type. Code comments may keep them.
- Keep Latin word lists out of Hebrew parentheses: the bidi algorithm scrambles them when the line wraps.
  Write the list in Hebrew instead (e.g. "מפת אתר, נתונים מובנים ותגיות מטא").

## Human-built feel — it should never look like a template

The founder asked for a site that looks like a person built it, not an AI. Keep it that way:

- **Real work over mockups.** The hero shows the real portfolio screenshots (`showcase/RealWorkStack.tsx`),
  not fake browser UIs or invented dashboards. The only simulated UI is the QWER Control demo, because the
  visitor actually operates it.
- **A person, not a badge.** The hero opens with Avraham's face and name (`founder/FounderAvatar.tsx`) and
  "זמין לפרויקטים חדשים". No glass pill badges, no pinging dots, no dot-separated (·) trust lines.
- **Plain editorial headings.** `ui/SectionHeading.tsx`: a small coloured eyebrow and a start-aligned title.
  No numbered or icon pills above titles, no gradient text, no centred hero-style blocks for every section.
- **Lists over icon-card grids.** Reasons and steps sit in hairline-divided columns; cards are solid
  `obsidian-raised` with a crisp border. No coloured icon tiles for decoration, no gift boxes, no glow.
- **Handwritten accents, sparingly** (`ui/HandDrawn.tsx`: `HandUnderline`, `HandArrow`, `HandNote` in
  Amatic SC via `font-hand`). A handful across the whole page (the hero underline and note, the note on the
  style demo), never a repeating pattern.
- **Quiet motion.** `ui/Reveal.tsx` fades in (no slide-up choreography), a little scroll parallax on photos,
  no autoplaying demos, no looping animations.

## Flagship rule — QWER Control (10,000 ₪+)

**Websites and software projects priced at 10,000 ₪ and above include custom access to QWER Control** —
a dedicated management app for **desktop and mobile** (store, blog, website or system management).

- The threshold lives in `brand.qwerControlMinPrice` (10000); format it with `qwerControlThreshold` /
  `formatILS` from `src/lib/format.ts`. Never type "10,000 ₪" by hand.
- Any copy that presents QWER Control as included must tie it to the 10,000 ₪+ threshold (pricing plans
  from 10,000 ₪ include it; plans below do not).
- Inside Hebrew sentences use `productNameNoBreak` (or `whitespace-nowrap`) so "QWER Control" never breaks.

## Build check — always, before finishing

```bash
npx tsc --noEmit   # strict typecheck, zero errors / unused variables
npm run build      # tsc + tsc (vite config) + vite build → dist/
```

CI (`.github/workflows/ci.yml`) runs `npm ci`, `npx tsc --noEmit` and `npm run build` on every push and PR.
Install with `npm ci` only (the lockfile is the source of truth); `npm run dev` for local work.

## Skills

- **`.claude/skills/qweryo-design-arsenal/SKILL.md`** — the registered React/TypeScript arsenal, RTL Hebrew
  standards and 60fps GPU guardrails. Use for every website / software UI (QWERYO's or a client's).
- **`.claude/skills/qweryo-liquid-cinema/SKILL.md`** — QWERYO's own Liquid Glass visual identity, used here
  in its **Spatial OLED Dark** variant:

| Material | Value |
| --- | --- |
| Canvas | OLED obsidian `#05070B` (`bg-obsidian`), raised panels `#0A0E15` (`obsidian-raised`) |
| Glass surface | `bg-white/[0.06]` + `backdrop-blur-2xl backdrop-saturate-[180%]` (`.liquid-blur`) |
| Rim / shadow | `1px` diagonal specular rim `border-white/15`; `inset 0 1px 1px rgba(255,255,255,0.28), 0 24px 48px -16px rgba(0,0,0,0.65)` |
| Ambient light | brand-colour caustics at 10–14% **only in the hero stage** (`Hero.tsx`). No glow boxes behind regular sections, cards, pricing or portfolio — crisp `border-white/12`, obsidian surfaces, spacing and type carry the luxury. **Never any glow around the founder portrait or the logo in his hand.** |

All of it lives in `src/index.css` and `src/components/ui/LiquidGlass.tsx`.

## Brand constants (source of truth: `src/config/brand.ts`)

| Token | Value |
| --- | --- |
| Names | קווריו / QWERYO · slogan "תחשוב קדימה, תחשוב קווריו." |
| Founder | אברהם רוקני · Avraham Rokni — מייסד ומפתח ראשי / Founder & Lead Developer |
| Cerulean Blue | `#2B88D8` (`brand-blue`; small text on dark: `brand-blue-soft` `#6CB2F0`) |
| Solar Gold | `#F2CA38` (`brand-gold`) |
| Emerald Green | `#5AC15A` (`brand-green`) |

Never hard-code these strings or colours in components. Text on the dark canvas: `text-white`, secondary
`text-white/60`, never below `text-white/50` for real text.

## Stack

Vite 8 · React 18.3 · TypeScript 5.9 (strict) · Tailwind CSS 4 (CSS-first tokens in `src/index.css`) ·
framer-motion · lenis · Phosphor / Lucide / Tabler icons · @number-flow/react · sonner ·
react-wrap-balancer · clsx + tailwind-merge (`cn()`). No 3D runtime is installed on this site; the arsenal
skill documents the React-18-compatible versions if one is ever added.

## Page structure

| # | Section (id) | Files |
| --- | --- | --- |
| — | Floating navbar | `components/layout/SiteHeader.tsx`, `navigation.ts` |
| — | Hero: founder byline + real work (`top`) | `sections/Hero.tsx`, `showcase/RealWorkStack.tsx`, `founder/FounderAvatar.tsx` |
| 01 | היתרון שלנו (`advantage`) | `sections/AdvantageSection.tsx` |
| 02 | QWER Control simulator (`control`) | `sections/QwerControlSection.tsx`, `simulator/*` |
| 03 | תיק עבודות (`work`) | `sections/PortfolioSection.tsx`, `portfolio/*`, `data/projects.ts` |
| 04 | מי עומד מאחורי קווריו? (`founder`) | `sections/FounderSection.tsx`, `founder/FounderPortrait.tsx` |
| — | Quote-breaker banner + savings calculator (`savings`) | `sections/SavingsSection.tsx`, `QuoteBreakerBanner.tsx`, `GlassSavingsCalculator.tsx`, `data/savings.ts` |
| 05 | Pricing & gifts + inquiry (`pricing`, `contact`) | `sections/PricingSection.tsx`, `pricing/*`, `data/pricing.ts` |

## Pricing & gifts (`src/data/pricing.ts`)

Two modes behind a `layoutId` switch — **בניית אתרים** (Start, Business, Pro & Store, Enterprise) and
**פתרונות תוכנה** (Automate & Tools, Custom App / SaaS, AI & Enterprise). Each plan has a typed price
(`range` or `from`), "מתאים ל" items, a gifts list and an optional tag. The website "איזה אתר אתה צריך?"
pills map to plans through `websiteNeeds`. "בחר מסלול זה" scrolls to `#contact` and pre-fills the plan in
the inquiry form. Edit prices and texts only in `pricing.ts`.

## Savings calculator & quote-breaker (`src/data/savings.ts`)

- QWERYO price = agency quote × (1 − `SAVINGS_RATE`) (0.25). Project-type baselines, slider bounds
  (4,000–60,000 ₪, step 500) and the banner example (20,000 ₪ → 15,000 ₪) live here.
- Results at or above `brand.qwerControlMinPrice` unlock the QWER Control gift badge automatically.
- "נעל את המחיר הזה" writes the estimate (type, agency price, QWERYO price, saved amount) and a suggested plan
  into the shared inquiry state (`pricing/InquiryContext.tsx`) and scrolls to `#contact`.
- The WhatsApp button appears only when `whatsappNumber` in `src/config/brand.ts` is set; it also powers the
  inquiry form.
- The quote field keeps its formatted text on focus. Rewriting it on focus collapsed the selection and made
  typed digits append (30000 → 200,003).

## Portfolio (tablet-friendly, `src/data/projects.ts`)

Real, live projects only — **טוקאר הנדסה** (tokar.co.il) and **טוקאר מורשת** (moreshet.tokar.co.il). Both
names are spelled "טוקאר". No empty "coming soon" boxes on the page.

1. Upload a full-width desktop screenshot to `public/projects/`: crop the browser scrollbar, crop to 16:9 and save
   as a 1600×900 WebP (current files: `tokar.webp`, `moreshet.webp`). The browser frame in `ProjectCover` is
   `aspect-video`, so a 16:9 shot shows uncropped.
2. Append a new object to `projects` with `title`, `url`, `category`, a short human-story `description`,
   three `proof` pills, `screenshotUrl`, `accent` and `coverStyle`.
3. Commit → CI → Vercel redeploys. If a screenshot fails to load, a clean UI preview renders (never a broken image).

## Founder portrait

- `public/images/founder.webp` (primary) + `founder.png` (fallback): a transparent cut-out of Avraham, keyed
  from the original studio photo; edges feathered with `.founder-feather` (radial + base fade).
- **Founder's request: just him — no glow, lights or scenery around his figure or the QWERYO logo.**
- Copy is personal ("נעים להכיר, אני אברהם."), ends with the sign-off `אברהם רוקני · מייסד ומפתח ראשי`, and is
  followed by the "איך עובדים בפועל - בלי כאב ראש" 3-step strip (hairline dividers, no boxes).
- `public/images/founder-avatar.webp` (`brand.founder.avatarSrc`) is a small face crop of the same photo, shown
  through `FounderAvatar` in the hero byline and the contact card (hairline edge only, initial as fallback).
- To replace it, upload new transparent files with the same names and update `portraitWidth` /
  `portraitHeight` in `brand.ts`. If the files are missing, a plain branded fallback renders.
- Never use stock or AI-generated imagery; all other visuals are inline SVG / React.

## Contact card (`pricing/InquiryCard.tsx`)

A direct line to Avraham: avatar + online dot, "דברו איתי ישירות" with his name on the line below, a prominent
WhatsApp button ("שלחו לי הודעה בוואטסאפ"), click-to-call and email links, and a 3-field quick callback form
(שם, טלפון, מה בונים?). Plan and calculator pre-fills appear as removable chips above the fields. If no number
is set, the WhatsApp button focuses the phone field instead ("השאירו מספר ואחזור אליכם בוואטסאפ").

- **Contact details live in `src/config/brand.ts`:** `PHONE` (058-595-4005) and `brand.contact.email`
  (qweryodev@gmail.com). The footer and the JSON-LD in `index.html` show them too.
- `PHONE` may be typed in any usual format. `normalizeWhatsAppNumber` (`src/lib/whatsapp.ts`) turns it into the
  digits wa.me needs (972585954005); an invalid value hides the links instead of rendering a broken one.
- Build every link with `whatsappHref()` / `telHref()`, never by hand.
- **Lead routing:** WhatsApp takes priority over email. The form opens a pre-filled WhatsApp chat, and the
  confirmation says so honestly ("נשאר רק ללחוץ על שליחה"), with a fallback link in case WhatsApp didn't open.

## QA

Playwright screenshots and reports go in `qa-screenshots/` (gitignored, never committed).

## Engineering guardrails

- **RTL first**: `<html lang="he" dir="rtl">`; logical utilities (`ms-* me-* ps-* pe-* start-* end-*`). Wrap
  Latin names, URLs and numbers in `dir="ltr"` spans; prices/metrics use `tabular-nums`.
- **GPU budget**: only top-level surfaces get `.liquid-blur`; anything nested inside a blurred surface uses
  `.glass-lite` or `LiquidSurface blur={false}`. Never nest backdrop blurs. Animate transform/opacity only.
- **Zero external assets**: logos are inline SVG (`QweryoLogo.tsx`); `brand.assets.logoSrc` can point to an
  override in `public/brand/` and falls back to the SVG if the file is missing.
- Respect `prefers-reduced-motion` (MotionConfig `reducedMotion="user"`, Lenis smoothing off, no autoplay,
  no scroll tilt).
