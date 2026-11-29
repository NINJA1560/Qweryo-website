import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import Balancer from 'react-wrap-balancer';
import { QweryoEmblem } from '@/components/brand/QweryoLogo';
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

const promises = [
  'מחיר הוגן ושקוף',
  'עבודה ישירה מול המפתח',
  `QWER Control מ־${qwerControlThreshold}`,
] as const;

export function Hero() {
  const scrollTo = useScrollToSection();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-36 pb-28 sm:pt-44 md:pb-36">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.span
          {...rise(0.2)}
          className="glass-lite inline-flex items-center gap-2.5 rounded-full py-1.5 ps-2 pe-4 text-[13px] font-medium text-white/80"
        >
          <QweryoEmblem size={20} />
          <span lang="en" dir="ltr" className="font-brand font-bold tracking-[-0.01em] text-white">
            {brand.brandNameEn}
          </span>
          <span aria-hidden className="text-white/30">
            ·
          </span>
          <span>{brand.slogan}</span>
        </motion.span>

        <motion.h1
          id="hero-title"
          {...rise(0.3)}
          className="mt-8 font-display text-[2.55rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.2rem]"
        >
          <Balancer>הסטנדרט הגבוה בישראל לבניית אתרים.</Balancer>
          <span className="mx-auto mt-1 block w-fit bg-linear-to-l from-brand-blue-soft via-brand-green to-brand-gold bg-clip-text pb-1.5 text-transparent">
            במחיר הוגן ונגיש.
          </span>
        </motion.h1>

        <motion.p
          {...rise(0.42)}
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl"
        >
          <Balancer>
            בניית אתרים ופתרונות תוכנה בהתאמה מלאה לחזון שלך — מהירים במיוחד, בחוויית UI/UX ברמה עולמית
            ובלי התמחור המנופח של משרדים מסורתיים.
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
