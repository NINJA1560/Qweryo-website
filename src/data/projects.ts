/**
 * QWERYO portfolio — the single source for the "עבודות" section.
 *
 * Adding a new website (works great straight from GitHub on a tablet):
 *   1. Copy one object in `projects` below and edit its fields.
 *   2. (Optional) drop a screenshot in /public/projects/ and set `cover`
 *      (e.g. "/projects/my-site.webp"). Without it, a crisp branded cover is generated.
 *   3. Commit — Vercel redeploys automatically.
 */
import type { BrandColorKey } from '@/config/brand';

export type ProjectCategory = 'stores' | 'branding';

export interface ProjectFilter {
  id: ProjectCategory | 'all';
  label: string;
}

export const projectFilters: readonly ProjectFilter[] = [
  { id: 'all', label: 'הכל' },
  { id: 'stores', label: 'חנויות' },
  { id: 'branding', label: 'תדמית' },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  stores: 'חנות אונליין',
  branding: 'אתר תדמית',
};

export interface Project {
  /** Unique, URL-safe id. */
  id: string;
  /** Client / project name as shown on the card. */
  name: string;
  /** Domain shown in the cover's address bar, without protocol. */
  domain: string;
  /** Live URL (opens in a new tab). */
  url: string;
  category: ProjectCategory;
  /** One-line description (Hebrew). */
  summary: string;
  /** Short service tags. */
  services: readonly string[];
  /** Shows the QWER Control badge when the client manages the site with the app. */
  qwerControl: boolean;
  /** Brand colour that tints the generated cover. */
  accent: BrandColorKey;
  /** Optional screenshot path under /public (falls back to the generated cover). */
  cover?: string;
}

export const projects: readonly Project[] = [
  {
    id: 'tokar',
    name: 'תוקאר הנדסה',
    domain: 'tokar.co.il',
    url: 'https://tokar.co.il',
    category: 'branding',
    summary: 'אתר תדמית לחברת הנדסה — מבנה ברור, עיצוב נקי ונוכחות דיגיטלית שמשדרת אמינות ומקצועיות.',
    services: ['אתר תדמית', 'UI/UX', 'React'],
    qwerControl: false,
    accent: 'blue',
  },
  {
    id: 'mehoobarim-lashtilim',
    name: 'מחוברים לשתילים',
    domain: 'mehoobarimlashtilim.vercel.app',
    url: 'https://mehoobarimlashtilim.vercel.app',
    category: 'stores',
    summary: 'חנות אונליין לעולם השתילים והצמחים — חוויית קנייה ירוקה, מהירה ונוחה מכל מכשיר.',
    services: ['חנות אונליין', 'UI/UX', 'ביצועים'],
    qwerControl: true,
    accent: 'green',
  },
];
