import {
  IconArrowLeft,
  IconBuildingBridge2,
  IconClockHour4,
  IconRulerMeasure,
  IconSearch,
  IconShieldCheck,
  IconShoppingBag,
} from '@tabler/icons-react';
import { LampArt } from '@/components/simulator/LampArt';
import { cn } from '@/lib/cn';

/* Decorative dark client-site mockups rendered at a fixed design size (1040×600). */

export function StoreSite() {
  const products = [
    { name: 'מנורת תקרה Halo', price: 590, tint: 'from-brand-blue/25' },
    { name: 'מנורת רצפה Arc', price: 820, tint: 'from-brand-green/25' },
    { name: 'גוף תאורה Orb', price: 260, tint: 'from-brand-gold/25' },
  ];
  return (
    <div className="flex h-full flex-col bg-obsidian-raised text-white" dir="rtl">
      <nav className="flex items-center justify-between px-10 py-5">
        <span lang="en" className="font-brand text-[26px] font-extrabold tracking-[-0.03em]">
          Lumen
        </span>
        <ul className="flex items-center gap-8 text-[15px] text-white/55">
          <li className="font-medium text-white">חדש</li>
          <li>תאורה</li>
          <li>עיצוב הבית</li>
          <li>היומן</li>
        </ul>
        <span className="flex items-center gap-4 text-white/65">
          <IconSearch className="size-5" stroke={1.5} />
          <IconShoppingBag className="size-5" stroke={1.5} />
        </span>
      </nav>
      <div className="grid flex-1 grid-cols-[1.1fr_0.9fr] items-center gap-10 px-10">
        <div>
          <span className="rounded-full bg-brand-gold/15 px-3 py-1 text-[13px] font-semibold text-brand-gold">
            קולקציה חדשה
          </span>
          <h3 className="mt-5 font-display text-[56px] font-bold leading-[1.04] tracking-[-0.03em]">
            אור שמרגיש
            <br />
            כמו בית.
          </h3>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/55">
            מנורות זכוכית בעבודת יד, בעיצוב נקי ובאור חם ורך — לכל פינה בבית.
          </p>
          <div className="mt-7 flex items-center gap-5">
            <span className="flex items-center gap-2 rounded-full bg-pearl px-6 py-3 text-[15px] font-semibold text-ink">
              לקולקציה
              <IconArrowLeft className="size-4" stroke={2} />
            </span>
            <span dir="ltr" className="text-[20px] font-semibold tabular-nums">
              ₪349
            </span>
          </div>
        </div>
        <div className="relative h-[310px] rounded-[30px] border border-white/[0.07] bg-[radial-gradient(circle_at_50%_58%,rgb(242_202_56/0.22),transparent_62%)]">
          <LampArt className="absolute inset-[5%] size-[90%]" glow={false} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-5 px-10 pt-4 pb-8">
        {products.map((product) => (
          <div key={product.name} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
            <span className={cn('grid size-14 shrink-0 place-items-center rounded-xl bg-linear-to-br to-transparent', product.tint)}>
              <LampArt className="size-12" glow={false} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold">{product.name}</span>
              <span dir="ltr" className="block text-end text-[13px] tabular-nums text-white/55">
                ₪{product.price}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandingSite() {
  const services = [
    { icon: IconRulerMeasure, title: 'תכנון מדויק', text: 'מהשרטוט הראשון ועד ההיתר.' },
    { icon: IconBuildingBridge2, title: 'ביצוע מדויק', text: 'ניהול צוותים ולוחות זמנים.' },
    { icon: IconShieldCheck, title: 'פיקוח ובטיחות', text: 'בקרת איכות בכל שלב.' },
  ];
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#070B12] text-white" dir="rtl">
      <div className="blueprint-grid absolute inset-0 opacity-60" />
      <div className="absolute -top-24 -start-24 size-[420px] rounded-full bg-[radial-gradient(circle,rgb(43_136_216/0.25),transparent_65%)]" />
      <nav className="relative flex items-center justify-between px-10 py-5">
        <span className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-blue font-display text-[15px] font-bold">א</span>
          <span className="font-display text-[21px] font-bold">אטלס הנדסה</span>
        </span>
        <ul className="flex items-center gap-8 text-[15px] text-white/55">
          <li className="text-white">אודות</li>
          <li>פרויקטים</li>
          <li>שירותים</li>
        </ul>
        <span className="rounded-full border border-white/20 px-5 py-2 text-[14px] font-medium">צור קשר</span>
      </nav>
      <div className="relative grid flex-1 grid-cols-[1.05fr_0.95fr] items-center gap-8 px-10">
        <div>
          <p className="text-[14px] font-semibold text-brand-blue-soft">תכנון · ביצוע · פיקוח</p>
          <h3 className="mt-4 font-display text-[54px] font-bold leading-[1.05] tracking-[-0.03em]">
            מהנדסים את
            <br />
            התשתיות של מחר.
          </h3>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/55">
            ניהול פרויקטים הנדסיים מורכבים — בדיוק, בשקיפות ובעמידה בזמנים.
          </p>
          <div className="mt-7 flex gap-3">
            <span className="rounded-full bg-brand-blue px-6 py-3 text-[15px] font-semibold">לפרויקטים שלנו</span>
            <span className="rounded-full border border-white/20 px-6 py-3 text-[15px] font-medium">שיחת ייעוץ</span>
          </div>
        </div>
        <svg viewBox="0 0 400 320" className="h-[300px] w-full" aria-hidden>
          <g fill="none" stroke="#2B88D8" strokeWidth="2">
            <path d="M40 260 L200 180 L360 260" strokeOpacity="0.5" />
            <path d="M80 240 V120 L200 60 L320 120 V240" />
            <path d="M80 120 L200 180 L320 120 M200 180 V300" strokeOpacity="0.8" />
            <path d="M140 150 V250 M260 150 V250" strokeOpacity="0.45" strokeDasharray="6 8" />
          </g>
          <g fill="#6CB2F0">
            <circle cx="200" cy="60" r="6" />
            <circle cx="80" cy="120" r="5" />
            <circle cx="320" cy="120" r="5" />
            <circle cx="200" cy="180" r="6" />
          </g>
          <circle cx="200" cy="60" r="18" fill="#2B88D8" fillOpacity="0.18" />
        </svg>
      </div>
      <div className="relative grid grid-cols-3 gap-5 px-10 pt-4 pb-8">
        {services.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <Icon className="size-6 text-brand-blue-soft" stroke={1.5} />
            <p className="mt-3 text-[15px] font-semibold">{title}</p>
            <p className="mt-1 text-[13px] text-white/50">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContentSite() {
  const articles = [
    { tag: 'מדריכים', title: 'איך יוצרים אווירה רכה עם תאורה עקיפה', tone: 'from-brand-blue/40' },
    { tag: 'השראה', title: 'חמישה טריקים שיהפכו את הסלון לחמים יותר', tone: 'from-brand-gold/40' },
    { tag: 'חדשות', title: 'הצצה לקולקציית הזכוכית החדשה שלנו', tone: 'from-brand-green/40' },
  ];
  return (
    <div className="flex h-full flex-col bg-obsidian-raised text-white" dir="rtl">
      <nav className="flex items-center justify-between border-b border-white/[0.06] px-10 py-5">
        <span className="flex items-baseline gap-2">
          <span lang="en" className="font-brand text-[24px] font-extrabold tracking-[-0.03em]">
            Lumen
          </span>
          <span className="text-[15px] font-medium text-white/50">היומן</span>
        </span>
        <ul className="flex items-center gap-7 text-[15px] text-white/55">
          <li className="text-white">הכל</li>
          <li>השראה</li>
          <li>מדריכים</li>
          <li>חדשות</li>
        </ul>
      </nav>
      <div className="grid flex-1 grid-cols-[1.25fr_1fr] gap-8 px-10 py-8">
        <article className="flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-[26px] bg-linear-to-br from-brand-blue/50 via-[#0F1626] to-brand-green/35">
            <div className="absolute -bottom-20 -start-12 size-80 rounded-full bg-[radial-gradient(circle,rgb(242_202_56/0.35),transparent_65%)]" />
            <div className="absolute top-8 end-10 size-28 rounded-full border border-white/25" />
            <span className="absolute top-6 start-6 rounded-full bg-black/35 px-3 py-1 text-[13px] font-semibold">
              כתבה ראשית
            </span>
          </div>
          <h3 className="mt-5 font-display text-[30px] font-bold leading-tight tracking-[-0.02em]">
            המדריך המלא לתאורה נכונה בפינת העבודה
          </h3>
          <p className="mt-2 flex items-center gap-2 text-[14px] text-white/50">
            <IconClockHour4 className="size-4" stroke={1.5} /> 6 דקות קריאה
          </p>
        </article>
        <div className="flex flex-col gap-4">
          {articles.map((article) => (
            <div key={article.title} className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
              <span className={cn('h-20 w-24 shrink-0 rounded-xl bg-linear-to-br to-transparent', article.tone)} />
              <span className="min-w-0">
                <span className="text-[13px] font-semibold text-brand-blue-soft">{article.tag}</span>
                <span className="mt-1 block font-display text-[17px] font-semibold leading-snug">{article.title}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
