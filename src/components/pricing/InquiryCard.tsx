import { CheckCircleIcon, GiftIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { toast } from 'sonner';
import { GlassToast } from '@/components/simulator/GlassToast';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { brand } from '@/config/brand';
import { budgetOptions, projectTypeOptions, type BudgetRange, type ProjectType } from '@/data/tiers';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

export interface InquirySelection {
  type: ProjectType;
  budget: BudgetRange;
}

interface InquiryCardProps {
  selection: InquirySelection;
  onSelectionChange: (selection: InquirySelection) => void;
}

interface FieldErrors {
  name?: string;
  contact?: string;
}

const steps = [
  { title: 'שיחת היכרות', text: 'מבינים את העסק, הקהל והמטרות.' },
  { title: 'קונספט ועיצוב', text: 'כיוון עיצובי ראשון — מותאם רק לך.' },
  { title: 'הנדסה והשקה', text: 'בנייה, בדיקות ועלייה לאוויר.' },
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
        active ? 'text-white' : 'bg-white/70 text-ink/70 shadow-[0_0_0_1px_rgb(11_13_18/0.07)] hover:text-ink',
      )}
    >
      {active ? (
        <motion.span
          layoutId={layoutId}
          transition={spring}
          className="absolute inset-0 rounded-full bg-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_8px_18px_-10px_rgb(11_13_18/0.6)]"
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
      <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-medium text-ink/55">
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
            className="overflow-hidden pt-1.5 text-[13px] text-[#B42318]"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const inputClass =
  'h-12 w-full rounded-2xl border border-ink/[0.08] bg-white/90 px-4 text-[15px] text-ink shadow-[inset_0_1px_2px_rgb(11_13_18/0.05)] outline-none transition-shadow placeholder:text-ink/35 focus:border-brand-blue/40 focus:shadow-[0_0_0_4px_rgb(43_136_216/0.12)] aria-[invalid=true]:border-[#B42318]/40';

/** Project launch card — selectable type pills and instant confirmation. */
export function InquiryCard({ selection, onSelectionChange }: InquiryCardProps) {
  const id = useId().replace(/:/g, '');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState<{ name: string; typeLabel: string } | null>(null);

  const typeLabel = projectTypeOptions.find((option) => option.value === selection.type)?.label ?? '';
  const includesControl = selection.budget === 'over';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'נא להזין שם מלא.';
    if (!isValidContact(contact)) nextErrors.contact = 'נא להזין מספר טלפון או אימייל תקינים.';
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.contact) return;

    const budgetLabel = budgetOptions.find((option) => option.value === selection.budget)?.label ?? '';
    const summary = [
      `פנייה חדשה מאתר ${brand.brandNameEn}`,
      `שם: ${name.trim()}`,
      `פרטי קשר: ${contact.trim()}`,
      `סוג פרויקט: ${typeLabel}`,
      `תקציב: ${budgetLabel}`,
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
        `פנייה חדשה — ${typeLabel}`,
      )}&body=${encodeURIComponent(summary)}`;
    }

    setSubmitted({ name: name.trim(), typeLabel });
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
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_0%_0%,rgb(43_136_216/0.10),transparent_40%),radial-gradient(circle_at_100%_100%,rgb(90_193_90/0.10),transparent_40%)]"
      />
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h3 id="contact-title" className="font-display text-[2rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            בוא נבנה את הדבר הבא.
          </h3>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/60 md:text-lg">
            ספר לנו בכמה מילים על הפרויקט — ונחזור אליך עם כיוון ראשוני והצעה מותאמת.
          </p>
          <ol className="mt-10 flex flex-col gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/85 font-display text-[15px] font-semibold text-brand-blue-deep shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_0_0_1px_rgb(11_13_18/0.06)]">
                  {index + 1}
                </span>
                <div>
                  <p className="text-[16px] font-semibold text-ink">{step.title}</p>
                  <p className="mt-0.5 text-[14.5px] text-ink/55">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[1.05rem] font-medium text-brand-blue-deep">{brand.slogan}</p>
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
                  className="grid size-20 place-items-center rounded-[26px] bg-brand-green/15 text-brand-green-deep shadow-[inset_0_1px_1px_rgb(255_255_255/0.9)]"
                >
                  <CheckCircleIcon weight="duotone" className="size-11" />
                </motion.span>
                <h4 className="mt-7 font-display text-[1.75rem] font-semibold text-ink">הפנייה התקבלה!</h4>
                <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-ink/60">
                  תודה, {submitted.name}. נחזור אליך בהקדם עם כיוון ראשוני לפרויקט.
                </p>
                <span className="mt-4 rounded-full bg-ink/[0.05] px-3 py-1 text-[13px] font-medium text-ink/60">
                  סוג הפרויקט: {submitted.typeLabel}
                </span>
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
                  <legend className="mb-3 text-[13px] font-medium text-ink/55">סוג הפרויקט</legend>
                  <div className="flex flex-wrap gap-2">
                    {projectTypeOptions.map((option) => (
                      <Pill
                        key={option.value}
                        layoutId={`${id}-type`}
                        active={selection.type === option.value}
                        onClick={() => onSelectionChange({ ...selection, type: option.value })}
                      >
                        {option.label}
                      </Pill>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-3 text-[13px] font-medium text-ink/55">תקציב משוער</legend>
                  <div className="flex flex-wrap gap-2">
                    {budgetOptions.map((option) => (
                      <Pill
                        key={option.value}
                        layoutId={`${id}-budget`}
                        active={selection.budget === option.value}
                        onClick={() => onSelectionChange({ ...selection, budget: option.value })}
                      >
                        {option.label}
                      </Pill>
                    ))}
                  </div>
                  <AnimatePresence initial={false}>
                    {includesControl ? (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <span className="mt-3 flex items-center gap-2 rounded-2xl bg-brand-gold/15 px-3.5 py-2.5 text-[14px] font-medium text-ink/80">
                          <GiftIcon weight="duotone" className="size-5 shrink-0 text-brand-gold-deep" />
                          <span>
                            הפרויקט שלך כולל את אפליקציית{' '}
                            <span lang="en" className="whitespace-nowrap font-brand font-semibold">
                              {brand.productName}
                            </span>{' '}
                            למחשב ולטלפון.
                          </span>
                        </span>
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </fieldset>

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
                    placeholder="מה בונים? למי? ומה חשוב לך שיקרה?"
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
