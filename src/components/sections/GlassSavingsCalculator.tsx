import { CalculatorIcon, GiftIcon } from '@phosphor-icons/react';
import {
  IconBrandWhatsapp,
  IconDeviceMobile,
  IconLayoutDashboard,
  IconShoppingBag,
  IconWorld,
} from '@tabler/icons-react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useEffect, useId, useState, type ChangeEvent, type CSSProperties, type ReactNode } from 'react';
import { useInquiry } from '@/components/pricing/InquiryContext';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { Reveal } from '@/components/ui/Reveal';
import { brand, whatsappNumber } from '@/config/brand';
import {
  clampQuote,
  computeSavings,
  INPUT_BOUNDS,
  SAVINGS_CALCULATOR_ID,
  savingsProjectOptions,
  SLIDER,
  suggestPlan,
  type SavingsProjectType,
} from '@/data/savings';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { cn } from '@/lib/cn';
import { formatILS, formatNumber } from '@/lib/format';
import { spring } from '@/lib/motion';

const typeIcons: Record<SavingsProjectType, ReactNode> = {
  branding: <IconWorld className="size-[18px]" stroke={1.5} />,
  store: <IconShoppingBag className="size-[18px]" stroke={1.5} />,
  mobileApp: <IconDeviceMobile className="size-[18px]" stroke={1.5} />,
  system: <IconLayoutDashboard className="size-[18px]" stroke={1.5} />,
};

const RING_IDLE = '0 0 0 0px rgba(108, 178, 240, 0)';
const RING_LIT = '0 0 0 6px rgba(108, 178, 240, 0.35)';

function ResultRow({ label, children, emphasis }: { label: ReactNode; children: ReactNode; emphasis?: boolean }) {
  return (
    <div className={cn('flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1', emphasis && 'py-1')}>
      <span className={cn('shrink-0 text-[14.5px]', emphasis ? 'font-medium text-white/85' : 'text-white/60')}>{label}</span>
      {children}
    </div>
  );
}

/** Interactive savings calculator: agency quote vs. QWERYO price, live rolling numbers. */
export function GlassSavingsCalculator() {
  const id = useId().replace(/:/g, '');
  const scrollTo = useScrollToSection();
  const { setSelection } = useInquiry();
  const ring = useAnimationControls();

  const [type, setType] = useState<SavingsProjectType>('branding');
  const option = savingsProjectOptions.find((item) => item.value === type) ?? savingsProjectOptions[0];
  const [agencyPrice, setAgencyPrice] = useState(option.agencyBaseline);
  const [draft, setDraft] = useState(formatNumber(option.agencyBaseline));
  const [editing, setEditing] = useState(false);

  const result = computeSavings(agencyPrice);
  const sliderValue = Math.min(SLIDER.max, Math.max(SLIDER.min, agencyPrice));
  const fill = ((sliderValue - SLIDER.min) / (SLIDER.max - SLIDER.min)) * 100;

  useEffect(() => {
    if (!editing) setDraft(formatNumber(agencyPrice));
  }, [agencyPrice, editing]);

  const selectType = (next: SavingsProjectType) => {
    setType(next);
    const baseline = savingsProjectOptions.find((item) => item.value === next)?.agencyBaseline;
    if (baseline) setAgencyPrice(baseline);
  };

  const handleSlider = (event: ChangeEvent<HTMLInputElement>) => {
    setAgencyPrice(Number(event.target.value));
  };

  const handleDraft = (event: ChangeEvent<HTMLInputElement>) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 6);
    setDraft(digits);
    const parsed = Number(digits);
    if (parsed >= INPUT_BOUNDS.min) setAgencyPrice(Math.min(INPUT_BOUNDS.max, parsed));
  };

  const commitDraft = () => {
    setEditing(false);
    const parsed = Number(draft.replace(/\D/g, ''));
    const next = parsed ? clampQuote(parsed) : agencyPrice;
    setAgencyPrice(next);
    setDraft(formatNumber(next));
  };

  const lockPrice = () => {
    const plan = suggestPlan(option.mode, result.qweryoPrice);
    setSelection({
      mode: option.mode,
      planId: plan?.id ?? '',
      estimate: {
        projectTypeLabel: option.label,
        agencyPrice: result.agencyPrice,
        qweryoPrice: result.qweryoPrice,
        savedAmount: result.savedAmount,
      },
    });
    scrollTo('contact');
  };

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `היי ${brand.brandNameEn}, קיבלתי הצעת מחיר של ${formatILS(result.agencyPrice)} עבור ${option.label}. ` +
          `לפי המחשבון באתר המחיר אצלכם ${formatILS(result.qweryoPrice)} (חיסכון של ${formatILS(result.savedAmount)}). ` +
          'אשמח לבדיקה מיידית.',
      )}`
    : '';

  return (
    <Reveal className="relative">
      <div
        aria-hidden
        className="glow-fade pointer-events-none absolute -inset-x-10 -inset-y-14 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgb(43_136_216/0.14),transparent_55%),radial-gradient(ellipse_at_25%_70%,rgb(90_193_90/0.12),transparent_55%)]"
      />
      <motion.div animate={ring} className="rounded-[34px]" style={{ boxShadow: RING_IDLE }}>
        <LiquidSurface
          id={SAVINGS_CALCULATOR_ID}
          tabIndex={-1}
          role="region"
          aria-labelledby={`${id}-title`}
          onFocus={(event) => {
            if (event.target !== event.currentTarget) return;
            void ring.start({ boxShadow: [RING_IDLE, RING_LIT, RING_IDLE], transition: { duration: 1.6, delay: 0.5 } });
          }}
          className="scroll-mt-28 rounded-[34px] p-6 outline-none sm:p-8 md:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            {/* Controls */}
            <div>
              <span className="glass-lite inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white/80">
                <CalculatorIcon weight="duotone" className="size-4 text-brand-blue-soft" />
                מחשבון חיסכון
              </span>
              <h3
                id={`${id}-title`}
                className="mt-5 font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-white md:text-[2.1rem]"
              >
                כמה תחסוך מול השוק?
              </h3>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-white/60">
                בחר סוג פרויקט, הזז את הסליידר או הקלד את ההצעה שקיבלת — והחיסכון יתעדכן מיד.
              </p>

              <fieldset className="mt-8">
                <legend className="mb-3 text-[13px] font-medium text-white/55">סוג הפרויקט</legend>
                <div className="flex flex-wrap gap-2">
                  {savingsProjectOptions.map((item) => {
                    const active = item.value === type;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => selectType(item.value)}
                        className={cn(
                          'relative flex items-center gap-2 rounded-full px-4 py-2.5 text-[14.5px] font-medium transition-colors duration-300',
                          active
                            ? 'text-ink'
                            : 'bg-white/[0.05] text-white/70 shadow-[0_0_0_1px_rgb(255_255_255/0.1)] hover:bg-white/[0.08] hover:text-white',
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId={`${id}-type-pill`}
                            transition={spring}
                            className="absolute inset-0 rounded-full bg-pearl shadow-[0_10px_26px_-12px_rgb(255_255_255/0.5)]"
                          />
                        ) : null}
                        <span className="relative z-10 flex items-center gap-2">
                          {typeIcons[item.value]}
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8">
                <div className="mb-3 flex items-end justify-between gap-4">
                  <label htmlFor={`${id}-quote`} className="text-[13px] font-medium text-white/55">
                    הצעת המחיר שקיבלת / היקף הפרויקט
                  </label>
                  <div
                    dir="ltr"
                    className="flex h-11 w-40 items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3 shadow-[inset_0_1px_2px_rgb(0_0_0/0.35)] focus-within:border-brand-blue/60 focus-within:shadow-[0_0_0_4px_rgb(43_136_216/0.18)]"
                  >
                    <input
                      id={`${id}-quote`}
                      value={draft}
                      inputMode="numeric"
                      autoComplete="off"
                      onFocus={() => {
                        setEditing(true);
                        setDraft(String(agencyPrice));
                      }}
                      onChange={handleDraft}
                      onBlur={commitDraft}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') event.currentTarget.blur();
                      }}
                      className="w-full bg-transparent text-end text-[16px] font-semibold text-white tabular-nums outline-none"
                    />
                    <span className="text-[15px] text-white/50">₪</span>
                  </div>
                </div>
                <input
                  type="range"
                  dir="ltr"
                  min={SLIDER.min}
                  max={SLIDER.max}
                  step={SLIDER.step}
                  value={sliderValue}
                  onChange={handleSlider}
                  aria-label="היקף הפרויקט / הצעת המחיר שקיבלת"
                  aria-valuetext={formatILS(sliderValue)}
                  className="glass-range"
                  style={{ '--fill': `${fill}%` } as CSSProperties}
                />
                <div dir="ltr" className="mt-1.5 flex justify-between text-[12.5px] text-white/45 tabular-nums">
                  <span>{formatILS(SLIDER.min)}</span>
                  <span>{formatILS(SLIDER.max)}</span>
                </div>
              </div>
            </div>

            {/* Live output */}
            <div className="glass-lite flex flex-col rounded-[28px] p-6 md:p-7">
              <p className="sr-only" aria-live="polite">
                {`מחיר בסוכנות ${formatILS(result.agencyPrice)}, מחיר QWERYO ${formatILS(result.qweryoPrice)}, חיסכון ${formatILS(result.savedAmount)}.`}
              </p>
              <div aria-hidden className="space-y-4">
                <ResultRow label="מחיר ממוצע בסוכנות בישראל">
                  <span className="relative text-[1.15rem] text-white/45">
                    <AnimatedNumber value={result.agencyPrice} suffix=" ₪" />
                    <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-white/45" />
                  </span>
                </ResultRow>
                <ResultRow
                  emphasis
                  label={
                    <>
                      מחיר <span lang="en" className="font-brand font-semibold">QWERYO</span> (חיסכון של{' '}
                      <span className="tabular-nums">{result.savingsPercent}%</span>)
                    </>
                  }
                >
                  <AnimatedNumber
                    value={result.qweryoPrice}
                    suffix=" ₪"
                    className="font-display text-[2rem] font-bold text-white drop-shadow-[0_0_24px_rgb(108_178_240/0.35)] md:text-[2.3rem]"
                  />
                </ResultRow>
                <div className="rounded-2xl bg-brand-green/10 px-4 py-3 shadow-[0_0_0_1px_rgb(90_193_90/0.22)]">
                  <ResultRow label={<span className="font-semibold text-brand-green">החיסכון שלך בכיס</span>}>
                    <AnimatedNumber
                      value={result.savedAmount}
                      suffix=" ₪"
                      className="font-display text-[1.6rem] font-bold text-brand-green"
                    />
                  </ResultRow>
                </div>
              </div>

              <div className="mt-5 min-h-[3.25rem]">
                <AnimatePresence mode="wait" initial={false}>
                  {result.includesQwerControl ? (
                    <motion.p
                      key="gift"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={spring}
                      className="flex items-center gap-2.5 rounded-2xl bg-linear-to-l from-brand-gold/20 to-brand-green/15 px-4 py-3 text-[14.5px] font-semibold text-white shadow-[0_0_0_1px_rgb(242_202_56/0.35),0_12px_36px_-14px_rgb(242_202_56/0.55)]"
                    >
                      <GiftIcon weight="duotone" className="size-5 shrink-0 text-brand-gold" />
                      <span>
                        כולל אפליקציית{' '}
                        <span lang="en" className="whitespace-nowrap font-brand">
                          {brand.productName}
                        </span>{' '}
                        למחשב ולטלפון בחינם!
                      </span>
                    </motion.p>
                  ) : (
                    <motion.p
                      key="base"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={spring}
                      className="flex items-center gap-2.5 rounded-2xl bg-brand-blue/15 px-4 py-3 text-[14.5px] font-semibold text-white shadow-[0_0_0_1px_rgb(43_136_216/0.35)]"
                    >
                      <ShieldCheck className="size-5 shrink-0 text-brand-blue-soft" strokeWidth={1.75} />
                      כולל חיבור דומיין, SEO טכני מלא ומהירות קצה!
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
                <LiquidButton size="lg" onClick={lockPrice} className="w-full">
                  נעל את המחיר הזה
                  <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/liquid-btn:-translate-x-1" />
                </LiquidButton>
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-surface flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium text-white transition-colors hover:bg-white/[0.1]"
                  >
                    <IconBrandWhatsapp className="size-5 text-brand-green" stroke={1.75} />
                    שלח לוואטסאפ לבדיקה מיידית
                  </a>
                ) : null}
              </div>

              <p className="mt-4 text-[12.5px] leading-relaxed text-white/45">
                * הערכה להמחשה בלבד. המחיר הסופי נקבע לפי היקף הפרויקט ומוסכם מראש, בשקיפות מלאה.
              </p>
            </div>
          </div>
        </LiquidSurface>
      </motion.div>
    </Reveal>
  );
}
