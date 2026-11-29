import { motion, useInView, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { QweryoEmblem } from '@/components/brand/QweryoLogo';
import { CanvasErrorBoundary } from '@/components/three/CanvasErrorBoundary';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const HeroPrismScene = lazy(() => import('@/components/three/HeroPrismScene'));

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function HeroVisual({ progress }: { progress: MotionValue<number> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: '160px 0px 160px 0px' });
  const reducedMotion = useReducedMotion() ?? false;
  const isSmall = useMediaQuery('(max-width: 767px)');
  const [webgl] = useState(detectWebGL);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  // Optical depth: the stage sinks and softens as the hero scrolls away.
  const y = useTransform(progress, [0, 1], [0, 90]);
  const scale = useTransform(progress, [0, 1], [1, 0.9]);
  const opacity = useTransform(progress, [0, 0.85], [1, 0.25]);

  return (
    <motion.div
      ref={containerRef}
      style={{ y, scale, opacity }}
      className="relative mx-auto aspect-square w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[580px]"
    >
      {/* Caustic glow pooled under the glass */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(255_255_255/0.9),rgb(255_255_255/0.45)_55%,rgb(255_255_255/0)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-[6%] bg-[radial-gradient(closest-side_at_32%_38%,rgb(43_136_216/0.16),rgb(43_136_216/0)),radial-gradient(closest-side_at_70%_36%,rgb(242_202_56/0.18),rgb(242_202_56/0)),radial-gradient(closest-side_at_56%_74%,rgb(90_193_90/0.14),rgb(90_193_90/0))]"
      />
      <div
        aria-hidden
        className="absolute inset-x-[22%] bottom-[6%] h-[9%] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgb(11_13_18/0.10),transparent_70%)]"
      />

      {/* Static emblem — instant first paint and the no-WebGL fallback */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: ready ? 0 : 1, scale: ready ? 0.96 : 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 grid place-items-center"
      >
        <QweryoEmblem className="w-[44%] drop-shadow-[0_24px_40px_rgb(43_136_216/0.22)]" />
      </motion.div>

      {webgl ? (
        <CanvasErrorBoundary>
          <Suspense fallback={null}>
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroPrismScene
                progress={progress}
                active={inView}
                lowPower={isSmall}
                reducedMotion={reducedMotion}
                onReady={handleReady}
              />
            </motion.div>
          </Suspense>
        </CanvasErrorBoundary>
      ) : null}
    </motion.div>
  );
}
