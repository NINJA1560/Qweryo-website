/**
 * QWERYO portfolio — the single source for the "תיק עבודות" section.
 * Real, live projects only. To add one (works straight from GitHub on a tablet):
 *
 *   1. Upload a screenshot to /public/projects/ (WebP or PNG, e.g. /public/projects/my-site.webp).
 *   2. Append a new object to `projects` below with its texts, link and screenshotUrl.
 *   3. Commit — CI checks the build and Vercel redeploys automatically.
 *
 * If a screenshot is missing or fails to load, a clean UI preview renders instead (never a broken image).
 * A screen recording is optional: without `recording` the portfolio card shows the screenshot.
 */
import type { BrandColorKey } from '@/config/brand';

/** Fallback preview style used when the screenshot can't be shown. */
export type CoverStyle = 'engineering' | 'community' | 'store';

/** A short silent scroll-through of the live site, 1280×800, played inside the portfolio card. */
export interface ScreenRecording {
  /** Still shown until the recording plays: the same frame the recording opens on. */
  poster: string;
  /** VP9, for every browser that plays WebM. */
  webm: string;
  /** H.264, for the rest. */
  mp4: string;
}

export interface Project {
  /** Unique, URL-safe id. */
  id: string;
  /** Project / client name as shown on the page. */
  title: string;
  /** Live URL (opens in a new tab). */
  url: string;
  /** Short category label (Hebrew). */
  category: string;
  /** A short human story — what was built and why. */
  description: string;
  /** Screenshot path under /public, e.g. '/projects/my-site.webp'. */
  screenshotUrl: string;
  /** Files under /public/portfolio. */
  recording?: ScreenRecording;
  /** Three short, honest proof points shown as pills. */
  proof: readonly string[];
  /** Brand colour that tints the fallback preview. */
  accent: BrandColorKey;
  coverStyle: CoverStyle;
  /** Shows the QWER Control badge when the client manages the site with the app. */
  qwerControl: boolean;
}

export const projects: readonly Project[] = [
  {
    id: 'tokar-engineering',
    title: 'טוקאר הנדסה',
    url: 'https://www.tokar.co.il',
    category: 'אתר תדמית והנדסה',
    description:
      'אתר תדמית וניהול פרויקטים לחברת הנדסה ותשתיות. בנינו אותו מחדש כדי לשדר סמכות מקצועית, להציג פרויקטים בצורה ברורה ולהיטען בשבריר שנייה מכל טלפון.',
    screenshotUrl: '/projects/tokar.webp',
    recording: {
      poster: '/portfolio/tokar-engineering-poster.webp',
      webm: '/portfolio/tokar-engineering.webm',
      mp4: '/portfolio/tokar-engineering.mp4',
    },
    proof: ['טעינה מתחת לשנייה', 'מותאם 100% למובייל', 'מקודם בגוגל (SEO)'],
    accent: 'blue',
    coverStyle: 'engineering',
    qwerControl: false,
  },
  {
    id: 'tokar-moreshet',
    title: 'טוקאר מורשת',
    url: 'https://moreshet.tokar.co.il',
    category: 'אתר תוכן וקהילה',
    description:
      'אתר תוכן וקהילה שנבנה במקביל לטוקאר הנדסה, עם היררכיית מידע נקייה, ניווט פשוט ונוח לכל גיל, ומהירות טעינה גבוהה.',
    screenshotUrl: '/projects/moreshet.webp',
    recording: {
      poster: '/portfolio/tokar-moreshet-poster.webp',
      webm: '/portfolio/tokar-moreshet.webm',
      mp4: '/portfolio/tokar-moreshet.mp4',
    },
    proof: ['ממשק נקי ונגיש', 'מהירות שיא', 'חיבור דומיין ותשתית מלאה'],
    accent: 'gold',
    coverStyle: 'community',
    qwerControl: false,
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
