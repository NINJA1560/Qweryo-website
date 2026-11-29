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
import { Flash } from './Flash';
import { LampArt } from './LampArt';
import { demoStore, salePriceOf, SALE_RATE } from './simulatorData';
import type { SimulatorState } from './useSimulator';

export interface StorePreviewProps {
  state: SimulatorState;
  visitors: number;
  variant: 'desktop' | 'mobile';
}

function SaleBadge({ visible, large }: { visible: boolean; large?: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {visible ? (
        <motion.span
          key="sale"
          initial={{ opacity: 0, scale: 0.6, y: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={spring}
          className={cn(
            'inline-flex items-center gap-1 rounded-full bg-brand-gold font-semibold text-ink shadow-[0_6px_16px_-6px_rgb(242_202_56/0.8)]',
            large ? 'px-3 py-1.5 text-[13px]' : 'px-2.5 py-1 text-[12px]',
          )}
        >
          מבצע השקה · <span dir="ltr">−{Math.round(SALE_RATE * 100)}%</span>
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

function StockChip({ inStock }: { inStock: boolean }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={inStock ? 'in' : 'out'}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={spring}
        className={cn(
          'inline-flex w-fit items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[12px] font-semibold',
          inStock ? 'bg-brand-green/15 text-brand-green-deep' : 'bg-ink/[0.07] text-ink/55',
        )}
      >
        <span className={cn('size-1.5 rounded-full', inStock ? 'bg-brand-green' : 'bg-ink/35')} />
        {inStock ? 'במלאי · משלוח מהיר' : 'אזל מהמלאי'}
      </motion.span>
    </AnimatePresence>
  );
}

function CartButton({ inStock, compact }: { inStock: boolean; compact?: boolean }) {
  return (
    <motion.div
      animate={{ opacity: inStock ? 1 : 0.55 }}
      className={cn(
        'flex items-center justify-center rounded-full font-semibold',
        compact ? 'h-12 w-full text-[15px]' : 'h-12 w-56 text-[15px]',
        inStock ? 'bg-ink text-white shadow-[0_10px_24px_-12px_rgb(11_13_18/0.6)]' : 'bg-ink/10 text-ink/50',
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={inStock ? 'add' : 'soldout'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          {inStock ? 'הוספה לסל' : 'עדכנו אותי כשיחזור'}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  );
}

function PriceBlock({ state, size }: { state: SimulatorState; size: 'lg' | 'md' }) {
  const displayPrice = state.sale ? salePriceOf(state.price) : state.price;
  return (
    <div className="flex items-baseline gap-3">
      <Flash trigger={displayPrice} className="-mx-1.5 px-1.5">
        <AnimatedPrice
          value={displayPrice}
          className={cn('font-display font-semibold text-ink', size === 'lg' ? 'text-[34px]' : 'text-[28px]')}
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
            className="text-[17px] text-ink/35 tabular-nums line-through"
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
        'relative overflow-hidden rounded-[26px] bg-linear-to-br from-[#EAF2FB] via-[#F7F8FB] to-[#FBF3DC]',
        className,
      )}
    >
      <LampArt className="absolute inset-[8%] size-[84%]" />
      <div className="absolute top-4 start-4">
        <SaleBadge visible={sale} large />
      </div>
    </div>
  );
}

function SoldToday({ state, visitors }: { state: SimulatorState; visitors: number }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink/50">
      <span className="flex items-center gap-1">
        <IconFlame className="size-4 text-brand-gold-deep" stroke={1.5} />
        נמכרו היום: <AnimatedNumber value={state.ordersToday} className="font-semibold text-ink/70" />
      </span>
      <span className="flex items-center gap-1">
        <span className="size-1.5 rounded-full bg-brand-green" />
        <AnimatedNumber value={visitors} className="font-semibold text-ink/70" /> צופים עכשיו
      </span>
      {!state.inStock && state.waitlist > 0 ? (
        <span>
          · <AnimatedNumber value={state.waitlist} className="font-semibold text-ink/70" /> ממתינים
        </span>
      ) : null}
    </p>
  );
}

const relatedProducts = [
  { name: 'מנורת תקרה Halo', price: 590, tint: 'from-[#EAF2FB] to-[#DCEBFA]' },
  { name: 'מנורת רצפה Arc', price: 820, tint: 'from-[#F4F8EC] to-[#DDF3DD]' },
  { name: 'גוף תאורה Orb', price: 260, tint: 'from-[#FDF7E3] to-[#FBEFC4]' },
] as const;

export function StorePreview({ state, visitors, variant }: StorePreviewProps) {
  const { product } = demoStore;

  if (variant === 'mobile') {
    return (
      <div className="flex h-full flex-col bg-white" dir="rtl">
        <div className="flex items-center justify-between px-5 pt-1 pb-3">
          <span lang="en" className="font-brand text-[19px] font-extrabold tracking-[-0.03em] text-ink">
            {demoStore.name}
          </span>
          <span className="flex items-center gap-3 text-ink/60">
            <IconSearch className="size-5" stroke={1.5} />
            <IconShoppingBag className="size-5" stroke={1.5} />
          </span>
        </div>
        <ProductArtTile sale={state.sale} className="mx-4 h-[250px] shrink-0" />
        <div className="flex flex-1 flex-col px-5 pt-4">
          <StockChip inStock={state.inStock} />
          <h4 className="mt-3 font-display text-[23px] font-semibold leading-tight text-ink">{product.name}</h4>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/55">{product.description}</p>
          <div className="mt-3">
            <PriceBlock state={state} size="md" />
          </div>
          <div className="mt-4">
            <CartButton inStock={state.inStock} compact />
          </div>
          <div className="mt-3">
            <SoldToday state={state} visitors={visitors} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-white" dir="rtl">
      <nav className="flex items-center justify-between border-b border-ink/[0.06] px-9 py-4">
        <span lang="en" className="font-brand text-[22px] font-extrabold tracking-[-0.03em] text-ink">
          {demoStore.name}
        </span>
        <ul className="flex items-center gap-7 text-[14px] text-ink/55">
          <li className="font-medium text-ink">חדש</li>
          <li>תאורה</li>
          <li>עיצוב הבית</li>
          <li>היומן</li>
        </ul>
        <span className="flex items-center gap-4 text-ink/60">
          <IconSearch className="size-5" stroke={1.5} />
          <IconShoppingBag className="size-5" stroke={1.5} />
        </span>
      </nav>

      <div className="grid grid-cols-2 items-center gap-10 px-9 pt-7 pb-5">
        <ProductArtTile sale={state.sale} className="h-[330px]" />
        <div>
          <StockChip inStock={state.inStock} />
          <h4 className="mt-4 font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
            {product.name}
          </h4>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/55">{product.description}</p>
          <div className="mt-5">
            <PriceBlock state={state} size="lg" />
          </div>
          <div className="mt-6">
            <CartButton inStock={state.inStock} />
          </div>
          <div className="mt-5">
            <SoldToday state={state} visitors={visitors} />
          </div>
        </div>
      </div>

      <div className="flex-1 px-9 pb-5">
        <p className="text-[13px] font-semibold text-ink/45">עוד מהקולקציה</p>
        <div className="mt-3 grid grid-cols-3 gap-4">
          {relatedProducts.map((item) => (
            <div key={item.name} className="flex items-center gap-3 rounded-2xl bg-pearl p-2.5 shadow-[0_0_0_1px_rgb(11_13_18/0.04)]">
              <span className={cn('grid size-14 shrink-0 place-items-center rounded-xl bg-linear-to-br', item.tint)}>
                <LampArt className="size-12" glow={false} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13.5px] font-semibold text-ink">{item.name}</span>
                <span dir="ltr" className="block text-end text-[13px] tabular-nums text-ink/55">
                  ₪{item.price}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 border-t border-ink/[0.06] px-9 py-4 text-[13px] text-ink/50">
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
