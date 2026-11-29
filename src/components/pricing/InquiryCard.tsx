import { CheckCircleIcon, GiftIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { IconCalculator, IconX } from '@tabler/icons-react';
import { ArrowLeft, ChevronDown, RotateCcw } from 'lucide-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { toast } from 'sonner';
import { GlassToast } from '@/components/simulator/GlassToast';
import { Flash } from '@/components/ui/Flash';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { brand } from '@/config/brand';
import { findPlan, includesQwerControl, planLabel, plansFor, pricingModes } from '@/data/pricing';
import { cn } from '@/lib/cn';
import { formatILS } from '@/lib/format';
import { spring } from '@/lib/motion';
import { useInquiry } from './InquiryContext';

interface FieldErrors {
  name?: string;
  contact?: string;
}

const steps = [
  { title: 'שיחת היכרות', text: 'מבינים את העסק, הצרכים והסגנון שאתה אוהב.' },
  { title: 'אפיון ועיצוב', text: 'כיוון ראשון — בדיוק לפי החזון שלך.' },
  { title: 'פיתוח והשקה', text: 'בנייה, בדיקות ועלייה לאוויר.' },
] as const;

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  const digits = trimmed.replace(/\D/g, '');
  const phone = /^[+\d][\d\s()-]{7,}$/.test(trimmed) && digits.length >= 9 && digits.length <= 15;
  return email || phone;
}

function Pill({
  active,
  onClick,
  children,
  layoutId,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  layoutId: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'relative rounded-full px-4 py-2.5 text-[14.5px] font-medium transition-colors duration-300',
        active
          ? 'text-ink'
          : 'bg-white/[0.05] text-white/70 shadow-[0_0_0_1px_rgb(255_255_255/0.1)] hover:bg-white/[0.08] hover:text-white',
      )}
    >
      {active ? (
        <motion.span
          layoutId={layoutId}
          transition={spring}
          className="absolute inset-0 rounded-full bg-pearl shadow-[inset_0_-1px_0_rgb(11_13_18/0.12),0_8px_22px_-10px_rgb(255_255_255/0.45)]"
        />
      ) : null}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

function TextField({
  label,
  error,
  children,
  htmlFor,
}: {
  label: string;
  error?: string;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-medium text-white/55">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${htmlFor}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1.5 text-[13px] text-[#FF8A80]"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const inputClass =
  'h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-[15px] text-white shadow-[inset_0_1px_2px_rgb(0_0_0/0.35)] outline-none transition-shadow placeholder:text-white/35 focus:border-brand-blue/60 focus:shadow-[0_0_0_4px_rgb(43_136_216/0.18)] aria-[invalid=true]:border-[#FF8A80]/50';

/** Project launch card — domain pills, pre-filled plan / calculator estimate and instant confirmation. */
export function InquiryCard() {
  const { selection, setSelection: onSelectionChange } = useInquiry();
  const id = useId().replace(/:/g, '');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState<{ name: string; planName: string } | null>(null);

  const plan = selection.planId ? findPlan(selection.planId) : undefined;
  const estimate = selection.estimate;
  const modeLabel = pricingModes.find((item) => item.value === selection.mode)?.label ?? '';
  const modePlans = plansFor(selection.mode);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'נא להזין שם מלא.';
    if (!isValidContact(contact)) nextErrors.contact = 'נא להזין מספר טלפון או אימייל תקינים.';
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.contact) return;

    const summary = [
      `פנייה חדשה מאתר ${brand.brandNameEn}`,
      `שם: ${name.trim()}`,
      `פרטי קשר: ${contact.trim()}`,
      `תחום: ${modeLabel}`,
      `מסלול: ${plan ? planLabel(plan) : 'עדיין לא נבחר'}`,
      estimate
        ? `מהמחשבון: ${estimate.projectTypeLabel} · הצעת סוכנות ${formatILS(estimate.agencyPrice)} · מחיר QWERYO משוער ${formatILS(estimate.qweryoPrice)} · חיסכון ${formatILS(estimate.savedAmount)}`
        : '',
      message.trim() ? `פרטים: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    if (brand.contact.whatsapp) {
      window.open(
        `https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent(summary)}`,
        '_blank',
        'noopener,noreferrer',
      );
    } else if (brand.contact.email) {
      window.location.href = `mailto:${brand.contact.email}?subject=${encodeURIComponent(
        `פנייה חדשה — ${plan?.name ?? modeLabel}`,
      )}&body=${encodeURIComponent(summary)}`;
    }

    setSubmitted({ name: name.trim(), planName: plan?.name ?? '' });
    toast.custom(
      () => (
        <GlassToast
          tone="green"
          icon={<CheckCircleIcon weight="duotone" className="size-5" />}
          title="הפנייה התקבלה"
          description="תודה! נחזור אליך בהקדם עם כיוון ראשוני לפרויקט."
          meta="עכשיו"
        />
      ),
      { duration: 4500 },
    );
  };

  const reset = () => {
    setSubmitted(null);
    setName('');
    setContact('');
    setMessage('');
    setErrors({});
  };

  return (
    <LiquidSurface className="overflow-hidden rounded-[34px] p-6 sm:p-8 md:p-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_0%_0%,rgb(43_136_216/0.14),transparent_42%),radial-gradient(circle_at_100%_100%,rgb(90_193_90/0.12),transparent_42%)]"
      />
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h3
            id="contact-title"
            className="font-display text-[2rem] font-semibold leading-[1.15] tracking-[-0.02em] text-white md:text-[2.5rem]"
          >
            בוא נבנה את הדבר הבא.
          </h3>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-white/60 md:text-lg">
            ספר לנו בכמה מילים על הפרויקט — ונחזור אליך עם כיוון ראשוני והצעה מותאמת.
          </p>
          <ol className="mt-10 flex flex-col gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/[0.07] font-display text-[15px] font-semibold text-brand-blue-soft shadow-[inset_0_1px_1px_rgb(255_255_255/0.18),0_0_0_1px_rgb(255_255_255/0.1)]">
                  {index + 1}
                </span>
                <div>
                  <p className="text-[16px] font-semibold text-white">{step.title}</p>
                  <p className="mt-0.5 text-[14.5px] text-white/55">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[1.05rem] font-medium text-brand-blue-soft">{brand.slogan}</p>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={spring}
                role="status"
                className="glass-lite flex h-full min-h-[30rem] flex-col items-center justify-center rounded-[28px] p-8 text-center"
              >
                <motion.span
                  initial={{ scale: 0.4, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ ...spring, delay: 0.1 }}
                  className="grid size-20 place-items-center rounded-[26px] bg-brand-green/15 text-brand-green shadow-[inset_0_1px_1px_rgb(255_255_255/0.2)]"
                >
                  <CheckCircleIcon weight="duotone" className="size-11" />
                </motion.span>
                <h4 className="mt-7 font-display text-[1.75rem] font-semibold text-white">הפנייה התקבלה!</h4>
                <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-white/60">
                  תודה, {submitted.name}. נחזור אליך בהקדם עם כיוון ראשוני לפרויקט.
                </p>
                {submitted.planName ? (
                  <span className="mt-4 rounded-full bg-white/[0.07] px-3 py-1 text-[13px] font-medium text-white/65">
                    המסלול שנבחר:{' '}
                    <span lang="en" dir="ltr" className="font-brand font-semibold text-white">
                      {submitted.planName}
                    </span>
                  </span>
                ) : null}
                <LiquidButton variant="glass" onClick={reset} className="mt-8">
                  <RotateCcw className="size-4" />
                  שליחת פנייה נוספת
                </LiquidButton>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                aria-labelledby="contact-title"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={spring}
                className="flex flex-col gap-7"
              >
                <fieldset>
                  <legend className="mb-3 text-[13px] font-medium text-white/55">תחום הפרויקט</legend>
                  <div className="flex flex-wrap gap-2">
                    {pricingModes.map((option) => (
                      <Pill
                        key={option.value}
                        layoutId={`${id}-mode`}
                        active={selection.mode === option.value}
                        onClick={() => {
                          if (option.value === selection.mode) return;
                          onSelectionChange({ mode: option.value, planId: '' });
                        }}
                      >
                        {option.label}
                      </Pill>
                    ))}
                  </div>
                </fieldset>

                <AnimatePresence initial={false}>
                  {estimate ? (
                    <motion.div
                      key="estimate"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="-my-2 overflow-hidden"
                    >
                      <Flash trigger={estimate.qweryoPrice} className="my-2 rounded-2xl">
                        <div className="flex items-start gap-3 rounded-2xl bg-brand-green/10 p-3.5 shadow-[0_0_0_1px_rgb(90_193_90/0.25)]">
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-green/15 text-brand-green">
                            <IconCalculator className="size-5" stroke={1.5} />
                          </span>
                          <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-white/80">
                            <p className="font-semibold text-white">ההצעה שנעלת במחשבון · {estimate.projectTypeLabel}</p>
                            <p className="tabular-nums">
                              מחיר QWERYO משוער{' '}
                              <span dir="ltr" className="font-semibold text-white">
                                {formatILS(estimate.qweryoPrice)}
                              </span>{' '}
                              · חיסכון של{' '}
                              <span dir="ltr" className="font-semibold text-brand-green">
                                {formatILS(estimate.savedAmount)}
                              </span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectionChange({ ...selection, estimate: undefined })}
                            aria-label="הסרת ההצעה מהמחשבון"
                            className="grid size-8 shrink-0 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white"
                          >
                            <IconX className="size-4" stroke={2} />
                          </button>
                        </div>
                      </Flash>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div>
                  <label htmlFor={`${id}-plan`} className="mb-2 block text-[13px] font-medium text-white/55">
                    המסלול שבחרת
                  </label>
                  <Flash trigger={selection.planId} className="rounded-2xl">
                    <div className="relative">
                      <select
                        id={`${id}-plan`}
                        value={selection.planId}
                        onChange={(event) => onSelectionChange({ ...selection, planId: event.target.value })}
                        className={cn(inputClass, 'appearance-none pe-11 tabular-nums')}
                      >
                        <option value="">עדיין לא בטוח — נשמח לייעץ</option>
                        {modePlans.map((item) => (
                          <option key={item.id} value={item.id}>
                            {planLabel(item)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden
                        className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-white/50"
                      />
                    </div>
                  </Flash>
                  <AnimatePresence initial={false}>
                    {plan && includesQwerControl(plan) ? (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <span className="mt-3 flex items-center gap-2 rounded-2xl bg-brand-gold/10 px-3.5 py-2.5 text-[14px] font-medium text-white/85 shadow-[0_0_0_1px_rgb(242_202_56/0.2)]">
                          <GiftIcon weight="duotone" className="size-5 shrink-0 text-brand-gold" />
                          <span>
                            המסלול כולל את{' '}
                            <span lang="en" className="whitespace-nowrap font-brand font-semibold">
                              {brand.productName}
                              {plan.qwerControlPro ? ' Pro' : ''}
                            </span>{' '}
                            למחשב ולטלפון.
                          </span>
                        </span>
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="שם מלא" htmlFor={`${id}-name`} error={errors.name}>
                    <input
                      id={`${id}-name`}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${id}-name-error` : undefined}
                      className={inputClass}
                      placeholder="איך קוראים לך?"
                    />
                  </TextField>
                  <TextField label="טלפון או אימייל" htmlFor={`${id}-contact`} error={errors.contact}>
                    <input
                      id={`${id}-contact`}
                      value={contact}
                      onChange={(event) => setContact(event.target.value)}
                      autoComplete="email"
                      inputMode="email"
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? `${id}-contact-error` : undefined}
                      className={inputClass}
                      placeholder="לאן לחזור אליך?"
                    />
                  </TextField>
                </div>

                <TextField label="ספר לנו על הפרויקט (לא חובה)" htmlFor={`${id}-message`}>
                  <textarea
                    id={`${id}-message`}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    rows={3}
                    className={cn(inputClass, 'h-auto min-h-28 resize-none py-3 leading-relaxed')}
                    placeholder="מה בונים? למי? איזה סגנון אתה אוהב?"
                  />
                </TextField>

                <LiquidButton type="submit" size="lg" className="w-full sm:w-auto sm:self-start">
                  שלח פנייה
                  <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/liquid-btn:-translate-x-1" />
                </LiquidButton>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </LiquidSurface>
  );
}
