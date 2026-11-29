import {
  IconArticle,
  IconBuildingStore,
  IconCash,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconEye,
  IconMessageCircle,
  IconMinus,
  IconPackage,
  IconPlus,
  IconReceipt,
  IconRosetteDiscount,
  IconSend,
  IconShoppingCartPlus,
  IconUsers,
  IconWorldUpload,
} from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dispatch, ReactNode } from 'react';
import { toast } from 'sonner';
import { QweryoEmblem } from '@/components/brand/QweryoLogo';
import { AnimatedNumber, AnimatedPrice } from '@/components/ui/AnimatedNumber';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Switch } from '@/components/ui/Switch';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';
import { GlassToast } from './GlassToast';
import { LampArt } from './LampArt';
import {
  blogCategoryLabels,
  demoStore,
  orderCities,
  PRICE_RULES,
  salePriceOf,
  stockLabels,
  type BlogCategory,
  type Device,
  type Mode,
  type StockStatus,
} from './simulatorData';
import type { SimulatorAction, SimulatorState } from './useSimulator';

const ICON_STROKE = 1.5;

const deviceOptions = [
  { value: 'desktop', label: 'תצוגת מחשב', icon: <IconDeviceDesktop className="size-[18px]" stroke={ICON_STROKE} /> },
  { value: 'mobile', label: 'תצוגת טלפון', icon: <IconDeviceMobile className="size-[18px]" stroke={ICON_STROKE} /> },
] as const;

const modeOptions = [
  { value: 'store', label: 'ניהול חנות', icon: <IconBuildingStore className="size-[18px]" stroke={ICON_STROKE} /> },
  { value: 'blog', label: 'ניהול בלוג ותוכן', icon: <IconArticle className="size-[18px]" stroke={ICON_STROKE} /> },
] as const;

const stockOptions = (Object.keys(stockLabels) as StockStatus[]).map((value) => ({
  value,
  label: stockLabels[value],
}));

const categoryOptions = (Object.keys(blogCategoryLabels) as BlogCategory[]).map((value) => ({
  value,
  label: blogCategoryLabels[value],
}));

function FieldLabel({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[12.5px] font-medium text-white/50">{children}</p>;
}

function Metric({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="glass-lite min-w-0 rounded-2xl p-3">
      <div className="flex items-center gap-1.5 text-white/50">
        <span className="hidden shrink-0 sm:block">{icon}</span>
        <span className="truncate text-[11.5px] font-medium">{label}</span>
      </div>
      <div className="mt-1.5 font-display text-[1.15rem] font-semibold leading-none text-white sm:text-xl">
        {children}
      </div>
    </div>
  );
}

const rowTone = {
  gold: 'bg-brand-gold/15 text-brand-gold',
  green: 'bg-brand-green/15 text-brand-green',
} as const;

function RowIcon({ tone, children }: { tone: keyof typeof rowTone; children: ReactNode }) {
  return <span className={cn('grid size-9 shrink-0 place-items-center rounded-xl', rowTone[tone])}>{children}</span>;
}

function RowText({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[15px] font-medium text-white">{title}</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={subtitle}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="truncate text-[12.5px] text-white/50"
        >
          {subtitle}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function StepButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      whileTap={disabled ? undefined : { scale: 0.88 }}
      transition={spring}
      className="grid size-9 place-items-center rounded-full bg-white/[0.12] text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.2)] transition-[opacity,background-color] hover:bg-white/[0.18] disabled:opacity-35"
    >
      {children}
    </motion.button>
  );
}

export interface ControllerPanelProps {
  state: SimulatorState;
  dispatch: Dispatch<SimulatorAction>;
  visitors: number;
  className?: string;
}

/** The QWER Control app — every control writes straight to the live preview. */
export function ControllerPanel({ state, dispatch, visitors, className }: ControllerPanelProps) {
  const displayPrice = state.sale ? salePriceOf(state.price) : state.price;

  const simulateOrder = () => {
    const amount = displayPrice;
    const city = orderCities[Math.floor(Math.random() * orderCities.length)];
    const orderId = state.nextOrderId;
    const unitsAfter = Math.max(1, state.unitsLeft - 1);
    dispatch({ type: 'recordOrder', amount });
    toast.custom(
      () => (
        <GlassToast
          tone="green"
          icon={<IconShoppingCartPlus className="size-5" stroke={ICON_STROKE} />}
          title={
            <>
              הזמנה חדשה התקבלה{' '}
              <span dir="ltr" className="tabular-nums text-white/45">
                #{orderId}
              </span>
            </>
          }
          description={
            <>
              {demoStore.product.name} ·{' '}
              <span dir="ltr" className="font-semibold tabular-nums text-white">
                ₪{amount.toLocaleString('en-US')}
              </span>{' '}
              · {city}
              {state.stock === 'low' ? ` · נותרו ${unitsAfter} יחידות` : ''}
            </>
          }
          meta="עכשיו"
        />
      ),
      { duration: 4200 },
    );
  };

  const publishPost = () => {
    const title = state.draftTitle.trim();
    if (!title) {
      toast.custom(
        () => (
          <GlassToast
            tone="gold"
            icon={<IconArticle className="size-5" stroke={ICON_STROKE} />}
            title="חסרה כותרת"
            description="כתוב כותרת לפוסט ואז לחץ על פרסום."
          />
        ),
        { duration: 3200 },
      );
      return;
    }
    dispatch({ type: 'publishPost', views: 60 + Math.floor(Math.random() * 120) });
    toast.custom(
      () => (
        <GlassToast
          tone="blue"
          icon={<IconWorldUpload className="size-5" stroke={ICON_STROKE} />}
          title="הפוסט פורסם באתר"
          description={`״${title}״ זמין עכשיו לכל הגולשים.`}
          meta="עכשיו"
        />
      ),
      { duration: 4200 },
    );
  };

  const simulateComment = () => {
    dispatch({ type: 'recordComment' });
    const latest = state.posts[0];
    toast.custom(
      () => (
        <GlassToast
          tone="blue"
          icon={<IconMessageCircle className="size-5" stroke={ICON_STROKE} />}
          title="תגובה חדשה בבלוג"
          description={latest ? `על ״${latest.title}״` : undefined}
          meta="עכשיו"
        />
      ),
      { duration: 3800 },
    );
  };

  return (
    <LiquidSurface className={cn('rounded-[30px] p-5 sm:p-6', className)}>
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-white/[0.08] shadow-[inset_0_1px_1px_rgb(255_255_255/0.2),0_0_0_1px_rgb(255_255_255/0.08)]">
            <QweryoEmblem size={26} />
          </span>
          <div>
            <p lang="en" dir="ltr" className="text-end font-brand text-[17px] font-bold leading-tight tracking-[-0.02em] text-white">
              {brand.productName}
            </p>
            <p className="text-[13px] text-white/50">
              לוח בקרה ·{' '}
              <span lang="en" dir="ltr">
                {demoStore.name} Store
              </span>
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-brand-green/15 px-2.5 py-1 text-[12px] font-semibold text-brand-green">
          <span className="relative flex size-1.5">
            <span className="live-ping absolute inline-flex size-full rounded-full bg-brand-green" />
            <span className="relative inline-flex size-1.5 rounded-full bg-brand-green" />
          </span>
          מחובר
        </span>
      </header>

      <div className="mt-6 grid gap-4">
        <div>
          <FieldLabel>תצוגת האתר</FieldLabel>
          <SegmentedControl<Device>
            options={deviceOptions}
            value={state.device}
            onChange={(device) => dispatch({ type: 'setDevice', device })}
            layoutId="sim-device-pill"
            ariaLabel="בחירת תצוגה: מחשב או טלפון"
            fullWidth
          />
        </div>
        <div>
          <FieldLabel>מצב ניהול</FieldLabel>
          <SegmentedControl<Mode>
            options={modeOptions}
            value={state.mode}
            onChange={(mode) => dispatch({ type: 'setMode', mode })}
            layoutId="sim-mode-pill"
            ariaLabel="בחירת מצב ניהול: חנות או בלוג ותוכן"
            fullWidth
          />
        </div>
      </div>

      <div className="mt-5 min-h-[26rem]">
        <AnimatePresence mode="wait" initial={false}>
          {state.mode === 'store' ? (
            <motion.div
              key="store"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="grid grid-cols-3 gap-2.5">
                <Metric icon={<IconReceipt className="size-4" stroke={ICON_STROKE} />} label="הזמנות היום">
                  <AnimatedNumber value={state.ordersToday} />
                </Metric>
                <Metric icon={<IconCash className="size-4" stroke={ICON_STROKE} />} label="הכנסות היום">
                  <AnimatedPrice value={state.revenueToday} />
                </Metric>
                <Metric icon={<IconEye className="size-4" stroke={ICON_STROKE} />} label="גולשים עכשיו">
                  <AnimatedNumber value={visitors} />
                </Metric>
              </div>

              <div className="glass-lite mt-4 rounded-[22px] px-4 pt-4 pb-1">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[radial-gradient(circle_at_50%_60%,rgb(242_202_56/0.25),rgb(255_255_255/0.04)_70%)]">
                    <LampArt className="size-10" glow={false} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-white">{demoStore.product.name}</p>
                    <p dir="ltr" className="text-end text-[12px] tabular-nums text-white/45">
                      SKU · {demoStore.product.sku}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[15px] font-medium text-white">מחיר באתר</p>
                    <p className="text-[12.5px] text-white/50">
                      {state.sale ? (
                        <>
                          במבצע: <AnimatedPrice value={displayPrice} className="font-semibold text-brand-gold" />
                        </>
                      ) : (
                        `קפיצות של ₪${PRICE_RULES.step}`
                      )}
                    </p>
                  </div>
                  <div dir="ltr" className="flex items-center gap-1 rounded-full bg-white/[0.06] p-1 shadow-[inset_0_1px_2px_rgb(0_0_0/0.4)]">
                    <StepButton
                      onClick={() => dispatch({ type: 'adjustPrice', delta: -PRICE_RULES.step })}
                      disabled={state.price <= PRICE_RULES.min}
                      label="הורדת המחיר"
                    >
                      <IconMinus className="size-4" stroke={2} />
                    </StepButton>
                    <AnimatedPrice
                      value={state.price}
                      className="min-w-[4.75rem] justify-center font-display text-lg font-semibold text-white"
                    />
                    <StepButton
                      onClick={() => dispatch({ type: 'adjustPrice', delta: PRICE_RULES.step })}
                      disabled={state.price >= PRICE_RULES.max}
                      label="העלאת המחיר"
                    >
                      <IconPlus className="size-4" stroke={2} />
                    </StepButton>
                  </div>
                </div>

                <div className="mt-2 divide-y divide-white/[0.07] border-t border-white/[0.07]">
                  <div className="flex items-center justify-between gap-4 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <RowIcon tone="gold">
                        <IconRosetteDiscount className="size-5" stroke={ICON_STROKE} />
                      </RowIcon>
                      <RowText
                        title="מבצע השקה"
                        subtitle={state.sale ? 'פעיל · 20% הנחה מוצגת באתר' : 'כבוי · מחיר רגיל'}
                      />
                    </div>
                    <Switch
                      checked={state.sale}
                      onChange={(value) => dispatch({ type: 'setSale', value })}
                      label="מבצע השקה"
                      tone="gold"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <RowIcon tone="green">
                        <IconPackage className="size-5" stroke={ICON_STROKE} />
                      </RowIcon>
                      <RowText
                        title="סטטוס מלאי"
                        subtitle={state.stock === 'in' ? 'זמין להזמנה מיידית' : `נותרו ${state.unitsLeft} יחידות`}
                      />
                    </div>
                    <SegmentedControl<StockStatus>
                      options={stockOptions}
                      value={state.stock}
                      onChange={(value) => dispatch({ type: 'setStock', value })}
                      layoutId="sim-stock-pill"
                      ariaLabel="סטטוס מלאי"
                      size="sm"
                    />
                  </div>
                </div>
              </div>

              <LiquidButton size="lg" onClick={simulateOrder} className="mt-4 w-full">
                <IconShoppingCartPlus className="size-5" stroke={ICON_STROKE} />
                הדמה הזמנה חדשה
              </LiquidButton>
            </motion.div>
          ) : (
            <motion.div
              key="blog"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="grid grid-cols-3 gap-2.5">
                <Metric icon={<IconArticle className="size-4" stroke={ICON_STROKE} />} label="פוסטים באתר">
                  <AnimatedNumber value={state.posts.length} />
                </Metric>
                <Metric icon={<IconUsers className="size-4" stroke={ICON_STROKE} />} label="צפיות היום">
                  <AnimatedNumber value={state.viewsToday} />
                </Metric>
                <Metric icon={<IconMessageCircle className="size-4" stroke={ICON_STROKE} />} label="תגובות">
                  <AnimatedNumber value={state.comments} />
                </Metric>
              </div>

              <div className="glass-lite mt-4 rounded-[22px] p-4">
                <label htmlFor="sim-post-title" className="mb-2 block text-[12.5px] font-medium text-white/50">
                  כותרת הפוסט
                </label>
                <input
                  id="sim-post-title"
                  value={state.draftTitle}
                  maxLength={70}
                  onChange={(event) => dispatch({ type: 'setDraftTitle', title: event.target.value })}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') publishPost();
                  }}
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-shadow placeholder:text-white/35 focus:border-brand-blue/60 focus:shadow-[0_0_0_4px_rgb(43_136_216/0.18)]"
                  placeholder="על מה נכתוב היום?"
                />
                <p className="mt-4 mb-2 text-[12.5px] font-medium text-white/50">קטגוריה</p>
                <SegmentedControl<BlogCategory>
                  options={categoryOptions}
                  value={state.draftCategory}
                  onChange={(category) => dispatch({ type: 'setDraftCategory', category })}
                  layoutId="sim-category-pill"
                  ariaLabel="בחירת קטגוריה לפוסט"
                  size="sm"
                  fullWidth
                />
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-[1.4fr_1fr]">
                <LiquidButton size="lg" onClick={publishPost} className="w-full">
                  <IconSend className="size-5 -scale-x-100" stroke={ICON_STROKE} />
                  פרסם עכשיו
                </LiquidButton>
                <LiquidButton size="lg" variant="glass" onClick={simulateComment} className="w-full">
                  <IconMessageCircle className="size-5" stroke={ICON_STROKE} />
                  הדמה תגובה
                </LiquidButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LiquidSurface>
  );
}
