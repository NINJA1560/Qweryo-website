import { DiamondIcon, LightningIcon, PaletteIcon, SparkleIcon } from '@phosphor-icons/react';
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { LiquidCard } from '@/components/ui/LiquidGlass';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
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
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10%' });
  const [style, setStyle] = useState<StyleKey>('solid');
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay || !inView) return;
    const timer = window.setInterval(() => {
      setStyle((current) => {
        const index = styleOptions.findIndex((option) => option.value === current);
        return styleOptions[(index + 1) % styleOptions.length].value;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoplay, inView]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-5">
      <SegmentedControl<StyleKey>
        options={styleOptions}
        value={style}
        onChange={(value) => {
          setStyle(value);
          setAutoplay(false);
        }}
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
          description="שילבנו הנדסה ועיצוב ברמה עולמית עם תמחור הוגן ושקוף — כדי שכל עסק בישראל יוכל ליהנות מאתר או ממערכת תוכנה ברמה הגבוהה ביותר."
        />

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-12">
          <AdvantageCard
            className="md:col-span-2 lg:col-span-7"
            accent="blue"
            icon={<PaletteIcon weight="duotone" className="size-7" />}
            title="עיצוב ופיתוח בהתאמה מלאה לחזון שלך"
            description="אפס תבניות מוכנות. כל אתר ותוכנה נבנים מאפס בדיוק לפי הסגנון והצרכים של העסק שלך — מממשק מודרני ונקי עם אלמנטים אטומים ועד עיצובים מורכבים ומתקדמים."
            visual={<StyleVarietyVisual />}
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
