import { GiftIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { formatPlanPrice, includesQwerControl, type Plan } from '@/data/pricing';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

export interface PlanCardProps {
  plan: Plan;
  /** Matched by the "איזה אתר אתה צריך?" filter. */
  highlighted: boolean;
  /** Another card is highlighted — step back visually. */
  dimmed: boolean;
  matchLabel?: string;
  onChoose: (plan: Plan) => void;
}

/** Comparison card: price, who it fits, included gifts and a "choose plan" CTA. */
export function PlanCard({ plan, highlighted, dimmed, matchLabel, onChoose }: PlanCardProps) {
  const { prefix, value } = formatPlanPrice(plan.price);
  const withControl = includesQwerControl(plan);
  const featured = Boolean(plan.tag);

  return (
    <motion.div
      id={`plan-${plan.id}`}
      animate={{ y: highlighted ? -6 : 0, scale: highlighted ? 1.015 : 1, opacity: dimmed ? 0.5 : 1 }}
      transition={spring}
      className="relative h-full scroll-mt-32"
    >
      {/* Active luminous glow when matched by the filter */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: highlighted ? 1 : 0 }}
        transition={{ duration: 0.45 }}
        className="glow-fade pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(circle_at_50%_40%,rgb(43_136_216/0.5),rgb(90_193_90/0.28)_40%,rgb(242_202_56/0.18)_60%,transparent_75%)]"
      />

      <LiquidSurface
        blur={false}
        className={cn(
          'flex h-full flex-col rounded-[28px] bg-white/[0.05] p-6 transition-shadow duration-500 sm:p-7',
          (featured || highlighted) && 'liquid-rim-brand',
          highlighted && 'shadow-[inset_0_1px_1px_rgb(255_255_255/0.3),0_0_0_1px_rgb(108_178_240/0.35),0_30px_70px_-24px_rgb(43_136_216/0.55)]',
        )}
      >
        <div className="flex min-h-7 flex-wrap items-center gap-2">
          {plan.tag ? (
            <span className="rounded-full bg-brand-gold/15 px-2.5 py-1 text-[12px] font-semibold text-brand-gold">
              {plan.tag}
            </span>
          ) : null}
          <AnimatePresence initial={false}>
            {highlighted && matchLabel ? (
              <motion.span
                key="match"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={spring}
                className="flex items-center gap-1 rounded-full bg-brand-blue/20 px-2.5 py-1 text-[12px] font-semibold text-brand-blue-soft"
              >
                <Check className="size-3.5" strokeWidth={3} />
                מתאים ל{matchLabel}
              </motion.span>
            ) : null}
          </AnimatePresence>
        </div>

        <h3 lang="en" dir="ltr" className="mt-4 text-end font-brand text-[1.3rem] font-extrabold tracking-[-0.02em] text-white">
          {plan.name}
        </h3>

        <div className="mt-4">
          <span className="block text-[13px] font-medium text-white/55">{prefix ?? 'טווח מחיר'}</span>
          <span
            dir="ltr"
            className="mt-0.5 block text-end font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.02em] text-white tabular-nums"
          >
            {value}
          </span>
        </div>

        <div className="mt-4 min-h-[1.875rem]">
          {withControl ? <QwerControlBadge note={plan.qwerControlPro ? 'Pro כלול' : 'כלול'} /> : null}
        </div>

        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <p className="text-[13px] font-semibold text-white/55">מתאים ל:</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {plan.fits.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-white/80">
                <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand-blue-soft" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-lite mt-6 rounded-2xl p-4 shadow-[inset_0_1px_1px_rgb(255_255_255/0.14),0_0_0_1px_rgb(242_202_56/0.14)]">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-brand-gold">
            <GiftIcon weight="duotone" className="size-4" />
            {plan.giftsLabel}
          </p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {plan.gifts.map((gift) => (
              <li key={gift} className="flex items-start gap-2.5 text-[14px] leading-snug text-white/80">
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand-gold/20 text-brand-gold">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
                {gift}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-7">
          <LiquidButton
            size="lg"
            variant={featured || highlighted ? 'primary' : 'glass'}
            onClick={() => onChoose(plan)}
            className="w-full"
          >
            בחר מסלול זה
            <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/liquid-btn:-translate-x-1" />
          </LiquidButton>
        </div>
      </LiquidSurface>
    </motion.div>
  );
}
