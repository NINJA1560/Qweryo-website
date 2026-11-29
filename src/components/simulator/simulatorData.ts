export type Device = 'desktop' | 'mobile';
export type Mode = 'store' | 'blog';
export type BlogCategory = 'inspiration' | 'guides' | 'news';

export const blogCategoryLabels: Record<BlogCategory, string> = {
  inspiration: 'השראה',
  guides: 'מדריכים',
  news: 'חדשות',
};

export interface BlogPost {
  id: number;
  title: string;
  category: BlogCategory;
  publishedLabel: string;
  fresh: boolean;
}

/** The demo client inside the simulator. */
export const demoStore = {
  name: 'Lumen',
  domain: 'lumen-store.co.il',
  journalDomain: 'lumen-store.co.il/journal',
  product: {
    name: 'מנורת שולחן Lumen',
    sku: 'LMN-01',
    description: 'אור חם ורך בגוף זכוכית מינימליסטי — לשולחן העבודה, לסלון ולכל פינה שצריכה קצת קסם.',
  },
} as const;

export const PRICE_RULES = { initial: 349, min: 99, max: 1990, step: 10 } as const;
export const SALE_RATE = 0.2;

export const salePriceOf = (price: number) => Math.round(price * (1 - SALE_RATE));

export const orderCities = [
  'תל אביב',
  'ירושלים',
  'חיפה',
  'באר שבע',
  'מודיעין',
  'נתניה',
  'ראשון לציון',
  'פתח תקווה',
] as const;

export const draftSuggestions = [
  'המדריך המלא לתאורה נכונה בפינת העבודה',
  'חמישה טריקים שיהפכו את הסלון לחמים יותר',
  'מאחורי הקלעים: כך נולדת מנורת זכוכית',
  'איך בוחרים גוון אור לכל חדר בבית',
] as const;

export const initialPosts: BlogPost[] = [
  {
    id: 2,
    title: 'איך יוצרים אווירה רכה עם תאורה עקיפה',
    category: 'guides',
    publishedLabel: 'לפני שעתיים',
    fresh: false,
  },
  {
    id: 1,
    title: 'הצצה לקולקציית הזכוכית החדשה שלנו',
    category: 'news',
    publishedLabel: 'אתמול',
    fresh: false,
  },
];
