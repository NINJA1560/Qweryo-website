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
  The portfolio cards are the one exception: Liquid Glass shells over a dotted plate (see the interaction
  system below).
- **Handwritten accents, sparingly** (`ui/HandDrawn.tsx`: `HandUnderline`, `HandArrow`, `HandNote` in
  Amatic SC via `font-hand`). A handful across the whole page (the hero underline and note, the note on the
  style demo), never a repeating pattern.
- **Quiet motion.** `ui/Reveal.tsx` fades in (no slide-up choreography), a little scroll parallax on photos,
  no autoplaying demos, no looping animations. The page grid, the dock rail and the card plates only answer
  the cursor (or the scroll position on touch); nothing plays by itself. The portfolio covers follow the same
  rule: each holds a six-second screen recording of the live site that plays only while the mouse is on the
  card (on touch, while the cover rests in the middle of the screen) and then fades back to a still.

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
| Glass surface | `bg-white/[0.06]` + `backdrop-filter: blur(16px) saturate(180%)` (`.liquid-blur`, `--lg-blur`; 10px on touch devices) |
| Rim / shadow | `1px` diagonal specular rim, brightest at the top-start corner; `--lg-inner` stacks the inner shadows (bright thin line on the top and start edges, dark depth edge along the bottom) and `--lg-drop` is `0 24px 48px -16px rgba(0,0,0,0.65)`. Override the variables, not `box-shadow` |
| Cursor light | `usePointerLight` writes `--mouse-x` / `--mouse-y` / `--sheen` on the hovered surface: a cool-white (`--lg-specular`, 85%) highlight travels along the border. Mouse only |
| Ambient light | brand-colour caustics at 10–14% **only in the hero stage** (`Hero.tsx`). No glow boxes behind regular sections, cards, pricing or portfolio — crisp `border-white/12`, obsidian surfaces, spacing and type carry the luxury. The only other light is cursor-driven (page grid, dock rail, portfolio plates). **Never any glow around the founder portrait or the logo in his hand.** |

All of it lives in `src/index.css` and `src/components/ui/LiquidGlass.tsx` (`LiquidGlassSurface`, `LiquidButton`,
`LiquidLink`). The light falls from the top-start corner, so `--lg-light` / `--lg-rim-angle` flip under
`html[dir="rtl"]`.

## Interaction system — mechanical precision under Liquid Glass

A grid of micro-dots lives under the glass and answers the cursor. Four territories share one pointer
state, and **only one of them reacts at a time**:

| Zone | Where | What reacts |
| --- | --- | --- |
| `global` | open page and the hero panel | `mechanical/MechanicalGridCanvas.tsx`: dots within 100px of the cursor swell, light up and bulge like a lens. The hero copy sits in a `LiquidGlassSurface zone="global"`, so the waking grid shows through it, blurred |
| `dock` | the navbar (`layout/LiquidDock.tsx`) | `LiquidDockRail`: only the rail dots behind the hovered `data-dock-item` light up. The page grid rests |
| `card` | portfolio cards (`portfolio/LiquidPortfolioCard.tsx`) and every other glass panel | the card's own dotted plate lights under the cursor through CSS radial masks (no canvas). The page grid rests |
| `magnifier` | `mechanical/LiquidMagnifierZone.tsx`, used only by the advantage section | a clear 100px droplet follows the cursor and the page grid turns the dots under it into rings and crosshairs |

- **State:** `src/lib/interaction.ts` is a plain mutable object plus one `requestAnimationFrame` ticker
  (never React state). It lerps the cursor and the zone weights; every layer reads the same smoothed cursor.
  Zones are claimed with `claimZone` / `releaseZone`; `LiquidGlassSurface` does it through its `zone` prop.
- **One canvas on the whole page.** `gridEngine.ts` draws in device pixels (DPR capped at 2), repaints only
  the cells around the lens, sleeps when nothing moves and stops while the tab is hidden. Numbers (pitch,
  radius, colours) live in `src/config/mechanical.ts`.
- **Electric lime `#B8FF3B` (`--color-focal`, `mechanical.focal`) is for active focal energy only:** the dots
  at the very centre of a lens, the middle of a lit dock rail, the core of a lit card plate. Never text,
  buttons, borders or decoration. Everything else in the system is cool white.
- **Touch (`pointer: coarse`):** no cursor tracking and no droplet. The grid shows a faint crest that drifts
  with the scroll position, and the hero panel and portfolio cards drop their blur (`.liquid-touch-solid`).
- **Reduced motion:** static grid, no droplet, no cursor light; the dock rail lights up without swelling.
- The magnifier steps aside over links, buttons, inputs, anything marked `data-magnifier-ignore` and any
  other zone. Keep it off sections that are mostly controls.

## Brand constants (source of truth: `src/config/brand.ts`)

| Token | Value |
| --- | --- |
| Names | קווריו / QWERYO · slogan "תחשוב קדימה, תחשוב קווריו." |
| Founder | אברהם רוקני · Avraham Rokni — מייסד ומפתח ראשי / Founder & Lead Developer |
| Cerulean Blue | `#2B88D8` (`brand-blue`; small text on dark: `brand-blue-soft` `#6CB2F0`) |
| Solar Gold | `#F2CA38` (`brand-gold`) |
| Emerald Green | `#5AC15A` (`brand-green`) |
| Electric Lime | `#B8FF3B` (`focal`): interaction accent only, see the interaction system above. Not a brand colour |

Never hard-code these strings or colours in components. Text on the dark canvas: `text-white`, secondary
`text-white/60`, never below `text-white/50` for real text.

## Stack

Vite 8 · React 18.3 · TypeScript 5.9 (strict) · Tailwind CSS 4 (CSS-first tokens in `src/index.css`) ·
framer-motion · lenis · Phosphor / Lucide / Tabler icons · @number-flow/react · sonner ·
react-wrap-balancer · clsx + tailwind-merge (`cn()`). No 3D runtime is installed on this site; the arsenal
skill documents the React-18-compatible versions if one is ever added.

## Fonts

- **Four roles in `src/index.css`:** `--font-he-display` (Hebrew headings, today Rubik), `--font-he-body`
  (Heebo), `--font-en-display` (Latin brand text, Plus Jakarta Sans) and `--font-mono` (the system's mono;
  nothing on the site uses it yet). Components keep using `font-display`, `font-sans` and `font-brand`, which
  read those roles. `--font-hand` (Amatic SC) stands apart. The families load from the one Google Fonts link in
  `index.html`.
- **Font Lab, dev only** (`src/dev/font-lab/`, loaded from `src/main.tsx` behind `import.meta.env.DEV`): a
  floating "גופנים" switcher on the site and a `/font-lab` specimen page for trying five candidate pairings.
  None of it reaches production: no code, no font request. Today's fonts stay the default until the founder
  picks a pairing. Then follow "Lock a pairing" in `src/dev/font-lab/README.md` and delete the folder.
- The specimen page's marquee, English overline and mono tags are samples for judging the typefaces. They are
  not part of the site and must not be added to it (see "Human-built feel").

## Page structure

| # | Section (id) | Files |
| --- | --- | --- |
| — | Page grid canvas (fixed, behind everything) | `components/mechanical/MechanicalGridCanvas.tsx`, `gridEngine.ts` |
| — | Floating navbar (Liquid Glass dock) | `components/layout/SiteHeader.tsx`, `LiquidDock.tsx`, `navigation.ts` |
| — | Hero: founder byline in a glass panel + real work (`top`) | `sections/Hero.tsx`, `showcase/RealWorkStack.tsx`, `founder/FounderAvatar.tsx` |
| 01 | היתרון שלנו (`advantage`), the magnifier zone | `sections/AdvantageSection.tsx`, `mechanical/LiquidMagnifierZone.tsx` |
| 02 | QWER Control simulator (`control`) | `sections/QwerControlSection.tsx`, `simulator/*` |
| 03 | תיק עבודות (`work`) | `sections/PortfolioSection.tsx`, `portfolio/LiquidPortfolioCard.tsx`, `portfolio/ProjectCover.tsx`, `portfolio/CoverRecording.tsx`, `data/projects.ts` |
| 04 | מי עומד מאחורי קווריו? (`founder`) | `sections/FounderSection.tsx`, `founder/FounderPortrait.tsx` |
| — | Quote-breaker banner + savings calculator (`savings`) | `sections/SavingsSection.tsx`, `QuoteBreakerBanner.tsx`, `GlassSavingsCalculator.tsx`, `data/savings.ts` |
| — | Inquiry / contact (`contact`) | `sections/ContactSection.tsx`, `pricing/InquiryCard.tsx` |

## Plans data (`src/data/pricing.ts`)

The public pricing cards were removed from the site; the plans now only feed the savings calculator's
suggested plan (`suggestPlan` in `savings.ts`) and the inquiry form's plan pre-fill. Two modes —
**בניית אתרים** (Start, Business, Pro & Store, Enterprise) and **פתרונות תוכנה** (Automate & Tools,
Custom App / SaaS, AI & Enterprise). Each plan has a typed price (`range` or `from`), "מתאים ל" items,
a gifts list and an optional tag. Edit prices and texts only in `pricing.ts`.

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
   three `proof` pills, `screenshotUrl`, `accent` and `coverStyle`. A `recording` is optional (see below).
3. Commit → CI → Vercel redeploys. If a screenshot fails to load, a clean UI preview renders (never a broken image).

### Screen recordings (`public/portfolio/`, `portfolio/CoverRecording.tsx`)

A project may carry a `recording`: a silent six-second scroll-through of the live site, played inside its
portfolio card. The hero stack keeps the still screenshots. Without a `recording`, or if its poster fails to
load, the card shows the screenshot.

- **Files:** `<id>.webm` (VP9), `<id>.mp4` (H.264 High, `yuv420p`, faststart) and `<id>-poster.webp`, all
  1280×800 (the card's media box is 16:10 for that reason). 30fps, no audio track, tagged BT.709 with the sRGB
  curve so the video's colours match the poster. Budget: 2.5 MB per video, 150 kB per poster.
- **One picture at both ends.** The recording opens on the poster's exact frame and dissolves back into it at
  the end, so the loop has no seam and the fade from poster to video is invisible.
- **Loading:** the page fetches only the poster (`<img loading="lazy">`). The `<video preload="none">` is created
  the first time it is needed, so a visitor who never reaches a card downloads no video.
- **Desktop:** plays while the mouse is on the card, fades back to the poster and rewinds on leave.
- **Touch (`pointer: coarse`):** plays only after the cover has rested in the middle band of the viewport for
  350ms (IntersectionObserver), and stops when it leaves. Never with Android's Data Saver.
- **Reduced motion:** poster only.
- **How they were made** (a one-off script, not kept in the repo): Playwright `recordVideo` at 1280×800 over
  the live site, filmed in slow motion. The page ran at a twelfth of its speed (CSS animations too, through the
  DevTools animation playback rate) while a script scrolled it one delivered frame at a time along an eased path
  that pauses on a key section. Every frame rested on screen and one capture per rest was kept. Then ffmpeg: the
  closing dissolve, BT.601 to BT.709, two-pass VP9 and x264. Filmed in real time, a heavy page drops frames and
  the scroll stutters. To redo one, keep the size, the length and the first frame.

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
  (qweryo156dev@gmail.com). The footer and the JSON-LD in `index.html` show them too.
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
