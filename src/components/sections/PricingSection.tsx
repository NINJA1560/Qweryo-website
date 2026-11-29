import { GiftIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code, Globe } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { useState, type ReactNode } from 'react';
import { InquiryCard, type InquirySelection } from '@/components/pricing/InquiryCard';
import { PlanCard } from '@/components/pricing/PlanCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { plansFor, pricingModes, websiteNeeds, type Plan, type PricingMode, type WebsiteNeed } from '@/data/pricing';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { cn } from '@/lib/cn';
import { productNameNoBreak, qwerControlThreshold } from '@/lib/format';
import { spring } from '@/lib/motion';

const modeIcons: Record<PricingMode, ReactNode> = {
  websites: <Globe className="size-[18px]" strokeWidth={1.75} />,
  software: <Code className="size-[18px]" strokeWidth={1.75} />,
};

function NeedFilter({ value, onChange }: { value: WebsiteNeed | null; onChange: (need: WebsiteNeed | null) => void }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <p id="need-filter-label" className="font-display text-[1.15rem] font-semibold text-white">
        איזה אתר אתה צריך?
      </p>
      <div role="group" aria-labelledby="need-filter-label" className="flex flex-wrap justify-center gap-2">
        {websiteNeeds.map((need) => {
          const active = value === need.value;
          return (
            <button
              key={need.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? null : need.value)}
              className={cn(
                'relative rounded-full px-4 py-2.5 text-[14.5px] font-medium transition-colors duration-300',
                active
                  ? 'text-ink'
                  : 'bg-white/[0.05] text-white/70 shadow-[0_0_0_1px_rgb(255_255_255/0.1)] hover:bg-white/[0.08] hover:text-white',
              )}
            >
              {active ? (
                <motion.span
                  layoutId="need-filter-pill"
                  transition={spring}
                  className="absolute inset-0 rounded-full bg-pearl shadow-[0_0_0_1px_rgb(255_255_255/0.6),0_10px_30px_-10px_rgb(108_178_240/0.7)]"
                />
              ) : null}
              <span className="relative z-10">{need.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PricingSection() {
  const scrollTo = useScrollToSection();
  const lenis = useLenis();
  const [mode, setMode] = useState<PricingMode>('websites');
  const [need, setNeed] = useState<WebsiteNeed | null>(null);
  const [selection, setSelection] = useState<InquirySelection>({ mode: 'websites', planId: '' });

  const activeNeed = mode === 'websites' && need ? websiteNeeds.find((item) => item.value === need) : undefined;
  const highlightedPlanId = activeNeed?.planId ?? null;
  const visiblePlans = plansFor(mode);

  const handleNeed = (next: WebsiteNeed | null) => {
    setNeed(next);
    if (!next) return;
    const planId = websiteNeeds.find((item) => item.value === next)?.planId;
    window.requestAnimationFrame(() => {
      const card = planId ? document.getElementById(`plan-${planId}`) : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      if (rect.top >= 90 && rect.bottom <= window.innerHeight) return;
      if (lenis) lenis.scrollTo(card, { duration: 1.1 });
      else card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleChoose = (plan: Plan) => {
    setSelection({ mode: plan.mode, planId: plan.id });
    scrollTo('contact');
  };

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="05"
          eyebrowIcon={<GiftIcon weight="duotone" className="size-4 text-brand-gold" />}
          eyebrow="מסלולים ומתנות"
          titleId="pricing-title"
          title={
            <>
              <span className="block">מחיר הוגן.</span>
              מתנות שמגיעות כסטנדרט.
            </>
          }
          description={`בחר תחום ומסלול — כל מסלול מגיע עם הטבות שבמקומות אחרים עולות בנפרד. מ־${qwerControlThreshold}, ${productNameNoBreak} כלולה.`}
        />

        <Reveal className="mt-12 flex justify-center">
          <SegmentedControl<PricingMode>
            options={pricingModes.map((item) => ({ value: item.value, label: item.label, icon: modeIcons[item.value] }))}
            value={mode}
            onChange={(next) => {
              setMode(next);
              setNeed(null);
            }}
            layoutId="pricing-mode-pill"
            ariaLabel="בחירת תחום: בניית אתרים או פתרונות תוכנה"
            size="lg"
            className="p-1.5"
          />
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {mode === 'websites' ? (
              <div className="mt-12">
                <NeedFilter value={need} onChange={handleNeed} />
              </div>
            ) : null}

            <div
              className={cn(
                'mt-12 grid gap-5',
                mode === 'websites' ? 'md:grid-cols-2 xl:grid-cols-4' : 'mx-auto max-w-6xl lg:grid-cols-3',
              )}
            >
              {visiblePlans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  highlighted={highlightedPlanId === plan.id}
                  dimmed={highlightedPlanId !== null && highlightedPlanId !== plan.id}
                  matchLabel={activeNeed?.label}
                  onChoose={handleChoose}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-10 text-center text-[14px] text-white/50">
          המחיר הסופי נקבע לפי היקף הפרויקט — ותמיד מוסכם מראש, בשקיפות מלאה.
        </p>

        <div id="contact" className="mx-auto mt-24 max-w-6xl scroll-mt-24 md:mt-28">
          <Reveal>
            <InquiryCard selection={selection} onSelectionChange={setSelection} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
