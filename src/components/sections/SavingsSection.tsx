import { GlassSavingsCalculator } from './GlassSavingsCalculator';
import { QuoteBreakerBanner } from './QuoteBreakerBanner';

/** Quote-breaker banner + savings calculator, right before the pricing plans. */
export function SavingsSection() {
  return (
    <section id="savings" aria-label="שבירת הצעות מחיר ומחשבון חיסכון" className="relative pt-28 pb-4 md:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:gap-12">
        <QuoteBreakerBanner />
        <GlassSavingsCalculator />
      </div>
    </section>
  );
}
