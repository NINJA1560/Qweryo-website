import { productNameNoBreak, qwerControlThreshold } from '@/lib/format';

export type ProjectType = 'business' | 'store' | 'flagship' | 'content' | 'redesign';

export const projectTypeOptions: readonly { value: ProjectType; label: string }[] = [
  { value: 'business', label: 'אתר תדמית / עסקי' },
  { value: 'store', label: 'חנות אונליין' },
  { value: 'flagship', label: 'אתר דגל' },
  { value: 'content', label: 'בלוג ותוכן' },
  { value: 'redesign', label: 'עיצוב מחדש' },
];

export type BudgetRange = 'under' | 'over';

export const budgetOptions: readonly { value: BudgetRange; label: string }[] = [
  { value: 'under', label: `עד ${qwerControlThreshold}` },
  { value: 'over', label: `${qwerControlThreshold} ומעלה` },
];

export interface Tier {
  id: 'business' | 'flagship';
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
    id: 'business',
    name: 'אתר תדמית / עסקי מתקדם',
    tagline: 'נוכחות דיגיטלית חדה, מהירה ומרשימה — בתמחור ההוגן של QWERYO.',
    priceLabel: 'תמחור הוגן ושקוף',
    priceNote: 'הצעה מותאמת להיקף הפרויקט',
    features: [
      'עיצוב UI/UX מותאם אישית בסגנון Liquid Glass',
      'בנייה רספונסיבית מלאה — מחשב, טאבלט וטלפון',
      'אופטימיזציית SEO מלאה',
      'אופטימיזציית מהירות וביצועים',
      'חוויית משתמש מושלמת בעברית (RTL)',
    ],
    cta: 'קבל הצעת מחיר',
    preset: { type: 'business', budget: 'under' },
    featured: false,
  },
  {
    id: 'flagship',
    name: 'אתר דגל / חנות אונליין',
    tagline: `הכל כלול — ועוד אפליקציית ${productNameNoBreak} למחשב ולטלפון, מותאמת אישית לניהול מלא של האתר.`,
    priceLabel: `החל מ־${qwerControlThreshold}`,
    priceNote: `כולל ${productNameNoBreak} למחשב ולטלפון`,
    features: [
      'כל מה שבמסלול התדמית, ועוד',
      'חנות אונליין או אתר דגל מורחב',
      `אפליקציית ${productNameNoBreak} מותאמת אישית — מחשב וטלפון`,
      'ניהול מוצרים, מחירים, מבצעים ומלאי בזמן אמת',
      'פרסום תוכן ובלוג בלחיצה אחת',
      'התראות חיות על הזמנות ופניות',
    ],
    cta: 'התחל פרויקט דגל',
    preset: { type: 'flagship', budget: 'over' },
    featured: true,
  },
];
