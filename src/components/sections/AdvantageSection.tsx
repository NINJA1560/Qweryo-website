import { DiamondIcon, DropIcon, LightningIcon, SparkleIcon } from '@phosphor-icons/react';
import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { LiquidCard } from '@/components/ui/LiquidGlass';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

type Accent = 'blue' | 'gold' | 'green';

const badgeTone: Record<Accent, string> = {
  blue: 'bg-brand-blue/15 text-brand-blue-soft',
  gold: 'bg-brand-gold/15 text-brand-gold',
  green: 'bg-brand-green/15 text-brand-green',
};

const glowTone: Record<Accent, string> = {
  blue: 'bg-[radial-gradient(circle,rgb(43_136_216/0.16),transparent_65%)]',
  gold: 'bg-[radial-gradient(circle,rgb(242_202_56/0.12),transparent_65%)]',
  green: 'bg-[radial-gradient(circle,rgb(90_193_90/0.14),transparent_65%)]',
};

interface AdvantageCardProps {
  accent: Accent;
  icon: ReactNode;
  title: string;
  description: string;
  visual: ReactNode;
  className?: string;
  layout?: 'stacked' | 'split';
  delay?: number;
}

function AdvantageCard({
  accent,
  icon,
  title,
  description,
  visual,
  className,
  layout = 'stacked',
  delay = 0,
}: AdvantageCardProps) {
  return (
    <Reveal delay={delay} className={cn('relative h-full', className)}>
      {/* Refractive caustic glow behind the glass */}
      <div aria-hidden className={cn('glow-fade pointer-events-none absolute -inset-10 -z-10', glowTone[accent])} />
      <LiquidCard
        className={cn('flex h-full flex-col gap-9', layout === 'split' && 'lg:flex-row lg:items-center lg:gap-14')}
      >
        <div className={cn('flex flex-col', layout === 'split' && 'lg:flex-1')}>
          <span
            className={cn(
              'grid size-14 place-items-center rounded-2xl shadow-[inset_0_1px_1px_rgb(255_255_255/0.2),0_0_0_1px_rgb(255_255_255/0.08)]',
              badgeTone[accent],
            )}
          >
            {icon}
          </span>
          <h3 className="mt-6 font-display text-[1.5rem] font-semibold leading-snug tracking-[-0.015em] text-balance text-white md:text-[1.65rem]">
            {title}
          </h3>
          <p className="mt-3 text-[1.05rem] leading-relaxed text-white/60">{description}</p>
        </div>
        <div className={cn('mt-auto', layout === 'split' && 'lg:mt-0 lg:flex-1')}>{visual}</div>
      </LiquidCard>
    </Reveal>
  );
}

/* ---------------- Visuals ---------------- */

function GlassLayersVisual() {
  const panes = [
    { tone: 'from-brand-blue/40 to-brand-blue/5', rotate: -8, x: '-16%', y: 12, z: 1 },
    { tone: 'from-brand-gold/35 to-brand-gold/5', rotate: 2, x: '0%', y: 0, z: 2 },
    { tone: 'from-brand-green/35 to-brand-green/5', rotate: 10, x: '16%', y: 16, z: 3 },
  ];
  return (
    <div aria-hidden className="relative flex h-48 items-center justify-center">
      {panes.map((pane, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          whileInView={{ opacity: 1, y: pane.y, rotate: pane.rotate }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ ...spring, delay: 0.15 + index * 0.1 }}
          style={{ zIndex: pane.z, insetInlineStart: `calc(50% - 5.75rem + ${pane.x})` }}
          className={cn(
            'absolute top-6 h-36 w-46 rounded-[24px] border border-white/20 bg-linear-to-br shadow-[inset_0_1px_1px_rgb(255_255_255/0.35),0_24px_44px_-20px_rgb(0_0_0/0.9)]',
            pane.tone,
          )}
        >
          <div className="m-4 h-2 w-14 rounded-full bg-white/70" />
          <div className="mx-4 h-2 w-24 rounded-full bg-white/40" />
          <div className="mx-4 mt-2 h-2 w-20 rounded-full bg-white/30" />
        </motion.div>
      ))}
    </div>
  );
}

function FairPriceVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const core = [
    { label: 'עיצוב', className: 'bg-brand-blue/80' },
    { label: 'פיתוח', className: 'bg-brand-green/80' },
  ];
  const overhead = [{ label: 'תקורה' }, { label: 'תיווך' }];

  return (
    <div ref={ref} className="glass-lite rounded-2xl p-5" aria-label="השוואה: משרד מסורתי מול QWERYO">
      <div className="space-y-5">
        <div>
          <p className="mb-2 text-[13px] font-medium text-white/55">משרד מסורתי</p>
          <div className="flex h-9 gap-1 overflow-hidden rounded-xl" dir="rtl">
            {core.map((segment) => (
              <motion.span
                key={segment.label}
                initial={{ flexGrow: 0.001 }}
                animate={inView ? { flexGrow: 1 } : undefined}
                transition={{ ...spring, delay: 0.1 }}
                className="grid place-items-center rounded-lg bg-white/[0.12] text-[11.5px] font-medium text-white/60"
              >
                {segment.label}
              </motion.span>
            ))}
            {overhead.map((segment, index) => (
              <motion.span
                key={segment.label}
                initial={{ flexGrow: 0.001 }}
                animate={inView ? { flexGrow: 1 } : undefined}
                transition={{ ...spring, delay: 0.25 + index * 0.1 }}
                className="grid place-items-center rounded-lg bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.08)_0_6px,rgb(255_255_255/0.02)_6px_12px)] text-[11.5px] font-medium text-white/45"
              >
                {segment.label}
              </motion.span>
            ))}
          </div>
        </div>
        <div>
          <p lang="en" className="mb-2 font-brand text-[13px] font-bold text-white">
            QWERYO
          </p>
          <div className="flex h-9 gap-1" dir="rtl">
            {core.map((segment, index) => (
              <motion.span
                key={segment.label}
                initial={{ width: '0%' }}
                animate={inView ? { width: '25%' } : undefined}
                transition={{ ...spring, delay: 0.45 + index * 0.1 }}
                className={cn('grid place-items-center overflow-hidden rounded-lg text-[11.5px] font-semibold text-white', segment.className)}
              >
                {segment.label}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : undefined}
              transition={{ delay: 0.8 }}
              className="flex items-center ps-2 text-[12.5px] font-semibold text-brand-gold"
            >
              אותה רמה. בלי התוספות.
            </motion.span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PerformanceVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const gauges = [
    { label: 'ביצועים', color: '#5AC15A' },
    { label: 'SEO', color: '#2B88D8' },
    { label: 'נגישות', color: '#F2CA38' },
  ];
  const circumference = 2 * Math.PI * 34;

  return (
    <div ref={ref} className="grid grid-cols-3 gap-3" aria-label="מדדי ביצועים, SEO ונגישות">
      {gauges.map((gauge, index) => (
        <div key={gauge.label} className="glass-lite flex flex-col items-center rounded-2xl px-2 py-5">
          <div className="relative size-24">
            <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="40" cy="40" r="34" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="6" />
              <motion.circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke={gauge.color}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={inView ? { strokeDashoffset: 0 } : undefined}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 + index * 0.15 }}
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center font-display text-2xl font-semibold text-white">
              <AnimatedNumber value={inView ? 100 : 0} />
            </span>
          </div>
          <span className="mt-3 text-[13.5px] font-medium text-white/65">{gauge.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Section ---------------- */

export function AdvantageSection() {
  return (
    <section id="advantage" aria-labelledby="advantage-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          eyebrowIcon={<SparkleIcon weight="fill" className="size-4 text-brand-gold" />}
          eyebrow="היתרון שלנו"
          titleId="advantage-title"
          title="הרמה הגבוהה ביותר. בלי המחיר המנופח."
          description="שילבנו הנדסה ועיצוב ברמה עולמית עם תמחור הוגן ושקוף — כדי שכל עסק בישראל יוכל ליהנות מאתר פרימיום אמיתי."
        />

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-12">
          <AdvantageCard
            className="md:col-span-2 lg:col-span-7"
            accent="blue"
            icon={<DropIcon weight="duotone" className="size-7" />}
            title="עיצוב Liquid Glass מותאם מאפס"
            description="אפס תבניות גנריות. כל מסך נבנה במיוחד עבור המותג שלך — שכבות זכוכית אופטיות, עומק טקטילי ומיקרו־אינטראקציות שמשדרות סמכות ויוקרה."
            visual={<GlassLayersVisual />}
          />
          <AdvantageCard
            className="md:col-span-2 lg:col-span-5"
            accent="gold"
            icon={<DiamondIcon weight="duotone" className="size-7" />}
            title="הרמה הכי גבוהה, מחיר משתלם יותר"
            description="הנדסה ישירה, בלי מתווכים ובלי שכבות תקורה — איכות פרימיום שנגישה סוף־סוף לעסקים בישראל."
            visual={<FairPriceVisual />}
            delay={0.08}
          />
          <AdvantageCard
            className="md:col-span-2 lg:col-span-12"
            layout="split"
            accent="green"
            icon={<LightningIcon weight="duotone" className="size-7" />}
            title="ביצועי קצה ו־SEO מובנה"
            description="זמני טעינה מהירים במיוחד, ארכיטקטורה נקייה ואופטימיזציה מלאה למנועי חיפוש — כבר מהיום הראשון, לא כתוספת בתשלום."
            visual={<PerformanceVisual />}
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}
