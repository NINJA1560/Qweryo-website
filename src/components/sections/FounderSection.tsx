import { CodeIcon, HandshakeIcon, ScalesIcon, UserCircleIcon } from '@phosphor-icons/react';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { QweryoEmblem } from '@/components/brand/QweryoLogo';
import { FounderPortrait } from '@/components/founder/FounderPortrait';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { brand } from '@/config/brand';

const principles = [
  { icon: HandshakeIcon, text: 'עבודה ישירה מול המפתח' },
  { icon: CodeIcon, text: 'עיצוב והנדסה תחת קורת גג אחת' },
  { icon: ScalesIcon, text: 'מחיר הוגן ושקוף מההתחלה' },
] as const;

export function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [56, -56]);
  const glowY = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const { founder } = brand;

  return (
    <section id="founder" ref={sectionRef} aria-labelledby="founder-title" className="relative overflow-x-clip py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div>
          <SectionHeading
            align="start"
            index="04"
            eyebrowIcon={<UserCircleIcon weight="duotone" className="size-4 text-brand-blue-soft" />}
            eyebrow="מי עומד מאחורי קווריו"
            titleId="founder-title"
            title="החזון: להפוך את הרמה הגבוהה ביותר לנגישה לכל עסק בישראל."
          />

          <Reveal delay={0.08} className="mt-8 space-y-5 text-[1.06rem] leading-[1.85] text-white/65 md:text-lg">
            <p>
              <span className="font-semibold text-white">קווריו</span> נוסדה על ידי{' '}
              <span className="font-semibold text-white">{founder.nameHe}</span>, {founder.roleHe}, מתוך אמונה
              פשוטה: אתר ברמה הגבוהה ביותר לא צריך לעלות הון. במשרדים מסורתיים, חלק גדול מהמחיר הולך על תקורה,
              שכבות ניהול ומתווכים — לא על האיכות שמגיעה ללקוח.
            </p>
            <p>
              בקווריו העבודה מתבצעת ישירות מול מי שמתכנן, מעצב ומהנדס את האתר. בלי שכבות מיותרות ובלי עמלות
              נסתרות — רק UI/UX עתידני, הנדסה מדויקת ומחיר הוגן ושקוף.
            </p>
            <p className="text-white/85">
              המטרה ברורה: שכל עסק בישראל — מעסק מקומי ועד חברה מובילה — יקבל אתר ברמה שמאפיינת את המותגים
              הגדולים בעולם.
            </p>
          </Reveal>

          <Reveal delay={0.14} className="mt-9 flex flex-wrap items-center gap-5">
            <span className="relative inline-flex">
              <span
                aria-hidden
                className="glow-fade absolute -inset-4 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(43_136_216/0.35),rgb(90_193_90/0.12)_50%,transparent_72%)]"
              />
              <span className="liquid-surface liquid-blur liquid-rim-brand inline-flex items-center gap-2.5 rounded-full py-2 ps-2 pe-4 text-[14px] font-semibold text-white">
                <QweryoEmblem size={22} />
                {founder.roleHe}
                <span aria-hidden className="text-white/35">
                  ·
                </span>
                <span lang="en" dir="ltr" className="font-brand font-bold tracking-[-0.01em]">
                  {brand.brandNameEn}
                </span>
              </span>
            </span>
            <span className="flex flex-col">
              <span className="font-display text-[1.15rem] font-semibold text-white">{founder.nameHe}</span>
              <span lang="en" dir="ltr" className="text-end text-[13px] text-white/50">
                {founder.nameEn} · {founder.roleEn}
              </span>
            </span>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/[0.08] pt-8">
              {principles.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-[14.5px] text-white/70">
                  <Icon weight="duotone" className="size-5 shrink-0 text-brand-gold" />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:-mt-6">
          <FounderPortrait y={portraitY} glowY={glowY} />
        </Reveal>
      </div>
    </section>
  );
}
