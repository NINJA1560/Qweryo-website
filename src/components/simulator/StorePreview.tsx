import {
  IconFlame,
  IconRefresh,
  IconSearch,
  IconShieldCheck,
  IconShoppingBag,
  IconTruckDelivery,
} from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedNumber, AnimatedPrice } from '@/components/ui/AnimatedNumber';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';
import { Flash } from '@/components/ui/Flash';
import { LampArt } from './LampArt';
import { demoStore, salePriceOf, SALE_RATE } from './simulatorData';
import type { SimulatorState } from './useSimulator';

export interface StorePreviewProps {
  state: SimulatorState;
  visitors: number;
  variant: 'desktop' | 'mobile';
}

const relatedProducts = [
  { name: 'מנורת תקרה Halo', price: 590, tint: 'from-brand-blue/25' },
  { name: 'מנורת רצפה Arc', price: 820, tint: 'from-brand-green/25' },
  { name: 'גוף תאורה Orb', price: 260, tint: 'from-brand-gold/25' },
] as const;

function SaleBadge({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {visible ? (
        <motion.span
          key="sale"
          initial={{ opacity: 0, scale: 0.6, y: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={spring}
          className="inline-flex items-center gap-1 rounded-full bg-brand-gold px-3 py-1.5 text-[13px] font-semibold text-ink shadow-[0_8px_22px_-8px_rgb(242_202_56/0.8)]"
        >
          מבצע השקה · <span dir="ltr">−{Math.round(SALE_RATE * 100)}%</span>
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

function StockChip({ state }: { state: SimulatorState }) {
  const low = state.stock === 'low';
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={low ? 'low' : 'in'}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={spring}
        className={cn(
          'inline-flex w-fit items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[12px] font-semibold',
          low ? 'bg-brand-gold/15 text-brand-gold' : 'bg-brand-green/15 text-brand-green',
        )}
      >
        <span className={cn('size-1.5 rounded-full', low ? 'bg-brand-gold' : 'bg-brand-green')} />
        {low ? (
          <>
            יחידות אחרונות · נותרו <AnimatedNumber value={state.unitsLeft} />
          </>
        ) : (
          'במלאי · משלוח מהיר'
        )}
      </motion.span>
    </AnimatePresence>
  );
}

function CartButton({ compact }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        'flex h-12 items-center justify-center rounded-full bg-pearl text-[15px] font-semibold text-ink shadow-[0_10px_26px_-12px_rgb(255_255_255/0.4)]',
        compact ? 'w-full' : 'w-56',
      )}
    >
      הוספה לסל
    </div>
  );
}

function PriceBlock({ state, size }: { state: SimulatorState; size: 'lg' | 'md' }) {
  const displayPrice = state.sale ? salePriceOf(state.price) : state.price;
  return (
    <div className="flex items-baseline gap-3">
      <Flash trigger={displayPrice} className="-mx-1.5 px-1.5">
        <AnimatedPrice
          value={displayPrice}
          className={cn('font-display font-semibold text-white', size === 'lg' ? 'text-[34px]' : 'text-[28px]')}
        />
      </Flash>
      <AnimatePresence initial={false}>
        {state.sale ? (
          <motion.span
            key="was"
            dir="ltr"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="text-[17px] text-white/35 tabular-nums line-through"
          >
            ₪{state.price.toLocaleString('en-US')}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ProductArtTile({ sale, className }: { sale: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[radial-gradient(circle_at_50%_60%,rgb(242_202_56/0.22),transparent_62%),linear-gradient(160deg,#111827,#0A0E15)]',
        className,
      )}
    >
      <LampArt className="absolute inset-[8%] size-[84%]" glow={false} />
      <div className="absolute top-4 start-4">
        <SaleBadge visible={sale} />
      </div>
    </div>
  );
}

function SoldToday({ state, visitors }: { state: SimulatorState; visitors: number }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-white/50">
      <span className="flex items-center gap-1">
        <IconFlame className="size-4 text-brand-gold" stroke={1.5} />
        נמכרו היום: <AnimatedNumber value={state.ordersToday} className="font-semibold text-white/80" />
      </span>
      <span className="flex items-center gap-1">
        <span className="size-1.5 rounded-full bg-brand-green" />
        <AnimatedNumber value={visitors} className="font-semibold text-white/80" /> צופים עכשיו
      </span>
    </p>
  );
}

export function StorePreview({ state, visitors, variant }: StorePreviewProps) {
  const { product } = demoStore;

  if (variant === 'mobile') {
    return (
      <div className="flex h-full flex-col bg-obsidian-raised text-white" dir="rtl">
        <div className="flex items-center justify-between px-5 pt-1 pb-3">
          <span lang="en" className="font-brand text-[19px] font-extrabold tracking-[-0.03em]">
            {demoStore.name}
          </span>
          <span className="flex items-center gap-3 text-white/65">
            <IconSearch className="size-5" stroke={1.5} />
            <IconShoppingBag className="size-5" stroke={1.5} />
          </span>
        </div>
        <ProductArtTile sale={state.sale} className="mx-4 h-[250px] shrink-0" />
        <div className="flex flex-1 flex-col px-5 pt-4">
          <StockChip state={state} />
          <h4 className="mt-3 font-display text-[23px] font-semibold leading-tight">{product.name}</h4>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/55">{product.description}</p>
          <div className="mt-3">
            <PriceBlock state={state} size="md" />
          </div>
          <div className="mt-4">
            <CartButton compact />
          </div>
          <div className="mt-3">
            <SoldToday state={state} visitors={visitors} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-obsidian-raised text-white" dir="rtl">
      <nav className="flex items-center justify-between border-b border-white/[0.06] px-9 py-4">
        <span lang="en" className="font-brand text-[22px] font-extrabold tracking-[-0.03em]">
          {demoStore.name}
        </span>
        <ul className="flex items-center gap-7 text-[14px] text-white/55">
          <li className="font-medium text-white">חדש</li>
          <li>תאורה</li>
          <li>עיצוב הבית</li>
          <li>היומן</li>
        </ul>
        <span className="flex items-center gap-4 text-white/65">
          <IconSearch className="size-5" stroke={1.5} />
          <IconShoppingBag className="size-5" stroke={1.5} />
        </span>
      </nav>

      <div className="grid grid-cols-2 items-center gap-10 px-9 pt-7 pb-5">
        <ProductArtTile sale={state.sale} className="h-[330px]" />
        <div className="flex flex-col">
          <StockChip state={state} />
          <h4 className="mt-4 font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em]">
            {product.name}
          </h4>
          <p className="mt-3 text-[15px] leading-relaxed text-white/55">{product.description}</p>
          <div className="mt-5">
            <PriceBlock state={state} size="lg" />
          </div>
          <div className="mt-6">
            <CartButton />
          </div>
          <div className="mt-5">
            <SoldToday state={state} visitors={visitors} />
          </div>
        </div>
      </div>

      <div className="flex-1 px-9 pb-5">
        <p className="text-[13px] font-semibold text-white/45">עוד מהקולקציה</p>
        <div className="mt-3 grid grid-cols-3 gap-4">
          {relatedProducts.map((item) => (
            <div key={item.name} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-2.5">
              <span className={cn('grid size-14 shrink-0 place-items-center rounded-xl bg-linear-to-br to-transparent', item.tint)}>
                <LampArt className="size-12" glow={false} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13.5px] font-semibold">{item.name}</span>
                <span dir="ltr" className="block text-end text-[13px] tabular-nums text-white/55">
                  ₪{item.price}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 border-t border-white/[0.06] px-9 py-4 text-[13px] text-white/50">
        <span className="flex items-center gap-1.5">
          <IconTruckDelivery className="size-4" stroke={1.5} /> משלוח חינם מעל ₪300
        </span>
        <span className="flex items-center gap-1.5">
          <IconRefresh className="size-4" stroke={1.5} /> החזרה תוך 30 יום
        </span>
        <span className="flex items-center gap-1.5">
          <IconShieldCheck className="size-4" stroke={1.5} /> אחריות לשנתיים
        </span>
      </div>
    </div>
  );
}
