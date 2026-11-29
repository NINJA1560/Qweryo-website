import { motion, useScroll } from 'framer-motion';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Balancer from 'react-wrap-balancer';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { LiquidButton } from '@/components/ui/LiquidGlass';
import { brand } from '@/config/brand';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { softSpring } from '@/lib/motion';
import { HeroVisual } from './HeroVisual';

const metrics = [
  { value: 60, suffix: 'fps', label: 'אנימציות נעולות' },
  { value: 0, suffix: '', label: 'תבניות מוכנות' },
  { value: 100, suffix: '%', label: 'קוד בהתאמה אישית' },
] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { ...softSpring, delay },
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTo = useScrollToSection();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const [countersLive, setCountersLive] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setCountersLive(true), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative overflow-x-clip pt-32 pb-20 sm:pt-40 md:pb-28 lg:pt-44"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        <div className="text-center lg:text-start">
          <motion.span
            {...rise(0.2)}
            className="glass-lite inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink/70"
          >
            <span className="relative flex size-2">
              <span className="live-ping absolute inline-flex size-full rounded-full bg-brand-green" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-green" />
            </span>
            סטודיו להנדסת אתרים ועיצוב UI/UX
          </motion.span>

          <motion.h1
            id="hero-title"
            {...rise(0.3)}
            className="mt-7 font-display text-[2.7rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.35rem]"
          >
            <Balancer>
              אתרים ברמת קצה.{' '}
              <span className="mx-auto block w-fit bg-linear-to-l from-brand-blue-deep via-brand-blue to-brand-green-deep bg-clip-text pb-1 text-transparent lg:mx-0">
                עיצוב שמרגיש כמו העתיד.
              </span>
            </Balancer>
          </motion.h1>

          <motion.p
            {...rise(0.42)}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/60 md:text-xl lg:mx-0"
          >
            <Balancer>
              אנחנו מתכננים, מעצבים ומהנדסים אתרים וחנויות בהתאמה אישית מלאה — מהירים, מדויקים
              ועוצרי נשימה בכל מסך.
            </Balancer>
          </motion.p>

          <motion.p
            {...rise(0.5)}
            className="mt-4 font-display text-lg font-medium text-brand-blue-deep md:text-xl"
          >
            {brand.slogan}
          </motion.p>

          <motion.div
            {...rise(0.6)}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <LiquidButton size="lg" onClick={() => scrollTo('contact')} className="w-full sm:w-auto">
              התחל פרויקט
              <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/liquid-btn:-translate-x-1" />
            </LiquidButton>
            <LiquidButton
              size="lg"
              variant="glass"
              onClick={() => scrollTo('control')}
              className="w-full sm:w-auto"
            >
              <span>
                גלה את{' '}
                <span lang="en" className="whitespace-nowrap font-brand font-semibold tracking-[-0.01em]">
                  QWER Control
                </span>
              </span>
            </LiquidButton>
          </motion.div>

          <motion.dl
            {...rise(0.72)}
            className="mx-auto mt-12 grid max-w-md grid-cols-3 gap-4 lg:mx-0"
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="text-center lg:text-start">
                <dt className="sr-only">{metric.label}</dt>
                <dd className="font-display text-2xl font-semibold text-ink md:text-[1.75rem]">
                  <AnimatedNumber value={countersLive ? metric.value : 0} suffix={metric.suffix} />
                </dd>
                <dd className="mt-1 text-[13px] leading-snug text-ink/50">{metric.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <HeroVisual progress={scrollYProgress} />
      </div>

      <motion.button
        type="button"
        onClick={() => scrollTo('standard')}
        aria-label="גלילה לסעיף הבא"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-ink/35 transition-colors hover:text-ink/70 lg:block"
      >
        <ChevronDown className="size-6" />
      </motion.button>
    </section>
  );
}
