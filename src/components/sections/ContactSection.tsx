import { InquiryCard } from '@/components/pricing/InquiryCard';
import { Reveal } from '@/components/ui/Reveal';

/** Direct line to Avraham — the inquiry form every CTA on the site scrolls to. */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 pt-20 pb-28 md:pt-28 md:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <InquiryCard />
        </Reveal>
      </div>
    </section>
  );
}
