/**
 * QWERYO pricing & gifts — the single source for the pricing section and the
 * inquiry form. Edit plans, prices and gifts here only.
 *
 * Rule: every plan whose starting price is at or above brand.qwerControlMinPrice
 * (10,000 ₪) includes QWER Control — `includesQwerControl()` derives it from the price.
 */
import { brand } from '@/config/brand';
import { formatILS, formatNumber, productNameNoBreak } from '@/lib/format';

export type PricingMode = 'websites' | 'software';

export const pricingModes: readonly { value: PricingMode; label: string }[] = [
  { value: 'websites', label: 'בניית אתרים' },
  { value: 'software', label: 'פתרונות תוכנה' },
];

export type PlanPrice = { kind: 'range'; min: number; max: number } | { kind: 'from'; amount: number };

export interface Plan {
  id: string;
  mode: PricingMode;
  /** Plan name, shown in the brand typeface (Latin). */
  name: string;
  price: PlanPrice;
  /** Optional highlight tag, e.g. "הבחירה הפופולרית". */
  tag?: string;
  /** "מתאים ל" — what this plan is built for. */
  fits: readonly string[];
  /** Heading of the gifts box, e.g. "מתנות והטבות כלולות". */
  giftsLabel: string;
  gifts: readonly string[];
  /** Includes the Pro edition of QWER Control (reports, permissions, smart alerts). */
  qwerControlPro?: boolean;
}

const QWER_FROM = brand.qwerControlMinPrice;
const QC = productNameNoBreak;

export const plans: readonly Plan[] = [
  /* ── בניית אתרים ─────────────────────────────────────────────────────── */
  {
    id: 'web-start',
    mode: 'websites',
    name: 'QWERYO Start',
    price: { kind: 'range', min: 2900, max: 4500 },
    fits: ['דף נחיתה ממיר', 'כרטיס ביקור דיגיטלי', 'אתר השקה למוצר או אירוע'],
    giftsLabel: 'מתנות והטבות כלולות',
    gifts: [
      'חיבור דומיין ו-DNS מלא ללא עלות',
      'הטמעת פיקסלים ו-Google Analytics',
      'תעודת אבטחה ומהירות טעינה מקסימלית',
    ],
  },
  {
    id: 'web-business',
    mode: 'websites',
    name: 'QWERYO Business',
    price: { kind: 'range', min: 5900, max: 8900 },
    fits: ['אתר תדמית מלא לעסק או חברה', 'בלוג מקצועי', 'תיק עבודות', 'אתר קטלוג', 'אתר תוכן וקהילה'],
    giftsLabel: 'מתנות והטבות כלולות',
    gifts: [
      'מתנת SEO טכני מלא: מפת אתר, נתונים מובנים ותגיות מטא',
      'חיבור Google Search Console',
      'מערכת איסוף לידים חכמה',
    ],
  },
  {
    id: 'web-pro',
    mode: 'websites',
    name: 'QWERYO Pro & Store',
    price: { kind: 'from', amount: QWER_FROM },
    tag: 'הבחירה הפופולרית',
    fits: [
      'חנות אונליין מלאה (איקומרס + סליקה)',
      'אתר תדמית דגל עם אנימציות מתקדמות',
      'מערכת קביעת תורים והזמנות',
    ],
    giftsLabel: 'מתנת הדגל הכלולה',
    gifts: [
      `אפליקציית ${QC} למחשב ולטלפון, מותאמת אישית לניהול החנות, הבלוג או האתר שלך בזמן אמת`,
      'כל הטבות ה-SEO והתשתית',
    ],
  },
  {
    id: 'web-enterprise',
    mode: 'websites',
    name: 'QWERYO Enterprise',
    price: { kind: 'from', amount: 18000 },
    fits: [
      'זירת מסחר (Marketplace)',
      'פורטל עם אזור אישי למשתמשים',
      'מערכת הזמנות מורכבת',
      'חיבורי API/CRM',
    ],
    giftsLabel: 'מתנות והטבות כלולות',
    gifts: [`${QC} Pro: דוחות מכירות, ניהול הרשאות והתראות חכמות`, '3 חודשי תחזוקה וליווי טכנולוגי VIP חינם'],
    qwerControlPro: true,
  },

  /* ── פתרונות תוכנה ───────────────────────────────────────────────────── */
  {
    id: 'soft-automate',
    mode: 'software',
    name: 'QWERYO Automate & Tools',
    price: { kind: 'range', min: 4500, max: 7500 },
    fits: [
      'אפליקציית שטח ייעודית לעסק (כגון מחולל הצעות מחיר חכם למובייל)',
      'דשבורד נתונים פנימי',
      'מערכת אוטומציות שמחברת טפסים, וואטסאפ ומסד נתונים',
    ],
    giftsLabel: 'מתנות כלולות',
    gifts: ['הקמת תשתית ענן ומסד נתונים מאובטח (Cloud DB) מוכנה לעבודה', 'התאמה מלאה למובייל ולמחשב'],
  },
  {
    id: 'soft-custom',
    mode: 'software',
    name: 'QWERYO Custom App / SaaS',
    price: { kind: 'from', amount: QWER_FROM },
    tag: 'המומלץ',
    fits: [
      'אפליקציית Web או מובייל מלאה מאפס',
      'מערכת CRM/ניהול עסק מותאמת אישית',
      'פורטל לקוחות',
      'גרסת השקה (MVP) לסטארט-אפ',
    ],
    giftsLabel: 'מתנת הדגל הכלולה',
    gifts: [
      `מנוע ${QC} מותאם אישית לניהול משתמשים, נתונים והרשאות מהמחשב ומהטלפון`,
      'חיבור מערכת תשלומים/מנויים',
    ],
  },
  {
    id: 'soft-ai',
    mode: 'software',
    name: 'QWERYO AI & Enterprise',
    price: { kind: 'from', amount: 18000 },
    fits: [
      'מערכת תוכנה מורכבת משולבת בינה מלאכותית (AI Agents, עיבוד אוטומטי)',
      'ריבוי ממשקי API',
      'ארכיטקטורה בעומסים גבוהים',
    ],
    giftsLabel: 'מתנות כלולות',
    gifts: [`${QC} Pro: אנליטיקות בזמן אמת, יומני פעילות והתראות חכמות`, '3 חודשי תחזוקה וליווי טכנולוגי VIP חינם'],
    qwerControlPro: true,
  },
];

export type WebsiteNeed = 'landing' | 'branding' | 'blog' | 'store' | 'catalog' | 'complex';

/** "איזה אתר אתה צריך?" — each need points at the plan built for it. */
export const websiteNeeds: readonly { value: WebsiteNeed; label: string; planId: string }[] = [
  { value: 'landing', label: 'דף נחיתה', planId: 'web-start' },
  { value: 'branding', label: 'אתר תדמית', planId: 'web-business' },
  { value: 'blog', label: 'בלוג', planId: 'web-business' },
  { value: 'store', label: 'חנות אונליין', planId: 'web-pro' },
  { value: 'catalog', label: 'קטלוג', planId: 'web-business' },
  { value: 'complex', label: 'מערכת מורכבת', planId: 'web-enterprise' },
];

export function plansFor(mode: PricingMode): Plan[] {
  return plans.filter((plan) => plan.mode === mode);
}

export function findPlan(id: string): Plan | undefined {
  return plans.find((plan) => plan.id === id);
}

export function planStartPrice(price: PlanPrice): number {
  return price.kind === 'range' ? price.min : price.amount;
}

/** The QWER Control rule, derived from the price — never hand-maintained. */
export function includesQwerControl(plan: Plan): boolean {
  return planStartPrice(plan.price) >= brand.qwerControlMinPrice;
}

/** { prefix: "החל מ־", value: "10,000 ₪" } or { value: "2,900 – 4,500 ₪" } */
export function formatPlanPrice(price: PlanPrice): { prefix?: string; value: string } {
  if (price.kind === 'range') return { value: `${formatNumber(price.min)} – ${formatILS(price.max)}` };
  return { prefix: 'החל מ־', value: formatILS(price.amount) };
}

/** Single-line label used in the inquiry form, e.g. "QWERYO Start · 2,900 – 4,500 ₪". */
export function planLabel(plan: Plan): string {
  const { prefix, value } = formatPlanPrice(plan.price);
  return `${plan.name} · ${prefix ?? ''}${value}`;
}
