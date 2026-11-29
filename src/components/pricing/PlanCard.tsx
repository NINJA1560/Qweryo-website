import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { LiquidButton } from '@/components/ui/LiquidGlass';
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

/** Plain, honest plan card: price, who it fits, what's included, one CTA. */
export function PlanCard({ plan, highlighted, dimmed, matchLabel, onChoose }: PlanCardProps) {
  const { prefix, value } = formatPlanPrice(plan.price);
  const withControl = includesQwerControl(plan);
  const featured = Boolean(plan.tag);

  return (
    <motion.div
      id={`plan-${plan.id}`}
      animate={{ y: highlighted ? -4 : 0, opacity: dimmed ? 0.5 : 1 }}
      transition={spring}
      className="relative h-full scroll-mt-32"
    >
      <div
        className={cn(
          'flex h-full flex-col rounded-[24px] border bg-obsidian-raised p-6 transition-[border-color,box-shadow] duration-300 sm:p-7',
          highlighted
            ? 'border-brand-blue-soft/70 shadow-[0_0_0_1px_rgb(108_178_240/0.35)]'
            : featured
              ? 'border-white/20'
              : 'border-white/10',
        )}
      >
        <p className="min-h-5 text-[13px] font-medium text-brand-gold">
          {highlighted && matchLabel ? <span className="text-brand-blue-soft">מתאים ל{matchLabel}</span> : plan.tag}
        </p>

        <h3 lang="en" dir="ltr" className="mt-3 text-end font-brand text-[1.3rem] font-extrabold tracking-[-0.02em] text-white">
          {plan.name}
        </h3>

        <div className="mt-4">
          <span className="block text-[13px] text-white/50">{prefix ?? 'טווח מחיר'}</span>
          <span
            dir="ltr"
            className="mt-0.5 block text-end font-display text-[1.85rem] font-semibold leading-tight tracking-[-0.02em] text-white tabular-nums"
          >
            {value}
          </span>
        </div>

        <div className="mt-4 min-h-[1.875rem]">
          {withControl ? <QwerControlBadge note={plan.qwerControlPro ? 'Pro כלול' : 'כלול'} /> : null}
        </div>

        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <p className="text-[13px] font-semibold text-white/55">מתאים ל:</p>
          <ul className="mt-3 flex flex-col gap-2">
            {plan.fits.map((item) => (
              <li key={item} className="text-[14.5px] leading-snug text-white/80">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <p className="text-[13px] font-semibold text-brand-gold">{plan.giftsLabel}:</p>
          <ul className="mt-3 flex flex-col gap-2">
            {plan.gifts.map((gift) => (
              <li key={gift} className="text-[14px] leading-snug text-white/75">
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
      </div>
    </motion.div>
  );
}
