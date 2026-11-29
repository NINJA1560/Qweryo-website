import { ShieldCheckIcon } from '@phosphor-icons/react';
import { ArrowLeft } from 'lucide-react';
import Balancer from 'react-wrap-balancer';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { Reveal } from '@/components/ui/Reveal';
import { BANNER_MARKET_QUOTE, computeSavings, SAVINGS_CALCULATOR_ID } from '@/data/savings';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { formatILS, productNameNoBreak } from '@/lib/format';

/** Executive quote-breaker: bring a competitor's quote, get 20–30% off. */
export function QuoteBreakerBanner() {
  const scrollTo = useScrollToSection();
  const example = computeSavings(BANNER_MARKET_QUOTE);

  const goToCalculator = () => {
    scrollTo(SAVINGS_CALCULATOR_ID);
    document.getElementById(SAVINGS_CALCULATOR_ID)?.focus({ preventScroll: true });
  };

  return (
    <Reveal className="relative">
      {/* Soft ambient caustics behind the glass — Solar Gold + Emerald at ~12% */}
      <div
        aria-hidden
        className="glow-fade pointer-events-none absolute -inset-x-10 -inset-y-14 -z-10 bg-[radial-gradient(ellipse_at_80%_40%,rgb(242_202_56/0.12),transparent_55%),radial-gradient(ellipse_at_25%_60%,rgb(90_193_90/0.12),transparent_55%)]"
      />

      <LiquidSurface
        aria-labelledby="quote-breaker-title"
        role="region"
        className="rounded-3xl p-6 sm:p-8 lg:p-10"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] lg:gap-10">
          {/* Right zone — message */}
          <div>
            <span className="glass-lite inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white/85">
              <ShieldCheckIcon weight="duotone" className="size-[18px] text-brand-green" />
              התחייבות למחיר המשתלם בישראל
            </span>
            <h2
              id="quote-breaker-title"
              className="mt-5 font-display text-[1.7rem] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[2rem]"
            >
              <Balancer>
                קיבלת הצעת מחיר מחברה אחרת? תביא אותה לכאן ונוריד לך{' '}
                <span dir="ltr" className="whitespace-nowrap text-brand-gold tabular-nums">
                  20%–30%
                </span>
                .
              </Balancer>
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-white/60">
              בלי עמלות תיווך ובלי לשלם על משרדים מנופחים — שלח לנו הצעה קיימת לאתר או אפליקציה ותקבל מוצר מתקדם
              ומהיר יותר בפחות כסף.
            </p>
          </div>

          {/* Center zone — recessed live market comparison capsule */}
          <div className="rounded-[26px] border border-white/[0.06] bg-black/35 p-5 shadow-[inset_0_2px_14px_rgb(0_0_0/0.65),inset_0_-1px_0_rgb(255_255_255/0.06)]">
            <dl className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[14px] text-white/60">הצעה ממוצעת בשוק:</dt>
                <dd dir="ltr" className="text-[1.05rem] text-white/45 tabular-nums line-through">
                  {formatILS(example.agencyPrice)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[14px] font-medium text-white/85">הצעת QWERYO:</dt>
                <dd dir="ltr" className="text-xl font-bold text-brand-green tabular-nums">
                  {formatILS(example.qweryoPrice)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 rounded-full bg-brand-green/15 px-3 py-1.5 text-center text-[12.5px] font-semibold text-brand-green shadow-[0_0_0_1px_rgb(90_193_90/0.25)]">
              חיסכון של <span className="tabular-nums">{example.savingsPercent}%</span>
              {example.includesQwerControl ? <> + {productNameNoBreak} מתנה</> : null}
            </p>
          </div>

          {/* Left zone — CTA */}
          <div className="flex lg:justify-end">
            <LiquidButton size="lg" onClick={goToCalculator} className="w-full lg:w-auto">
              בדוק כמה תחסוך
              <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/liquid-btn:-translate-x-1" />
            </LiquidButton>
          </div>
        </div>
      </LiquidSurface>
    </Reveal>
  );
}
