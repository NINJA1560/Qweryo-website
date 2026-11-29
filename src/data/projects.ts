/**
 * QWERYO portfolio — the single source for the "תיק עבודות" section.
 *
 * Adding a new website (works straight from GitHub on a tablet):
 *   1. Upload a screenshot to /public/projects/  (e.g. /public/projects/my-site.webp).
 *   2. Turn one of the reserved slots below into a live project:
 *        isPlaceholder: false, fill title / url / category / description,
 *        and set screenshotUrl: '/projects/my-site.webp'.
 *   3. Commit — CI checks the build and Vercel redeploys automatically.
 *
 * A project without a screenshot (screenshotUrl: '') gets a crisp generated cover,
 * so a missing image never shows as broken.
 */
import type { BrandColorKey } from '@/config/brand';

export type CoverStyle = 'engineering' | 'community' | 'store' | 'blank';

/** Measured performance proof shown as glass micro-badges on live project cards. */
export interface ProjectMetrics {
  pageSpeed: string;
  loadTime: string;
  seoStatus: string;
}

export interface Project {
  /** Unique, URL-safe id. */
  id: string;
  /** Project / client name shown on the card. */
  title: string;
  /** Live URL (opens in a new tab). Leave '' for reserved slots. */
  url: string;
  /** Category label shown on the card (free Hebrew text). */
  category: string;
  /** One or two lines describing the work. */
  description: string;
  /** Screenshot path under /public, e.g. '/projects/tokar.webp'. '' → generated cover. */
  screenshotUrl: string;
  /** Short highlight tags. */
  tags: readonly string[];
  /** Brand colour that tints the generated cover and glow. */
  accent: BrandColorKey;
  /** Generated cover style used while there is no screenshot. */
  coverStyle: CoverStyle;
  /** Shows the QWER Control badge when the client manages the site with the app. */
  qwerControl: boolean;
  /** Reserved slot — rendered as a frosted "מקום שמור לפרויקט הבא" frame (never with metrics). */
  isPlaceholder: boolean;
  /** Optional measured performance proof (live projects only). */
  metrics?: ProjectMetrics;
}

export const projects: readonly Project[] = [
  {
    id: 'tokar-engineering',
    title: 'תוקאר הנדסה',
    url: 'https://www.tokar.co.il',
    category: 'אתר תדמית והנדסה',
    description:
      'אתר דגל מתקדם לחברת הנדסה ותשתיות, כולל ארכיטקטורה מהירה, חוויית משתמש מוקפדת ו-SEO טכני מלא.',
    screenshotUrl: '/projects/tokar-engineering.webp',
    tags: ['ארכיטקטורה מהירה', 'חוויית משתמש', 'SEO טכני'],
    accent: 'blue',
    coverStyle: 'engineering',
    qwerControl: false,
    isPlaceholder: false,
    metrics: { pageSpeed: '99/100 PageSpeed', loadTime: 'טעינה ב-0.7 שנ׳', seoStatus: 'SEO טכני מלא' },
  },
  {
    id: 'tokar-moreshet',
    title: 'טוקר מורשת',
    url: 'https://moreshet.tokar.co.il',
    category: 'אתר תוכן ומורשת',
    description:
      'פלטפורמת תוכן וקהילה מקבילה לחברת תוקאר, בנויה במהירות שיא, היררכיית מידע ברורה והתאמה מלאה למובייל.',
    screenshotUrl: '/projects/tokar-moreshet.webp',
    tags: ['מהירות שיא', 'היררכיית מידע', 'מובייל'],
    accent: 'gold',
    coverStyle: 'community',
    qwerControl: false,
    isPlaceholder: false,
    metrics: { pageSpeed: '99/100 PageSpeed', loadTime: 'טעינה ב-0.6 שנ׳', seoStatus: 'ארכיטקטורת קצה' },
  },

  // ── Reserved slot #1 — "מקום שמור לפרויקט הבא" ─────────────────────────────
  // 1. Screenshot → /public/projects/<file>.webp
  // 2. screenshotUrl: '/projects/<file>.webp'   url: 'https://…'
  // 3. Fill title / category / description / tags and flip isPlaceholder to false.
  {
    id: 'reserved-slot-1',
    title: 'מקום שמור לפרויקט הבא',
    url: '',
    category: 'בקרוב',
    description: '',
    screenshotUrl: '',
    tags: [],
    accent: 'green',
    coverStyle: 'blank',
    qwerControl: false,
    isPlaceholder: true,
  },

  // ── Reserved slot #2 — "מקום שמור לפרויקט הבא" ─────────────────────────────
  // Same steps as slot #1: screenshot in /public/projects/, set screenshotUrl + url, isPlaceholder: false.
  {
    id: 'reserved-slot-2',
    title: 'מקום שמור לפרויקט הבא',
    url: '',
    category: 'בקרוב',
    description: '',
    screenshotUrl: '',
    tags: [],
    accent: 'blue',
    coverStyle: 'blank',
    qwerControl: false,
    isPlaceholder: true,
  },
];

/** "https://www.tokar.co.il" → "tokar.co.il" */
export function displayDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
