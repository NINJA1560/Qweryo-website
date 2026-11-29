import { GiftIcon } from '@phosphor-icons/react';
import { IconDeviceDesktop, IconDeviceMobile } from '@tabler/icons-react';
import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { ControllerPanel } from '@/components/simulator/ControllerPanel';
import { LivePreview } from '@/components/simulator/LivePreview';
import { useSimulator } from '@/components/simulator/useSimulator';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { brand } from '@/config/brand';
import { qwerControlThreshold } from '@/lib/format';

/** Live visitor count that breathes while the simulator is on screen. */
function useLiveVisitors(active: boolean) {
  const [visitors, setVisitors] = useState(23);
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setVisitors((value) => Math.min(48, Math.max(14, value + Math.round(Math.random() * 7) - 3)));
    }, 2800);
    return () => window.clearInterval(timer);
  }, [active]);
  return visitors;
}

export function QwerControlSection() {
  const simulatorRef = useRef<HTMLDivElement>(null);
  const inView = useInView(simulatorRef, { margin: '0px 0px -10% 0px' });
  const visitors = useLiveVisitors(inView);
  const [state, dispatch] = useSimulator(
    typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches ? 'mobile' : 'desktop',
  );

  return (
    <section id="control" aria-labelledby="control-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrowIcon={<GiftIcon weight="duotone" className="size-4 text-brand-gold-deep" />}
          eyebrow={`הטבת ${qwerControlThreshold}+`}
          titleId="control-title"
          title={
            <>
              <span lang="en" dir="ltr" className="block font-brand tracking-[-0.03em]">
                {brand.productName}.
              </span>
              האתר שלך, בשליטה מלאה.
            </>
          }
          description="אפליקציית ניהול שנבנית במיוחד עבור העסק שלך — מחירים, מבצעים, מלאי ותוכן, מכל מכשיר ובזמן אמת. נסה בעצמך:"
        />

        <Reveal className="mx-auto mt-10 max-w-4xl">
          <div className="relative overflow-hidden rounded-[26px] bg-linear-to-l from-brand-gold/25 via-white/70 to-brand-blue/15 p-px shadow-[0_20px_44px_-24px_rgb(242_202_56/0.55)]">
            <div className="flex flex-col items-center gap-5 rounded-[25px] bg-white/80 px-6 py-6 text-center md:flex-row md:gap-6 md:px-8 md:text-start">
              <span className="flex shrink-0 items-center gap-2" aria-hidden>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-blue/12 text-brand-blue-deep">
                  <IconDeviceDesktop className="size-6" stroke={1.5} />
                </span>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-green/15 text-brand-green-deep">
                  <IconDeviceMobile className="size-6" stroke={1.5} />
                </span>
              </span>
              <p className="flex-1 text-[1.08rem] font-medium leading-relaxed text-ink md:text-lg">
                <strong className="font-semibold">
                  כל לקוח שבונה אתר מעל {qwerControlThreshold} מקבל את אפליקציית{' '}
                  <span lang="en" className="whitespace-nowrap font-brand">
                    {brand.productName}
                  </span>{' '}
                  למחשב ולטלפון
                </strong>{' '}
                — מותאמת אישית לניהול האתר או החנות שלו.
              </p>
              <QwerControlBadge note="כלול" className="shrink-0" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-14 text-center text-[15px] text-ink/50">
            לחץ על הפקדים — והאתר מתעדכן מיד, בזמן אמת.
          </p>
          <div
            ref={simulatorRef}
            className="mt-6 grid items-stretch gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]"
          >
            <ControllerPanel
              state={state}
              dispatch={dispatch}
              visitors={visitors}
              className="order-2 lg:order-1"
            />
            <LivePreview state={state} visitors={visitors} className="order-1 lg:order-2" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
