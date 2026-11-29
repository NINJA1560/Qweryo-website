import { PaletteIcon, PiggyBankIcon, SlidersHorizontalIcon, SparkleIcon } from '@phosphor-icons/react';
import { IconRosetteDiscount } from '@tabler/icons-react';
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatedPrice } from '@/components/ui/AnimatedNumber';
import { LiquidCard } from '@/components/ui/LiquidGlass';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Switch } from '@/components/ui/Switch';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';
import { productNameNoBreak, qwerControlThreshold } from '@/lib/format';
import { spring } from '@/lib/motion';

type Accent = 'blue' | 'gold' | 'green';

const badgeTone: Record<Accent, string> = {
  blue: 'bg-brand-blue/15 text-brand-blue-soft',
  gold: 'bg-brand-gold/15 text-brand-gold',
  green: 'bg-brand-green/15 text-brand-green',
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
  const overhead = [{ label: 'מכירות' }, { label: 'שכירות' }];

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

function ControlSyncVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10%' });
  const [sale, setSale] = useState(false);
  const base = 349;
  const price = sale ? Math.round(base * 0.8) : base;

  useEffect(() => {
    if (!inView) return;
    const timer = window.setInterval(() => setSale((value) => !value), 2800);
    return () => window.clearInterval(timer);
  }, [inView]);

  return (
    <div ref={ref} className="@container" aria-label="הדגמה: שינוי באפליקציה מופיע מיד באתר">
      <div className="grid gap-3 @md:grid-cols-2">
        <div className="glass-lite rounded-2xl p-4">
          <p lang="en" className="font-brand text-[12px] font-bold tracking-[-0.01em] text-white/55">
            {brand.productName}
          </p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-[15px] font-medium text-white">
              <IconRosetteDiscount className="size-5 text-brand-gold" stroke={1.5} />
              מבצע השקה
            </span>
            <Switch checked={sale} onChange={setSale} label="מבצע השקה" tone="gold" />
          </div>
        </div>
        <div className="glass-lite rounded-2xl p-4">
          <p className="text-[12px] font-medium text-white/55">האתר שלכם · באותו רגע</p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <AnimatedPrice value={price} className="font-display text-2xl font-semibold text-white" />
            <span
              className={cn(
                'rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors duration-500',
                sale ? 'bg-brand-gold/15 text-brand-gold' : 'bg-brand-green/15 text-brand-green',
              )}
            >
              {sale ? 'מבצע פעיל' : 'עודכן'}
            </span>
          </div>
        </div>
      </div>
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
          title="שלוש סיבות לעבוד איתי."
          description="בלי מנהלי לקוחות, בלי תבניות מוכנות ובלי תור ארוך לכל שינוי קטן — יש מישהו אחד שבונה את האתר שלכם ועונה לטלפון."
        />

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-12">
          <AdvantageCard
            className="md:col-span-2 lg:col-span-7"
            accent="blue"
            icon={<PaletteIcon weight="duotone" className="size-7" />}
            title="עיצוב שנבנה מאפס לטעם שלך"
            description="לא תבנית שראית בעוד 50 אתרים. רוצים ממשק נקי עם כפתורים אטומים? רוצים עיצוב זכוכית מודרני? בונים בדיוק מה שמתאים לעסק שלכם."
            visual={<StyleVarietyVisual />}
          />
          <AdvantageCard
            className="md:col-span-2 lg:col-span-5"
            accent="gold"
            icon={<PiggyBankIcon weight="duotone" className="size-7" />}
            title="משלמים על פיתוח, לא על מתווכים"
            description="בסוכנויות גדולות חלק גדול מהכסף הולך על אנשי מכירות ושכירות. אצלי אתם עובדים ישירות מול מי שבונה את המוצר — ומקבלים מחיר הוגן בהרבה."
            visual={<FairPriceVisual />}
            delay={0.08}
          />
          <AdvantageCard
            className="md:col-span-2 lg:col-span-12"
            layout="split"
            accent="green"
            icon={<SlidersHorizontalIcon weight="duotone" className="size-7" />}
            title="שליטה מלאה בידיים שלכם"
            description={`לא צריך לרדוף אחרי מתכנת ולשלם על כל שינוי קטן. בפרויקטים מעל ${qwerControlThreshold} מקבלים את אפליקציית ${productNameNoBreak} למחשב ולטלפון לניהול שוטף.`}
            visual={<ControlSyncVisual />}
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}
