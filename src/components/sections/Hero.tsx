import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Balancer from 'react-wrap-balancer';
import { FounderAvatar } from '@/components/founder/FounderAvatar';
import { RealWorkStack } from '@/components/showcase/RealWorkStack';
import { HandUnderline } from '@/components/ui/HandDrawn';
import { LiquidButton, LiquidGlassSurface } from '@/components/ui/LiquidGlass';
import { brand } from '@/config/brand';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { qwerControlThreshold } from '@/lib/format';

const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.7, ease: 'easeOut' as const, delay },
});

export function Hero() {
  const scrollTo = useScrollToSection();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-32 pb-24 sm:pt-40 md:pb-32">
      {/* Hero stage light — the only ambient brand glow on the page (10–14%). It fades out through a
          mask instead of an obsidian overlay, so the page grid behind it stays visible. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1000px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
      >
        <div className="absolute -top-[28vmax] -end-[14vmax] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgb(43_136_216/0.12),transparent_62%)]" />
        <div className="absolute top-[30%] -start-[30vmax] size-[60vmax] rounded-full bg-[radial-gradient(circle,rgb(242_202_56/0.08),transparent_62%)]" />
        <div className="film-grain absolute inset-0" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.22fr_0.78fr] lg:gap-0">
        {/* The page grid keeps waking under this panel ('global' zone) and shows through, refracted by the glass. */}
        <LiquidGlassSurface
          {...fade(0.05)}
          zone="global"
          className="liquid-touch-solid rounded-[32px] p-6 sm:rounded-[40px] sm:p-10 lg:pe-[4.25rem]"
        >
          {/* A person, not a badge: his face, his name, and whether he's taking work. */}
          <motion.div {...fade(0.1)} className="flex items-center gap-3.5">
            <FounderAvatar size={48} online decorative loading="eager" />
            <p className="text-[14.5px] leading-snug text-white/55">
              <span className="block font-medium text-white">{brand.founder.nameHe}, מפתח ומעצב</span>
              זמין לפרויקטים חדשים
            </p>
          </motion.div>

          <motion.h1
            id="hero-title"
            {...fade(0.2)}
            className="mt-9 font-display text-[2.35rem] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[3rem] lg:text-[3.35rem]"
          >
            <Balancer>
              אתרים ואפליקציות ברמה של{' '}
              <span className="relative inline-block whitespace-nowrap">
                חברות הייטק
                <HandUnderline className="text-brand-gold" />
              </span>
              .
            </Balancer>
            <span className="mt-3 block text-[0.78em] leading-[1.2] text-white/50">בלי לשלם על משרדים מנופחים.</span>
          </motion.h1>

          <motion.p {...fade(0.3)} className="mt-7 max-w-xl text-lg leading-relaxed text-white/65 md:text-xl">
            אתם מדברים ישירות איתי, מקבלים עיצוב ופיתוח מאפס בדיוק לפי הטעם שלכם, וחוסכים{' '}
            <span dir="ltr" className="whitespace-nowrap tabular-nums text-white">
              20%–30%
            </span>{' '}
            מול המחירים של סוכנויות גדולות.
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-10 flex flex-col gap-3 sm:flex-row">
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

          <motion.p {...fade(0.5)} className="mt-7 text-[14.5px] text-white/50">
            המחיר תמיד מוסכם מראש, ובפרויקטים מ־{qwerControlThreshold} מקבלים גם את{' '}
            <span lang="en" className="whitespace-nowrap">
              {brand.productName}
            </span>
            .
          </motion.p>
        </LiquidGlassSurface>

        {/* The photos sit a little over the panel's end edge, in front of the glass. */}
        <motion.div {...fade(0.45)} className="relative z-10 lg:-ms-7">
          <RealWorkStack />
        </motion.div>
      </div>
    </section>
  );
}
