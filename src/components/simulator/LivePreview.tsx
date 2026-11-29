import { IconAntennaBars5, IconBattery3, IconLock, IconRefresh, IconWifi } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { LiquidSurface } from '@/components/ui/LiquidGlass';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/cn';
import { BlogPreview } from './BlogPreview';
import { ScaledViewport } from './ScaledViewport';
import { demoStore, salePriceOf } from './simulatorData';
import { StorePreview } from './StorePreview';
import type { SimulatorState } from './useSimulator';

const DESKTOP = { width: 780, height: 700 } as const;
const PHONE = { width: 340, height: 700 } as const;

function useSyncPulse(revision: number) {
  const [syncing, setSyncing] = useState(false);
  useEffect(() => {
    if (revision === 0) return;
    setSyncing(true);
    const timer = window.setTimeout(() => setSyncing(false), 650);
    return () => window.clearTimeout(timer);
  }, [revision]);
  return syncing;
}

function SyncChip({ syncing }: { syncing: boolean }) {
  return (
    <span
      className={cn(
        'flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-semibold transition-colors duration-300',
        syncing ? 'bg-brand-blue/20 text-brand-blue-soft' : 'bg-brand-green/15 text-brand-green',
      )}
    >
      {syncing ? (
        <IconRefresh className="size-3.5 animate-spin" stroke={2} />
      ) : (
        <span className="relative flex size-1.5">
          <span className="live-ping absolute inline-flex size-full rounded-full bg-brand-green" />
          <span className="relative inline-flex size-1.5 rounded-full bg-brand-green" />
        </span>
      )}
      {syncing ? 'מסנכרן…' : 'חי באתר'}
    </span>
  );
}

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full w-full rounded-[54px] bg-linear-to-b from-[#3A414F] via-[#1C212B] to-[#2A303B] p-[10px] shadow-[inset_0_1px_1px_rgb(255_255_255/0.35),0_0_0_1px_rgb(255_255_255/0.08),0_40px_80px_-30px_rgb(0_0_0/0.9)]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[45px] bg-obsidian-raised shadow-[0_0_0_1px_rgb(0_0_0/0.6)]">
        <div className="relative flex h-12 shrink-0 items-center justify-between px-7 text-[14px] font-semibold text-white" dir="ltr">
          <span className="tabular-nums">9:41</span>
          <span className="absolute top-2.5 left-1/2 h-[30px] w-[100px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1 text-white">
            <IconAntennaBars5 className="size-4" stroke={2} />
            <IconWifi className="size-4" stroke={2} />
            <IconBattery3 className="size-5" stroke={1.75} />
          </span>
        </div>
        <div className="min-h-0 flex-1">{children}</div>
        <div className="flex h-7 shrink-0 items-center justify-center">
          <span className="h-[5px] w-32 rounded-full bg-white/80" />
        </div>
      </div>
    </div>
  );
}

export interface LivePreviewProps {
  state: SimulatorState;
  visitors: number;
  className?: string;
}

/** The client's live site inside a Liquid Glass stage — reacts instantly to the controller. */
export function LivePreview({ state, visitors, className }: LivePreviewProps) {
  const syncing = useSyncPulse(state.revision);
  const isLarge = useMediaQuery('(min-width: 1024px)');
  const isSmall = useMediaQuery('(max-width: 639px)');
  const phoneMaxHeight = isLarge ? 590 : isSmall ? 440 : 560;
  const domain = state.mode === 'store' ? demoStore.domain : demoStore.journalDomain;

  const page =
    state.mode === 'store' ? (
      <StorePreview state={state} visitors={visitors} variant={state.device} />
    ) : (
      <BlogPreview state={state} variant={state.device} />
    );

  const displayPrice = state.sale ? salePriceOf(state.price) : state.price;
  const summary =
    state.mode === 'store'
      ? `האתר מציג עכשיו: מחיר ₪${displayPrice}${state.sale ? ', מבצע השקה פעיל' : ''}, ${
          state.stock === 'in' ? 'המוצר במלאי' : `יחידות אחרונות, נותרו ${state.unitsLeft}`
        }.`
      : `הפוסט העדכני באתר: ${state.posts[0]?.title ?? ''}.`;

  return (
    <LiquidSurface
      sheen={false}
      className={cn(
        'flex h-[540px] flex-col overflow-hidden rounded-[30px] p-3 sm:h-[660px] sm:p-4 lg:h-full lg:min-h-[680px]',
        className,
      )}
    >
      <p className="sr-only" aria-live="polite">
        {summary}
      </p>

      {/* Caustic light pooled inside the stage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgb(43_136_216/0.16),transparent_45%),radial-gradient(circle_at_85%_30%,rgb(242_202_56/0.1),transparent_45%),radial-gradient(circle_at_50%_95%,rgb(90_193_90/0.13),transparent_50%)]"
      />

      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <p className="text-[13px] font-medium text-white/55">
          תצוגה חיה · {state.device === 'desktop' ? 'מחשב' : 'טלפון'}
        </p>
        <SyncChip syncing={syncing} />
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {state.device === 'desktop' ? (
            <motion.div
              key="desktop"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden
              className="w-full overflow-hidden rounded-[20px] bg-obsidian-raised shadow-[inset_0_1px_1px_rgb(255_255_255/0.12),0_0_0_1px_rgb(255_255_255/0.08),0_34px_70px_-30px_rgb(0_0_0/0.9)]"
            >
              <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.04] px-3.5 py-2.5" dir="ltr">
                <span className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-white/[0.16]" />
                  <span className="size-2.5 rounded-full bg-white/[0.16]" />
                  <span className="size-2.5 rounded-full bg-white/[0.16]" />
                </span>
                <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 text-[12px] text-white/55">
                  <IconLock className="size-3 shrink-0" stroke={2} />
                  <span className="truncate">{domain}</span>
                </span>
                <span className="w-[42px]" />
              </div>
              <ScaledViewport width={DESKTOP.width} height={DESKTOP.height}>
                {page}
              </ScaledViewport>
            </motion.div>
          ) : (
            <motion.div
              key="mobile"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden
              className="w-full"
            >
              <ScaledViewport width={PHONE.width} height={PHONE.height} maxHeight={phoneMaxHeight}>
                <PhoneFrame>{page}</PhoneFrame>
              </ScaledViewport>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LiquidSurface>
  );
}
