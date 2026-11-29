import {
  IconArticle,
  IconBell,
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
  type BlogCategory,
  type Device,
  type Mode,
} from './simulatorData';
import type { SimulatorAction, SimulatorState } from './useSimulator';

const ICON_STROKE = 1.5;

const deviceOptions = [
  { value: 'desktop', label: 'תצוגת מחשב', icon: <IconDeviceDesktop className="size-[18px]" stroke={ICON_STROKE} /> },
  { value: 'mobile', label: 'תצוגת טלפון', icon: <IconDeviceMobile className="size-[18px]" stroke={ICON_STROKE} /> },
] as const;

const modeOptions = [
  { value: 'store', label: 'ניהול חנות', icon: <IconBuildingStore className="size-[18px]" stroke={ICON_STROKE} /> },
  { value: 'blog', label: 'ניהול בלוג', icon: <IconArticle className="size-[18px]" stroke={ICON_STROKE} /> },
] as const;

const categoryOptions = (Object.keys(blogCategoryLabels) as BlogCategory[]).map((value) => ({
  value,
  label: blogCategoryLabels[value],
}));

function FieldLabel({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[12.5px] font-medium text-ink/45">{children}</p>;
}

function Metric({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="glass-lite min-w-0 rounded-2xl p-3">
      <div className="flex items-center gap-1.5 text-ink/45">
        <span className="hidden shrink-0 sm:block">{icon}</span>
        <span className="truncate text-[11.5px] font-medium">{label}</span>
      </div>
      <div className="mt-1.5 font-display text-[1.15rem] font-semibold leading-none text-ink sm:text-xl">
        {children}
      </div>
    </div>
  );
}

const rowTone = {
  gold: 'bg-brand-gold/20 text-brand-gold-deep',
  green: 'bg-brand-green/15 text-brand-green-deep',
} as const;

function ToggleRow({
  icon,
  title,
  subtitle,
  checked,
  onChange,
  tone,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  tone: keyof typeof rowTone;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className={cn('grid size-9 shrink-0 place-items-center rounded-xl', rowTone[tone])}>{icon}</span>
        <div className="min-w-0">
          <p className="text-[15px] font-medium text-ink">{title}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={subtitle}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="truncate text-[12.5px] text-ink/50"
            >
              {subtitle}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Switch checked={checked} onChange={onChange} label={title} tone={tone} />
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
      className="grid size-9 place-items-center rounded-full bg-white text-ink shadow-[0_1px_2px_rgb(11_13_18/0.1),0_0_0_1px_rgb(11_13_18/0.04)] transition-opacity disabled:opacity-35"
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
  const simulateOrder = () => {
    if (!state.inStock) {
      dispatch({ type: 'recordWaitlist' });
      toast.custom(
        () => (
          <GlassToast
            tone="gold"
            icon={<IconBell className="size-5" stroke={ICON_STROKE} />}
            title="לקוח הצטרף לרשימת ההמתנה"
            description={`${demoStore.product.name} מסומן כאזל — נשלח לו עדכון כשהמוצר יחזור למלאי.`}
            meta="עכשיו"
          />
        ),
        { duration: 4200 },
      );
      return;
    }

    const amount = state.sale ? salePriceOf(state.price) : state.price;
    const city = orderCities[Math.floor(Math.random() * orderCities.length)];
    const orderId = state.nextOrderId;
    dispatch({ type: 'recordOrder', amount });
    toast.custom(
      () => (
        <GlassToast
          tone="green"
          icon={<IconShoppingCartPlus className="size-5" stroke={ICON_STROKE} />}
          title={
            <>
              הזמנה חדשה התקבלה{' '}
              <span dir="ltr" className="tabular-nums text-ink/45">
                #{orderId}
              </span>
            </>
          }
          description={
            <>
              {demoStore.product.name} ·{' '}
              <span dir="ltr" className="font-semibold tabular-nums text-ink">
                ₪{amount.toLocaleString('en-US')}
              </span>{' '}
              · {city}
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

  const displayPrice = state.sale ? salePriceOf(state.price) : state.price;

  return (
    <LiquidSurface className={cn('rounded-[30px] p-5 sm:p-6', className)}>
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_0_0_1px_rgb(11_13_18/0.05),0_6px_14px_-8px_rgb(11_13_18/0.25)]">
            <QweryoEmblem size={26} />
          </span>
          <div>
            <p lang="en" dir="ltr" className="font-brand text-[17px] font-bold leading-tight tracking-[-0.02em] text-ink">
              {brand.productName}
            </p>
            <p className="text-[13px] text-ink/50">
              לוח בקרה ·{' '}
              <span lang="en" dir="ltr">
                {demoStore.name} Store
              </span>
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-brand-green/12 px-2.5 py-1 text-[12px] font-semibold text-brand-green-deep">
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
            ariaLabel="בחירת מצב ניהול: חנות או בלוג"
            fullWidth
          />
        </div>
      </div>

      <div className="mt-5 min-h-[25rem]">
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
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-[#EEF4FB] to-[#FBF5E1]">
                    <LampArt className="size-10" glow={false} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-ink">{demoStore.product.name}</p>
                    <p dir="ltr" className="text-end text-[12px] text-ink/45 tabular-nums">
                      SKU · {demoStore.product.sku}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[15px] font-medium text-ink">מחיר באתר</p>
                    <p className="text-[12.5px] text-ink/50">
                      {state.sale ? (
                        <>
                          במבצע:{' '}
                          <AnimatedPrice value={displayPrice} className="font-semibold text-brand-gold-deep" />
                        </>
                      ) : (
                        `קפיצות של ₪${PRICE_RULES.step}`
                      )}
                    </p>
                  </div>
                  <div dir="ltr" className="flex items-center gap-1 rounded-full bg-ink/[0.05] p-1">
                    <StepButton
                      onClick={() => dispatch({ type: 'adjustPrice', delta: -PRICE_RULES.step })}
                      disabled={state.price <= PRICE_RULES.min}
                      label="הורדת המחיר"
                    >
                      <IconMinus className="size-4" stroke={2} />
                    </StepButton>
                    <AnimatedPrice
                      value={state.price}
                      className="min-w-[4.75rem] justify-center font-display text-lg font-semibold text-ink"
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

                <div className="mt-2 divide-y divide-ink/[0.06] border-t border-ink/[0.06]">
                  <ToggleRow
                    icon={<IconRosetteDiscount className="size-5" stroke={ICON_STROKE} />}
                    title="מבצע השקה"
                    subtitle={state.sale ? 'פעיל · 20% הנחה מוצגת באתר' : 'כבוי · מחיר רגיל'}
                    checked={state.sale}
                    onChange={(value) => dispatch({ type: 'setSale', value })}
                    tone="gold"
                  />
                  <ToggleRow
                    icon={<IconPackage className="size-5" stroke={ICON_STROKE} />}
                    title="זמין במלאי"
                    subtitle={state.inStock ? 'לקוחות יכולים להזמין' : 'מוצג באתר כ״אזל מהמלאי״'}
                    checked={state.inStock}
                    onChange={(value) => dispatch({ type: 'setStock', value })}
                    tone="green"
                  />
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
                <label htmlFor="sim-post-title" className="mb-2 block text-[12.5px] font-medium text-ink/45">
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
                  className="h-12 w-full rounded-2xl border border-ink/[0.08] bg-white/90 px-4 text-[15px] text-ink shadow-[inset_0_1px_2px_rgb(11_13_18/0.05)] outline-none transition-shadow placeholder:text-ink/35 focus:border-brand-blue/40 focus:shadow-[0_0_0_4px_rgb(43_136_216/0.12)]"
                  placeholder="על מה נכתוב היום?"
                />
                <p className="mt-4 mb-2 text-[12.5px] font-medium text-ink/45">קטגוריה</p>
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
