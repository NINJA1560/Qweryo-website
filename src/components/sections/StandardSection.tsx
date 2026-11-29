import { DropIcon, LightningIcon, SlidersHorizontalIcon, SparkleIcon } from '@phosphor-icons/react';
import { IconCircleCheck, IconRosetteDiscount } from '@tabler/icons-react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatedNumber, AnimatedPrice } from '@/components/ui/AnimatedNumber';
import { LiquidCard } from '@/components/ui/LiquidGlass';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Switch } from '@/components/ui/Switch';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

type Accent = 'blue' | 'gold' | 'green';

const badgeTone: Record<Accent, string> = {
  blue: 'bg-brand-blue/12 text-brand-blue-deep',
  gold: 'bg-brand-gold/20 text-brand-gold-deep',
  green: 'bg-brand-green/15 text-brand-green-deep',
};

function IconBadge({ accent, children }: { accent: Accent; children: ReactNode }) {
  return (
    <span
      className={cn(
        'grid size-14 place-items-center rounded-2xl shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_0_0_1px_rgb(255_255_255/0.6)]',
        badgeTone[accent],
      )}
    >
      {children}
    </span>
  );
}

interface StandardCardProps {
  accent: Accent;
  icon: ReactNode;
  title: string;
  description: string;
  visual: ReactNode;
  className?: string;
  layout?: 'stacked' | 'split';
  delay?: number;
}

function StandardCard({
  accent,
  icon,
  title,
  description,
  visual,
  className,
  layout = 'stacked',
  delay = 0,
}: StandardCardProps) {
  return (
    <Reveal delay={delay} className={cn('h-full', className)}>
      <LiquidCard
        className={cn(
          'flex h-full flex-col gap-8',
          layout === 'split' && 'lg:flex-row lg:items-center lg:gap-12',
        )}
      >
        <div className={cn('flex flex-col', layout === 'split' && 'lg:flex-1')}>
          <IconBadge accent={accent}>{icon}</IconBadge>
          <h3 className="mt-6 font-display text-[1.45rem] font-semibold leading-snug tracking-[-0.015em] text-ink md:text-[1.6rem]">
            {title}
          </h3>
          <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/60">{description}</p>
        </div>
        <div className={cn('mt-auto', layout === 'split' && 'lg:mt-0 lg:flex-1')}>{visual}</div>
      </LiquidCard>
    </Reveal>
  );
}

/* ---------------- Card visuals ---------------- */

function GlassLayersVisual() {
  const panes = [
    { tone: 'from-brand-blue/30 to-brand-blue/5', rotate: -8, x: '-16%', y: 10, z: 1 },
    { tone: 'from-brand-gold/40 to-brand-gold/5', rotate: 2, x: '0%', y: 0, z: 2 },
    { tone: 'from-brand-green/30 to-brand-green/5', rotate: 10, x: '16%', y: 14, z: 3 },
  ];
  return (
    <div aria-hidden className="relative flex h-44 items-center justify-center">
      {panes.map((pane, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          whileInView={{ opacity: 1, y: pane.y, rotate: pane.rotate }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ ...spring, delay: 0.15 + index * 0.1 }}
          style={{ zIndex: pane.z, insetInlineStart: `calc(50% - 5.5rem + ${pane.x})` }}
          className={cn(
            'absolute top-6 h-32 w-44 rounded-[22px] border border-white/90 bg-linear-to-br shadow-[inset_0_1px_1px_rgb(255_255_255/0.95),0_18px_36px_-18px_rgb(11_13_18/0.25)]',
            pane.tone,
          )}
        >
          <div className="m-4 h-2 w-14 rounded-full bg-white/80" />
          <div className="mx-4 h-2 w-24 rounded-full bg-white/60" />
          <div className="mx-4 mt-2 h-2 w-20 rounded-full bg-white/50" />
        </motion.div>
      ))}
    </div>
  );
}

function PerformanceVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const bars = Array.from({ length: 18 });
  return (
    <div ref={ref} aria-hidden className="glass-lite rounded-2xl p-5">
      <div className="flex items-end justify-between">
        <div dir="ltr" className="font-display text-5xl font-semibold leading-none tracking-[-0.03em] text-ink">
          <AnimatedNumber value={inView ? 60 : 0} />
          <span className="ms-1 text-lg font-medium text-ink/45">fps</span>
        </div>
        <span className="rounded-full bg-brand-green/15 px-2.5 py-1 text-[12px] font-semibold text-brand-green-deep">
          נעול
        </span>
      </div>
      <div className="mt-5 flex h-12 items-end gap-1" dir="ltr">
        {bars.map((_, index) => (
          <motion.span
            key={index}
            initial={{ scaleY: 0.1 }}
            animate={inView ? { scaleY: 1 } : undefined}
            transition={{ ...spring, delay: 0.25 + index * 0.03 }}
            className="h-full flex-1 origin-bottom rounded-full bg-linear-to-t from-brand-green/70 to-brand-green/25"
          />
        ))}
      </div>
      <p className="mt-3 text-[13px] text-ink/45">16.6ms לכל פריים · מחשב, טאבלט וטלפון</p>
    </div>
  );
}

function ControlVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10%' });
  const [sale, setSale] = useState(false);
  const base = 349;
  const price = sale ? Math.round(base * 0.8) : base;

  useEffect(() => {
    if (!inView) return;
    const timer = window.setInterval(() => setSale((value) => !value), 2600);
    return () => window.clearInterval(timer);
  }, [inView]);

  return (
    <div ref={ref} className="@container" aria-label="הדגמה: שינוי באפליקציה מתעדכן באתר">
      <div className="grid gap-3 @md:grid-cols-2">
      <div className="glass-lite rounded-2xl p-4">
        <p lang="en" className="font-brand text-[12px] font-bold tracking-[-0.01em] text-ink/45">
          {brand.productName}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[15px] font-medium text-ink">
            <IconRosetteDiscount className="size-5 text-brand-gold-deep" stroke={1.5} />
            מבצע השקה
          </span>
          <Switch checked={sale} onChange={setSale} label="מבצע השקה" tone="gold" />
        </div>
      </div>
      <div className="glass-lite relative overflow-hidden rounded-2xl p-4">
        <p className="text-[12px] font-medium text-ink/45">האתר שלך · בזמן אמת</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <AnimatedPrice value={price} className="font-display text-2xl font-semibold text-ink" />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={sale ? 'sale' : 'regular'}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={spring}
              className={cn(
                'flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold',
                sale ? 'bg-brand-gold/25 text-brand-gold-deep' : 'bg-brand-green/15 text-brand-green-deep',
              )}
            >
              <IconCircleCheck className="size-3.5" stroke={2} />
              {sale ? 'מבצע פעיל' : 'עודכן'}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      </div>
    </div>
  );
}

/* ---------------- Section ---------------- */

export function StandardSection() {
  return (
    <section id="standard" aria-labelledby="standard-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrowIcon={<SparkleIcon weight="fill" className="size-4 text-brand-gold" />}
          eyebrow={
            <>
              הסטנדרט של <span lang="en" className="font-brand font-semibold">QWERYO</span>
            </>
          }
          titleId="standard-title"
          title="שלושה עקרונות. אפס פשרות."
          description="כל פרויקט נבנה מאפס סביב שלושה עקרונות שאנחנו לא מתפשרים עליהם — כדי שהאתר שלך ירגיש, ייטען ויתנהג כמו מוצר פרימיום."
        />

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-6">
          <StandardCard
            className="md:col-span-2 lg:col-span-4"
            accent="blue"
            icon={<DropIcon weight="duotone" className="size-7" />}
            title="עיצוב Liquid Glass מותאם מאפס"
            description="אפס תבניות. כל מסך מעוצב במיוחד עבור המותג שלך — שכבות זכוכית אופטיות, עומק טקטילי ומיקרו־אינטראקציות שמרגישות טבעיות לגמרי."
            visual={<GlassLayersVisual />}
          />
          <StandardCard
            className="lg:col-span-2"
            accent="green"
            icon={<LightningIcon weight="duotone" className="size-7" />}
            title="הנדסת ביצועים ומהירות קצה"
            description="ארכיטקטורת React מודרנית, טעינה מיידית ואנימציות נעולות על 60 פריימים לשנייה."
            visual={<PerformanceVisual />}
            delay={0.08}
          />
          <StandardCard
            className="lg:col-span-6"
            layout="split"
            accent="gold"
            icon={<SlidersHorizontalIcon weight="duotone" className="size-7" />}
            title="שליטה מלאה בידיים שלך"
            description="חיבור ישיר לאפליקציות ניהול מותאמות אישית. משנים מחיר, מפעילים מבצע או מפרסמים פוסט — והאתר מתעדכן מיד, בלי לחכות לאף אחד."
            visual={<ControlVisual />}
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}
