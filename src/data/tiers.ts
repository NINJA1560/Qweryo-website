import { productNameNoBreak, qwerControlThreshold } from '@/lib/format';

export type ProjectType = 'branding' | 'store' | 'flagship' | 'app' | 'redesign';

export const projectTypeOptions: readonly { value: ProjectType; label: string }[] = [
  { value: 'branding', label: 'אתר תדמית' },
  { value: 'store', label: 'חנות אונליין' },
  { value: 'flagship', label: 'אתר דגל' },
  { value: 'app', label: 'אפליקציית ניהול' },
  { value: 'redesign', label: 'עיצוב מחדש' },
];

export type BudgetRange = 'under' | 'over';

export const budgetOptions: readonly { value: BudgetRange; label: string }[] = [
  { value: 'under', label: `עד ${qwerControlThreshold}` },
  { value: 'over', label: `${qwerControlThreshold} ומעלה` },
];

export interface Tier {
  id: 'branding' | 'flagship';
  name: string;
  tagline: string;
  priceLabel: string;
  priceNote: string;
  features: readonly string[];
  cta: string;
  /** Pre-selected values in the inquiry card when this tier's CTA is used. */
  preset: { type: ProjectType; budget: BudgetRange };
  featured: boolean;
}

export const tiers: readonly Tier[] = [
  {
    id: 'branding',
    name: 'אתר תדמית מתקדם',
    tagline: 'לעסקים שרוצים נוכחות דיגיטלית חדה, מהירה ומרשימה.',
    priceLabel: 'הצעת מחיר מותאמת',
    priceNote: 'לפי היקף הפרויקט',
    features: [
      'עיצוב Liquid Glass מותאם אישית — אפס תבניות',
      'חוויית משתמש מושלמת בעברית (RTL)',
      'אנימציות ומיקרו־אינטראקציות ב־60fps',
      'התאמה מלאה למחשב, לטאבלט ולטלפון',
      'מהירות טעינה מקסימלית ו־SEO טכני',
    ],
    cta: 'קבל הצעת מחיר',
    preset: { type: 'branding', budget: 'under' },
    featured: false,
  },
  {
    id: 'flagship',
    name: 'אתר דגל / חנות',
    tagline: `האתר המלא — עם אפליקציית ${productNameNoBreak} למחשב ולטלפון.`,
    priceLabel: `החל מ־${qwerControlThreshold}`,
    priceNote: `כולל ${productNameNoBreak} למחשב ולטלפון`,
    features: [
      'כל מה שבמסלול התדמית, ועוד',
      'חנות אונליין או אתר דגל מורחב',
      `אפליקציית ${productNameNoBreak} מותאמת אישית — מחשב וטלפון`,
      'ניהול מחירים, מבצעים ומלאי בזמן אמת',
      'פרסום תוכן ועדכונים בלחיצה אחת',
      'התראות חיות על הזמנות ופניות',
    ],
    cta: 'התחל פרויקט דגל',
    preset: { type: 'flagship', budget: 'over' },
    featured: true,
  },
];
