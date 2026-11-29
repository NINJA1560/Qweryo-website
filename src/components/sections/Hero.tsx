import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import Balancer from 'react-wrap-balancer';
import { BrowserShowcase } from '@/components/showcase/BrowserShowcase';
import { LiquidButton } from '@/components/ui/LiquidGlass';
import { brand } from '@/config/brand';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { qwerControlThreshold } from '@/lib/format';
import { softSpring } from '@/lib/motion';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { ...softSpring, delay },
});

const promises = ['מחיר הוגן ושקוף', 'מדברים ישירות איתי', `QWER Control מ־${qwerControlThreshold}`] as const;

export function Hero() {
  const scrollTo = useScrollToSection();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-36 pb-28 sm:pt-44 md:pb-36">
      {/* Hero stage light — the only ambient brand glow on the page (10–14%). */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1150px] overflow-hidden">
        <div className="absolute -top-[28vmax] -end-[14vmax] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgb(43_136_216/0.14),transparent_62%)]" />
        <div className="absolute top-[22%] -start-[30vmax] size-[60vmax] rounded-full bg-[radial-gradient(circle,rgb(242_202_56/0.1),transparent_62%)]" />
        <div className="absolute top-[52%] end-[8%] size-[50vmax] rounded-full bg-[radial-gradient(circle,rgb(90_193_90/0.1),transparent_62%)]" />
        <div className="film-grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-b from-transparent to-obsidian" />
      </div>

      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.span
          {...rise(0.2)}
          className="glass-lite inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[13.5px] font-medium text-white/85"
        >
          <span className="relative flex size-2">
            <span className="live-ping absolute inline-flex size-full rounded-full bg-brand-green" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-green" />
          </span>
          זמין לפרויקטים חדשים · מענה ישיר מאברהם
        </motion.span>

        <motion.h1
          id="hero-title"
          {...rise(0.3)}
          className="mt-8 font-display text-[2.45rem] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[3.6rem] lg:text-[4.1rem]"
        >
          <Balancer>אתרים ואפליקציות ברמה של חברות הייטק.</Balancer>
          <span className="mt-2 block text-white/50">
            <Balancer>בלי לשלם על משרדים מנופחים.</Balancer>
          </span>
        </motion.h1>

        <motion.p
          {...rise(0.42)}
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl"
        >
          <Balancer>
            אתם מדברים ישירות איתי, מקבלים עיצוב ופיתוח מאפס בדיוק לפי הטעם שלכם, וחוסכים{' '}
            <span dir="ltr" className="whitespace-nowrap tabular-nums text-white">
              20%–30%
            </span>{' '}
            מול המחירים של סוכנויות גדולות.
          </Balancer>
        </motion.p>

        <motion.div
          {...rise(0.54)}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <LiquidButton size="lg" onClick={() => scrollTo('contact')} className="w-full sm:w-auto">
            התחל פרויקט
            <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/liquid-btn:-translate-x-1" />
          </LiquidButton>
          <LiquidButton size="lg" variant="glass" onClick={() => scrollTo('control')} className="w-full sm:w-auto">
            <span>
              התנסה ב־
              <span lang="en" className="whitespace-nowrap font-brand font-semibold tracking-[-0.01em]">
                {brand.productName}
              </span>
            </span>
          </LiquidButton>
        </motion.div>

        <motion.ul
          {...rise(0.66)}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-white/55"
        >
          {promises.map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <Check className="size-4 text-brand-green" strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.75 }}
        className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 md:mt-24"
      >
        <BrowserShowcase />
      </motion.div>
    </section>
  );
}
