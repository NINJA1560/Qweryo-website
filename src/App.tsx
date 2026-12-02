import { MotionConfig, useReducedMotion } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import { Toaster } from 'sonner';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { MechanicalGridCanvas } from '@/components/mechanical/MechanicalGridCanvas';
import { AdvantageSection } from '@/components/sections/AdvantageSection';
import { InquiryProvider } from '@/components/pricing/InquiryContext';
import { ContactSection } from '@/components/sections/ContactSection';
import { FounderSection } from '@/components/sections/FounderSection';
import { Hero } from '@/components/sections/Hero';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { QwerControlSection } from '@/components/sections/QwerControlSection';
import { SavingsSection } from '@/components/sections/SavingsSection';
import { spring } from '@/lib/motion';

export default function App() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <ReactLenis root options={{ lerp: 0.1, smoothWheel: !reducedMotion, anchors: false }} />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-pearl px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:start-3"
      >
        דלג לתוכן הראשי
      </a>
      <div className="relative min-h-dvh overflow-x-clip">
        <MechanicalGridCanvas />
        <SiteHeader />
        <InquiryProvider>
          <main id="main" className="relative z-10">
            <Hero />
            <AdvantageSection />
            <QwerControlSection />
            <PortfolioSection />
            <FounderSection />
            <SavingsSection />
            <ContactSection />
          </main>
        </InquiryProvider>
        <SiteFooter />
      </div>
      <Toaster
        position="top-center"
        dir="rtl"
        theme="dark"
        offset={{ top: 96 }}
        mobileOffset={{ top: 92 }}
        gap={10}
        visibleToasts={3}
      />
    </MotionConfig>
  );
}
