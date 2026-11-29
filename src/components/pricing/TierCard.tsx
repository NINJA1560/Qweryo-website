import { CrownIcon } from '@phosphor-icons/react';
import { ArrowLeft, Check } from 'lucide-react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { LiquidButton, LiquidCard } from '@/components/ui/LiquidGlass';
import type { Tier } from '@/data/tiers';
import { cn } from '@/lib/cn';

export function TierCard({ tier, onSelect }: { tier: Tier; onSelect: (tier: Tier) => void }) {
  const { featured } = tier;
  return (
    <div className="relative h-full">
      {featured ? (
        <div
          aria-hidden
          className="glow-fade absolute -inset-x-6 -bottom-12 top-4 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(43_136_216/0.16),rgb(242_202_56/0.08)_40%,rgb(90_193_90/0.08)_55%,transparent_72%)]"
        />
      ) : null}
      <LiquidCard
        className={cn(
          'flex h-full flex-col',
          featured && 'liquid-rim-brand bg-white/[0.08]',
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-[1.6rem] font-semibold tracking-[-0.015em] text-white">{tier.name}</h3>
            <p className="mt-2 text-[15.5px] leading-relaxed text-white/60">{tier.tagline}</p>
          </div>
          {featured ? (
            <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-brand-gold/15 px-3 py-1.5 text-[12.5px] font-semibold text-brand-gold">
              <CrownIcon weight="fill" className="size-3.5" />
              המומלץ
            </span>
          ) : null}
        </div>

        <div className="mt-8 border-y border-white/[0.08] py-6">
          <p
            className={cn(
              'font-display font-semibold tracking-[-0.02em] text-white',
              featured ? 'text-[2.4rem] leading-none' : 'text-[1.9rem] leading-tight',
            )}
          >
            {tier.priceLabel}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {featured ? <QwerControlBadge note="למחשב ולטלפון" /> : null}
            {!featured ? <span className="text-[14px] text-white/55">{tier.priceNote}</span> : null}
          </div>
        </div>

        <ul className="mt-7 flex flex-col gap-3.5">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-[15.5px] leading-snug text-white/75">
              <span
                className={cn(
                  'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full',
                  featured ? 'bg-brand-green/18 text-brand-green' : 'bg-brand-blue/20 text-brand-blue-soft',
                )}
              >
                <Check className="size-3" strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-9">
          <LiquidButton
            size="lg"
            variant={featured ? 'primary' : 'glass'}
            onClick={() => onSelect(tier)}
            className="w-full"
          >
            {tier.cta}
            <ArrowLeft className="size-[18px]" />
          </LiquidButton>
        </div>
      </LiquidCard>
    </div>
  );
}
