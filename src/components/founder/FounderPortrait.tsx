import { motion, type MotionValue } from 'framer-motion';
import { useState } from 'react';
import { QweryoEmblem } from '@/components/brand/QweryoLogo';
import { brand } from '@/config/brand';

type LoadState = 'loading' | 'loaded' | 'error';

export interface FounderPortraitProps {
  /** Subtle scroll parallax for the portrait. */
  y: MotionValue<number>;
}

/**
 * Borderless founder portrait — just Avraham, no lights or scenery (his request).
 * The transparent cut-out is feathered with a radial + base mask so it melts into
 * the #05070B canvas. A plain canvas-coloured backdrop keeps the page's ambient
 * caustics from tinting the area behind him. Falls back to a plain emblem if the
 * files are missing.
 */
export function FounderPortrait({ y }: FounderPortraitProps) {
  const [state, setState] = useState<LoadState>('loading');
  const { founder } = brand;

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[15%] -z-10 bg-[radial-gradient(closest-side,var(--color-obsidian)_62%,transparent_100%)]"
      />

      <motion.div
        style={{ y, aspectRatio: `${founder.portraitWidth} / ${founder.portraitHeight}` }}
        className="relative"
      >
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
              alt={`${founder.nameHe}, ${founder.roleHe} של ${brand.brandNameEn}, מחזיק לוגו תלת־ממדי של קווריו`}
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
          <div className="absolute inset-0 grid place-items-center">
            <QweryoEmblem className="w-[40%] min-w-36" />
          </div>
        )}
      </motion.div>
    </div>
  );
}
