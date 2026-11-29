import { UserCircleIcon } from '@phosphor-icons/react';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FounderPortrait } from '@/components/founder/FounderPortrait';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { brand } from '@/config/brand';
import { productNameNoBreak, qwerControlThreshold } from '@/lib/format';

const steps = [
  {
    title: 'שיחה קצרה בוואטסאפ (10 דקות)',
    text: 'מבינים מה העסק שלכם צריך ומה התקציב, בלי מילים מפוצצות.',
  },
  {
    title: 'סקיצה ראשונית לפני שמתחייבים',
    text: 'רואים כיוון עיצובי אמיתי בעיניים לפני שמתקדמים.',
  },
  {
    title: `פיתוח, חיבור ל־${productNameNoBreak} ועלייה לאוויר`,
    text: 'מקבלים מוצר מוכן, מהיר, עם שליטה מלאה בידיים שלכם.',
    note: `${productNameNoBreak} כלול בפרויקטים מ־${qwerControlThreshold}.`,
  },
] as const;

export function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const { founder } = brand;

  return (
    <section id="founder" ref={sectionRef} aria-labelledby="founder-title" className="relative overflow-x-clip py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div>
          <SectionHeading
            align="start"
            index="04"
            eyebrowIcon={<UserCircleIcon weight="duotone" className="size-4 text-brand-blue-soft" />}
            eyebrow="מי עומד מאחורי קווריו?"
            titleId="founder-title"
            title="נעים להכיר, אני אברהם."
          />

          <Reveal delay={0.08} className="mt-8 space-y-5 text-[1.06rem] leading-[1.85] text-white/65 md:text-lg">
            <p>
              אני מפתח ומעצב אתרים ואפליקציות, והקמתי את קווריו מסיבה פשוטה: ראיתי יותר מדי בעלי עסקים ויזמים
              שמשלמים הון לסוכנויות גדולות — ומקבלים תבנית, מנהל לקוח שלא מבין בקוד ותור ארוך לכל שינוי קטן.
            </p>
            <p>
              אצלי זה עובד אחרת. אתם מדברים ישירות איתי — מי שמתכנן, מעצב וכותב את הקוד. בלי אנשי מכירות באמצע,
              בלי משרד יוקרתי שמגולם במחיר, ובלי להסביר הכול מחדש בכל שיחה.
            </p>
            <p className="text-white/85">
              מה שחשוב לי: שתקבלו אתר או אפליקציה שאתם באמת גאים בהם — בנויים מאפס לפי הטעם שלכם, מהירים בכל
              מכשיר, ובמחיר הוגן. ואם משהו לא ברור, פשוט שולחים לי הודעה.
            </p>
          </Reveal>

          <Reveal delay={0.14} className="mt-10">
            <span aria-hidden className="block h-px w-12 bg-white/30" />
            <p className="mt-4 font-display text-[1.2rem] font-semibold text-white">
              {founder.nameHe} · {founder.roleHe}
            </p>
            <p lang="en" dir="ltr" className="mt-1 text-end text-[13px] text-white/50">
              {founder.nameEn} · {founder.roleEn}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:-mt-6">
          <FounderPortrait y={portraitY} />
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-24 max-w-6xl px-6 md:mt-28">
        <h3 className="font-display text-[1.55rem] font-semibold tracking-[-0.015em] text-white md:text-[1.8rem]">
          איך עובדים בפועל — בלי כאב ראש
        </h3>
        <ol className="mt-8 grid border-t border-white/10 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-b border-white/10 py-7 md:border-b-0 md:px-8 md:py-9 md:first:ps-0 md:last:pe-0 md:[&:not(:first-child)]:border-s"
            >
              <span dir="ltr" className="font-brand text-[15px] font-bold text-brand-blue-soft tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-3 text-[1.1rem] font-semibold leading-snug text-white">{step.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{step.text}</p>
              {'note' in step ? <p className="mt-2 text-[13px] text-white/50">{step.note}</p> : null}
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
