import { StackIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import { InquiryCard, type InquirySelection } from '@/components/pricing/InquiryCard';
import { TierCard } from '@/components/pricing/TierCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { tiers, type Tier } from '@/data/tiers';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { productNameNoBreak, qwerControlThreshold } from '@/lib/format';

export function PricingSection() {
  const scrollTo = useScrollToSection();
  const [selection, setSelection] = useState<InquirySelection>({ type: 'flagship', budget: 'over' });

  const handleSelect = (tier: Tier) => {
    setSelection(tier.preset);
    scrollTo('contact');
  };

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          eyebrowIcon={<StackIcon weight="duotone" className="size-4 text-brand-green" />}
          eyebrow="מסלולים שקופים"
          titleId="pricing-title"
          title={
            <>
              <span className="block">תמחור שקוף.</span>
              רמה בלי פשרות.
            </>
          }
          description={`בוחרים את היקף הפרויקט — ומקבלים את אותה רמת עיצוב והנדסה, במחיר הוגן ונגיש. מ־${qwerControlThreshold}, אפליקציית ${productNameNoBreak} כלולה.`}
        />

        <div className="mt-16 grid gap-6 md:mt-20 lg:grid-cols-2">
          {tiers.map((tier, index) => (
            <Reveal key={tier.id} delay={index * 0.08} className="h-full">
              <TierCard tier={tier} onSelect={handleSelect} />
            </Reveal>
          ))}
        </div>

        <div id="contact" className="mt-24 scroll-mt-24 md:mt-28">
          <Reveal>
            <InquiryCard selection={selection} onSelectionChange={setSelection} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
