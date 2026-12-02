import { motion } from 'framer-motion';
import { useState } from 'react';
import { LiquidMagnifierZone } from '@/components/mechanical/LiquidMagnifierZone';
import { HandNote } from '@/components/ui/HandDrawn';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { cn } from '@/lib/cn';
import { productNameNoBreak, qwerControlThreshold } from '@/lib/format';
import { spring } from '@/lib/motion';

const reasons = [
  {
    title: 'עיצוב שנבנה מאפס לטעם שלך',
    text: 'לא תבנית שראית בעוד 50 אתרים. רוצים ממשק נקי עם כפתורים אטומים? רוצים עיצוב זכוכית מודרני? בונים בדיוק מה שמתאים לעסק שלכם.',
  },
  {
    title: 'משלמים על פיתוח, לא על מתווכים',
    text: 'בסוכנויות גדולות חלק גדול מהכסף הולך על אנשי מכירות ושכירות. אצלי אתם עובדים ישירות מול מי שבונה את המוצר, ומקבלים מחיר הוגן בהרבה.',
  },
  {
    title: 'שליטה מלאה בידיים שלכם',
    text: `לא צריך לרדוף אחרי מתכנת ולשלם על כל שינוי קטן. בפרויקטים מעל ${qwerControlThreshold} מקבלים את אפליקציית ${productNameNoBreak} למחשב ולטלפון לניהול שוטף.`,
  },
] as const;

type StyleKey = 'solid' | 'glass' | 'minimal';

const styleOptions = [
  { value: 'solid', label: 'אטום ומודרני' },
  { value: 'glass', label: 'זכוכית שקופה' },
  { value: 'minimal', label: 'מינימליסטי' },
] as const;

const cardLooks: Record<StyleKey, { backgroundColor: string; borderColor: string; borderRadius: number; boxShadow: string }> = {
  solid: {
    backgroundColor: 'rgb(22 28 40 / 1)',
    borderColor: 'rgb(255 255 255 / 0.04)',
    borderRadius: 16,
    boxShadow: '0 22px 40px -22px rgb(0 0 0 / 0.9)',
  },
  glass: {
    backgroundColor: 'rgb(255 255 255 / 0.08)',
    borderColor: 'rgb(255 255 255 / 0.22)',
    borderRadius: 26,
    boxShadow: 'inset 0 1px 1px rgb(255 255 255 / 0.3), 0 22px 40px -22px rgb(0 0 0 / 0.75)',
  },
  minimal: {
    backgroundColor: 'rgb(255 255 255 / 0)',
    borderColor: 'rgb(255 255 255 / 0.16)',
    borderRadius: 4,
    boxShadow: '0 0 0 0 rgb(0 0 0 / 0)',
  },
};

const ctaLooks: Record<StyleKey, string> = {
  solid: 'rounded-lg bg-brand-blue text-white',
  glass: 'rounded-full border border-white/25 bg-white/15 text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.35)]',
  minimal: 'rounded-none border-b border-white/70 px-0 text-white',
};

const secondaryLooks: Record<StyleKey, string> = {
  solid: 'rounded-lg bg-white/[0.08] text-white/80',
  glass: 'rounded-full text-white/75',
  minimal: 'rounded-none px-0 text-white/55',
};

/** One component, three aesthetics — whatever the client asks for. */
function StyleVarietyVisual() {
  const [style, setStyle] = useState<StyleKey>('solid');

  return (
    <div className="flex flex-col items-center gap-5">
      <SegmentedControl<StyleKey>
        options={styleOptions}
        value={style}
        onChange={setStyle}
        layoutId="style-variety-pill"
        ariaLabel="סגנון עיצוב לדוגמה"
        size="sm"
      />
      <div aria-hidden className="relative flex h-44 w-full max-w-md items-center justify-center">
        <div className="absolute inset-x-[12%] inset-y-2 bg-[radial-gradient(circle_at_25%_35%,rgb(43_136_216/0.55),transparent_45%),radial-gradient(circle_at_75%_40%,rgb(242_202_56/0.45),transparent_45%),radial-gradient(circle_at_50%_85%,rgb(90_193_90/0.45),transparent_50%)]" />
        <motion.div
          initial={false}
          animate={cardLooks[style]}
          transition={spring}
          className="relative w-[78%] border p-5"
        >
          <div className="flex items-center gap-2">
            <span className="size-5 rounded-full bg-linear-to-br from-brand-blue to-brand-green" />
            <span className="h-2 w-16 rounded-full bg-white/60" />
          </div>
          <p className="mt-4 font-display text-[1.15rem] font-semibold text-white">האתר של העסק שלך</p>
          <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-white/25" />
          <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-white/20" />
          <div className="mt-4 flex items-center gap-2 text-[12px] font-semibold">
            <span className={cn('px-3.5 py-1.5 transition-all duration-500', ctaLooks[style])}>להתחיל</span>
            <span className={cn('px-3 py-1.5 transition-all duration-500', secondaryLooks[style])}>עוד פרטים</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------- Section ---------------- */

/** The one section with the magnifier droplet; the style demo opts out because it has real controls. */
export function AdvantageSection() {
  return (
    <LiquidMagnifierZone
      as="section"
      id="advantage"
      aria-labelledby="advantage-title"
      className="relative py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="היתרון שלנו"
          titleId="advantage-title"
          title="שלוש סיבות לעבוד איתי"
          description="בלי מנהלי לקוחות, בלי תבניות מוכנות ובלי תור ארוך לכל שינוי קטן. יש מישהו אחד שבונה את האתר שלכם ועונה לטלפון."
        />

        <Reveal>
          <ul className="mt-14 grid border-t border-white/10 md:grid-cols-3">
            {reasons.map((reason) => (
              <li
                key={reason.title}
                className="border-b border-white/10 py-8 md:border-b-0 md:px-8 md:py-10 md:first:ps-0 md:last:pe-0 md:[&:not(:first-child)]:border-s"
              >
                <h3 className="font-display text-[1.25rem] font-semibold leading-snug text-white">{reason.title}</h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-white/60">{reason.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal
          data-magnifier-ignore
          className="mt-14 grid items-center gap-10 rounded-[28px] border border-white/10 bg-obsidian-raised p-6 sm:p-8 md:p-10 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div>
            <HandNote>נסו בעצמכם</HandNote>
            <h3 className="mt-4 font-display text-[1.5rem] font-semibold leading-snug text-white">
              אותו רכיב, שלושה סגנונות.
            </h3>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-white/60">
              כל לקוח מקבל את הסגנון שהוא אוהב. לחצו על האפשרויות ותראו כמה אותו רכיב יכול להיראות אחרת.
            </p>
          </div>
          <StyleVarietyVisual />
        </Reveal>
      </div>
    </LiquidMagnifierZone>
  );
}
