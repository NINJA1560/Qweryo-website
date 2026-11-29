import { IconLock, IconSearch } from '@tabler/icons-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { QweryoEmblem } from '@/components/brand/QweryoLogo';
import { ScaledViewport } from '@/components/simulator/ScaledViewport';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { LiquidSurface } from '@/components/ui/LiquidGlass';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { brand } from '@/config/brand';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/cn';
import { BrandingSite, ContentSite, StoreSite } from './MiniSites';

type ShowcaseTab = 'store' | 'branding' | 'content';

const tabs = [
  { value: 'store', label: 'חנות אונליין', short: 'חנות', domain: 'your-store.co.il' },
  { value: 'branding', label: 'אתר תדמית', short: 'תדמית', domain: 'your-business.co.il' },
  { value: 'content', label: 'בלוג ותוכן', short: 'תוכן', domain: 'your-blog.co.il' },
] as const;

const DESIGN = { width: 1040, height: 600 } as const;
const AUTOPLAY_MS = 4800;

function FloatingChip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'liquid-surface liquid-blur pointer-events-none hidden items-center gap-3 rounded-2xl bg-[rgb(14_18_26/0.55)] px-4 py-3 md:flex',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Floating Liquid Glass browser with live client-site mockups.
 * Depth: scroll-linked tilt (useScroll + useTransform) plus pointer / touch tilt.
 */
export function BrowserShowcase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const isSmall = useMediaQuery('(max-width: 639px)');
  const inView = useInView(wrapperRef, { margin: '-15% 0px -15% 0px' });
  const [tab, setTab] = useState<ShowcaseTab>('store');
  const [autoplay, setAutoplay] = useState(true);

  // Scroll-linked depth: tilted back as it enters, settles flat at mid-screen.
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ['start end', 'center center'] });
  const scrollTilt = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 0 : 18, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 1 : 0.92, 1]);
  const chipNear = useTransform(scrollYProgress, [0, 1], [70, -10]);
  const chipFar = useTransform(scrollYProgress, [0, 1], [30, 0]);

  // Pointer / touch tilt, spring-smoothed.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 20 });
  const rotateX = useTransform([scrollTilt, smoothY], ([tilt, y]: number[]) => tilt + y);
  const rotateY = smoothX;

  useEffect(() => {
    if (!autoplay || !inView || reducedMotion) return;
    const timer = window.setInterval(() => {
      setTab((current) => {
        const index = tabs.findIndex((item) => item.value === current);
        return tabs[(index + 1) % tabs.length].value;
      });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoplay, inView, reducedMotion]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x * 7);
    pointerY.set(-y * 5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const active = tabs.find((item) => item.value === tab) ?? tabs[0];
  const options = tabs.map((item) => ({ value: item.value, label: isSmall ? item.short : item.label }));

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative [perspective:1800px]"
    >
      {/* Refractive brand caustics pooled behind the glass */}
      <div
        aria-hidden
        className="glow-fade pointer-events-none absolute -inset-x-16 -inset-y-24 -z-10 bg-[radial-gradient(ellipse_at_22%_30%,rgb(43_136_216/0.16),transparent_55%),radial-gradient(ellipse_at_80%_25%,rgb(242_202_56/0.11),transparent_50%),radial-gradient(ellipse_at_55%_95%,rgb(90_193_90/0.13),transparent_55%)]"
      />

      <motion.div style={{ rotateX, rotateY, scale }} className="origin-bottom will-change-transform">
        <LiquidSurface className="rounded-[26px] p-2 sm:rounded-[30px] sm:p-2.5">
          <div className="flex items-center gap-3 px-2 pt-1 pb-2.5 sm:px-3">
            <span className="hidden gap-1.5 sm:flex" dir="ltr" aria-hidden>
              <span className="size-3 rounded-full bg-white/[0.16]" />
              <span className="size-3 rounded-full bg-white/[0.16]" />
              <span className="size-3 rounded-full bg-white/[0.16]" />
            </span>
            <SegmentedControl<ShowcaseTab>
              options={options}
              value={tab}
              onChange={(value) => {
                setTab(value);
                setAutoplay(false);
              }}
              layoutId="showcase-tab-pill"
              ariaLabel="סוג האתר בתצוגה"
              size="sm"
              className="mx-auto"
            />
            <span
              dir="ltr"
              className="hidden w-[11.5rem] shrink-0 items-center gap-1.5 truncate rounded-full bg-white/[0.06] px-3 py-1.5 text-[12px] text-white/55 lg:flex"
            >
              <IconLock className="size-3 shrink-0" stroke={2} />
              <span className="truncate">{active.domain}</span>
            </span>
          </div>

          <div
            aria-hidden
            className="overflow-hidden rounded-[18px] bg-obsidian-raised shadow-[0_0_0_1px_rgb(255_255_255/0.07)] sm:rounded-[22px]"
          >
            <ScaledViewport width={DESIGN.width} height={DESIGN.height}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 14, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  {tab === 'store' ? <StoreSite /> : tab === 'branding' ? <BrandingSite /> : <ContentSite />}
                </motion.div>
              </AnimatePresence>
            </ScaledViewport>
          </div>
        </LiquidSurface>
      </motion.div>

      <motion.div style={{ y: chipNear }} className="absolute -top-6 -start-4 z-20 lg:-start-10">
        <FloatingChip>
          <span className="relative grid size-10 place-items-center">
            <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="20" cy="20" r="16" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="3.5" />
              <circle cx="20" cy="20" r="16" fill="none" stroke="#5AC15A" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <span className="font-brand text-[11px] font-bold text-white">
              <AnimatedNumber value={inView ? 100 : 0} />
            </span>
          </span>
          <span>
            <span className="block text-[13px] font-semibold text-white">ביצועי קצה</span>
            <span className="block text-[12px] text-white/55">טעינה מיידית</span>
          </span>
        </FloatingChip>
      </motion.div>

      <motion.div style={{ y: chipFar }} className="absolute top-1/3 -end-4 z-20 lg:-end-12">
        <FloatingChip>
          <span className="grid size-9 place-items-center rounded-xl bg-brand-blue/20 text-brand-blue-soft">
            <IconSearch className="size-5" stroke={1.5} />
          </span>
          <span>
            <span className="block text-[13px] font-semibold text-white">SEO מובנה</span>
            <span className="block text-[12px] text-white/55">מוכן לגוגל מהיום הראשון</span>
          </span>
        </FloatingChip>
      </motion.div>

      <motion.div style={{ y: chipNear }} className="absolute -bottom-7 start-[12%] z-20">
        <FloatingChip>
          <QweryoEmblem size={26} />
          <span>
            <span lang="en" className="block font-brand text-[13px] font-bold text-white">
              {brand.productName}
            </span>
            <span className="flex items-center gap-1.5 text-[12px] text-white/55">
              <span className="relative flex size-1.5">
                <span className="live-ping absolute inline-flex size-full rounded-full bg-brand-green" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand-green" />
              </span>
              מחובר לאתר
            </span>
          </span>
        </FloatingChip>
      </motion.div>
    </div>
  );
}
