import { motion, useReducedMotion, type MotionValue } from 'framer-motion';
import { useState } from 'react';
import { QweryoEmblem } from '@/components/brand/QweryoLogo';
import { brand } from '@/config/brand';

type LoadState = 'loading' | 'loaded' | 'error';

export interface FounderPortraitProps {
  /** Scroll parallax for the portrait itself. */
  y: MotionValue<number>;
  /** Counter-parallax for the ambient glow. */
  glowY: MotionValue<number>;
}

/**
 * Borderless founder stage. The transparent cut-out is feathered at the base so it
 * dissolves into the #05070B canvas, with brand caustics glowing behind the
 * hovering 3D logo. Falls back to a branded composition if the files are missing.
 */
export function FounderPortrait({ y, glowY }: FounderPortraitProps) {
  const [state, setState] = useState<LoadState>('loading');
  const reducedMotion = useReducedMotion() ?? false;
  const { founder } = brand;
  const focus = founder.logoFocus;

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Ambient brand caustics (10–16%) behind the whole stage */}
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="glow-fade pointer-events-none absolute -inset-[18%] -z-10 bg-[radial-gradient(circle_at_62%_30%,rgb(43_136_216/0.16),transparent_42%),radial-gradient(circle_at_78%_62%,rgb(90_193_90/0.12),transparent_40%),radial-gradient(circle_at_40%_80%,rgb(242_202_56/0.08),transparent_40%)]"
      />

      <motion.div
        style={{ y, aspectRatio: `${founder.portraitWidth} / ${founder.portraitHeight}` }}
        className="relative"
      >
        {/* Caustic glow pooled behind the hovering logo in his hand */}
        <div
          aria-hidden
          className="pointer-events-none absolute size-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(43_136_216/0.34),rgb(242_202_56/0.16)_38%,rgb(90_193_90/0.1)_55%,transparent_70%)]"
          style={{ left: `${focus.x}%`, top: `${focus.y}%` }}
        />

        {state !== 'error' ? (
          <motion.picture
            initial={false}
            animate={{ opacity: state === 'loaded' ? 1 : 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="founder-feather absolute inset-0 block"
          >
            <source srcSet={founder.portraitWebp} type="image/webp" />
            <img
              src={founder.portraitSrc}
              alt={`${founder.nameHe}, ${founder.roleHe} של ${brand.brandNameEn}, מחזיק לוגו תלת־ממדי מרחף של קווריו`}
              width={founder.portraitWidth}
              height={founder.portraitHeight}
              loading="lazy"
              decoding="async"
              onLoad={() => setState('loaded')}
              onError={() => setState('error')}
              className="size-full object-contain"
            />
          </motion.picture>
        ) : (
          <div className="founder-feather-radial absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_45%,rgb(255_255_255/0.06),transparent_60%)]">
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -12, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center"
            >
              <QweryoEmblem className="w-[46%] min-w-40 drop-shadow-[0_30px_60px_rgb(43_136_216/0.35)]" />
              <span className="mt-8 h-3 w-1/3 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgb(43_136_216/0.35),transparent_70%)]" />
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
