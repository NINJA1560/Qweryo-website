import { CheckCircleIcon, GiftIcon } from '@phosphor-icons/react';
import { IconBrandWhatsapp, IconCalculator, IconX } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { toast } from 'sonner';
import { GlassToast } from '@/components/simulator/GlassToast';
import { Flash } from '@/components/ui/Flash';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { brand, whatsappNumber } from '@/config/brand';
import { findPlan, includesQwerControl, planLabel, pricingModes } from '@/data/pricing';
import { cn } from '@/lib/cn';
import { formatILS } from '@/lib/format';
import { spring } from '@/lib/motion';
import { useInquiry } from './InquiryContext';

interface FieldErrors {
  name?: string;
  phone?: string;
}

const AVATAR_SRC = '/images/founder-avatar.webp';

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return /^[+\d][\d\s()-]{7,}$/.test(value.trim()) && digits.length >= 9 && digits.length <= 15;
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

function ContextChip({
  icon,
  tone,
  title,
  children,
  onRemove,
  removeLabel,
}: {
  icon: ReactNode;
  tone: 'green' | 'blue';
  title: ReactNode;
  children?: ReactNode;
  onRemove: () => void;
  removeLabel: string;
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-2xl p-3.5',
        tone === 'green' ? 'bg-brand-green/10 shadow-[0_0_0_1px_rgb(90_193_90/0.22)]' : 'bg-white/[0.04] shadow-[0_0_0_1px_rgb(255_255_255/0.1)]',
      )}
    >
      <span
        className={cn(
          'grid size-9 shrink-0 place-items-center rounded-xl',
          tone === 'green' ? 'bg-brand-green/15 text-brand-green' : 'bg-brand-blue/15 text-brand-blue-soft',
        )}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-white/80">
        <p className="font-semibold text-white">{title}</p>
        {children}
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="grid size-8 shrink-0 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white"
      >
        <IconX className="size-4" stroke={2} />
      </button>
    </div>
  );
}

const inputClass =
  'h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-[15px] text-white shadow-[inset_0_1px_2px_rgb(0_0_0/0.35)] outline-none transition-shadow placeholder:text-white/35 focus:border-brand-blue/60 focus:shadow-[0_0_0_4px_rgb(43_136_216/0.18)] aria-[invalid=true]:border-[#FF8A80]/50';

/** Direct line to Avraham — WhatsApp first, plus a 3-field quick callback form with all pre-fills. */
export function InquiryCard() {
  const { selection, setSelection } = useInquiry();
  const id = useId().replace(/:/g, '');
  const phoneRef = useRef<HTMLInputElement>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [building, setBuilding] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState<string | null>(null);

  const plan = selection.planId ? findPlan(selection.planId) : undefined;
  const estimate = selection.estimate;
  const modeLabel = pricingModes.find((item) => item.value === selection.mode)?.label ?? '';

  const contextLines = [
    plan ? `מסלול: ${planLabel(plan)}` : '',
    estimate
      ? `מהמחשבון: ${estimate.projectTypeLabel} · הצעת סוכנות ${formatILS(estimate.agencyPrice)} · מחיר QWERYO משוער ${formatILS(estimate.qweryoPrice)} · חיסכון ${formatILS(estimate.savedAmount)}`
      : '',
  ].filter(Boolean);

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        ['היי אברהם, הגעתי מהאתר של QWERYO.', ...contextLines, 'אשמח לדבר על פרויקט.'].join('\n'),
      )}`
    : '';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'איך לפנות אליכם?';
    if (!isValidPhone(phone)) nextErrors.phone = 'נא להזין מספר טלפון תקין.';
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) return;

    const summary = [
      `פנייה חדשה מאתר ${brand.brandNameEn}`,
      `שם: ${name.trim()}`,
      `טלפון: ${phone.trim()}`,
      building.trim() ? `מה בונים: ${building.trim()}` : '',
      modeLabel ? `תחום: ${modeLabel}` : '',
      ...contextLines,
    ]
      .filter(Boolean)
      .join('\n');

    if (whatsappNumber) {
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`, '_blank', 'noopener,noreferrer');
    } else if (brand.contact.email) {
      window.location.href = `mailto:${brand.contact.email}?subject=${encodeURIComponent(
        `פנייה חדשה — ${name.trim()}`,
      )}&body=${encodeURIComponent(summary)}`;
    }

    setSubmitted(name.trim());
    toast.custom(
      () => (
        <GlassToast
          tone="green"
          icon={<CheckCircleIcon weight="duotone" className="size-5" />}
          title="קיבלתי, תודה!"
          description="אחזור אליכם אישית בהקדם."
          meta="עכשיו"
        />
      ),
      { duration: 4500 },
    );
  };

  const reset = () => {
    setSubmitted(null);
    setName('');
    setPhone('');
    setBuilding('');
    setErrors({});
  };

  return (
    <LiquidSurface className="overflow-hidden rounded-[34px] p-6 sm:p-8 md:p-12">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Direct line */}
        <div className="flex flex-col">
          <div className="flex items-center gap-4">
            <span className="relative shrink-0">
              {avatarFailed ? (
                <span className="grid size-16 place-items-center rounded-full bg-white/[0.08] font-display text-xl font-semibold text-white">
                  א
                </span>
              ) : (
                <img
                  src={AVATAR_SRC}
                  alt={brand.founder.nameHe}
                  width={64}
                  height={64}
                  loading="lazy"
                  onError={() => setAvatarFailed(true)}
                  className="size-16 rounded-full object-cover shadow-[0_0_0_1px_rgb(255_255_255/0.14)]"
                />
              )}
              <span className="absolute end-0.5 bottom-0.5 size-3.5 rounded-full border-2 border-obsidian-raised bg-brand-green" />
            </span>
            <div>
              <h3 id="contact-title" className="font-display text-[1.45rem] font-semibold leading-tight text-white md:text-[1.7rem]">
                דברו איתי ישירות — {brand.founder.nameHe}
              </h3>
              <p className="mt-1 text-[15px] text-white/60">עונה אישית בוואטסאפ ובטלפון, בלי אנשי מכירות באמצע.</p>
            </div>
          </div>

          <div className="mt-9">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group/wa flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-brand-green px-6 py-3 text-center text-[16px] leading-snug font-semibold text-ink shadow-[inset_0_-1px_0_rgb(0_0_0/0.18),0_14px_32px_-16px_rgb(90_193_90/0.6)] transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
              >
                <IconBrandWhatsapp className="size-6" stroke={1.75} />
                שלח לי הודעה בוואטסאפ
                <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/wa:-translate-x-1" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => phoneRef.current?.focus()}
                className="group/wa flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-brand-green px-6 py-3 text-center text-[16px] leading-snug font-semibold text-ink shadow-[inset_0_-1px_0_rgb(0_0_0/0.18),0_14px_32px_-16px_rgb(90_193_90/0.6)] transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
              >
                <IconBrandWhatsapp className="size-6" stroke={1.75} />
                השאירו מספר — אחזור אליכם בוואטסאפ
                <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/wa:-translate-x-1" />
              </button>
            )}
          </div>

          <p className="mt-6 text-[15px] leading-relaxed text-white/55">
            מעדיפים שאחזור אליכם? השאירו שם וטלפון בטופס — ואני מתקשר.
          </p>
          <p className="mt-auto pt-10 text-[1.02rem] font-medium text-brand-blue-soft">{brand.slogan}</p>
        </div>

        {/* Quick callback */}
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
                className="glass-lite flex h-full min-h-[26rem] flex-col items-center justify-center rounded-[28px] p-8 text-center"
              >
                <span className="grid size-20 place-items-center rounded-[26px] bg-brand-green/15 text-brand-green">
                  <CheckCircleIcon weight="duotone" className="size-11" />
                </span>
                <h4 className="mt-7 font-display text-[1.6rem] font-semibold text-white">תודה, {submitted}!</h4>
                <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-white/60">
                  קיבלתי את הפרטים ואחזור אליכם אישית בהקדם.
                </p>
                <LiquidButton variant="glass" onClick={reset} className="mt-8">
                  <RotateCcw className="size-4" />
                  שליחה נוספת
                </LiquidButton>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                aria-labelledby={`${id}-form-title`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={spring}
                className="flex flex-col gap-5"
              >
                <p id={`${id}-form-title`} className="text-[15px] font-semibold text-white">
                  או השאירו פרטים ואחזור אליכם
                </p>

                <AnimatePresence initial={false}>
                  {plan ? (
                    <motion.div
                      key={`plan-${plan.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="-my-1 overflow-hidden"
                    >
                      <Flash trigger={plan.id} className="my-1 rounded-2xl">
                        <ContextChip
                          tone="blue"
                          icon={<GiftIcon weight="duotone" className="size-5" />}
                          title={
                            <>
                              המסלול שבחרתם:{' '}
                              <span lang="en" dir="ltr" className="font-brand">
                                {plan.name}
                              </span>
                            </>
                          }
                          onRemove={() => setSelection({ ...selection, planId: '' })}
                          removeLabel="הסרת המסלול"
                        >
                          {includesQwerControl(plan) ? (
                            <p className="text-white/70">
                              כולל את{' '}
                              <span lang="en" className="whitespace-nowrap font-brand font-semibold">
                                {brand.productName}
                                {plan.qwerControlPro ? ' Pro' : ''}
                              </span>{' '}
                              למחשב ולטלפון.
                            </p>
                          ) : null}
                        </ContextChip>
                      </Flash>
                    </motion.div>
                  ) : null}
                  {estimate ? (
                    <motion.div
                      key="estimate"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="-my-1 overflow-hidden"
                    >
                      <Flash trigger={estimate.qweryoPrice} className="my-1 rounded-2xl">
                        <ContextChip
                          tone="green"
                          icon={<IconCalculator className="size-5" stroke={1.5} />}
                          title={<>ההצעה שנעלתם במחשבון · {estimate.projectTypeLabel}</>}
                          onRemove={() => setSelection({ ...selection, estimate: undefined })}
                          removeLabel="הסרת ההצעה מהמחשבון"
                        >
                          <p className="tabular-nums">
                            מחיר משוער{' '}
                            <span dir="ltr" className="font-semibold text-white">
                              {formatILS(estimate.qweryoPrice)}
                            </span>{' '}
                            · חיסכון של{' '}
                            <span dir="ltr" className="font-semibold text-brand-green">
                              {formatILS(estimate.savedAmount)}
                            </span>
                          </p>
                        </ContextChip>
                      </Flash>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="שם" htmlFor={`${id}-name`} error={errors.name}>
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
                  <TextField label="טלפון" htmlFor={`${id}-phone`} error={errors.phone}>
                    <input
                      id={`${id}-phone`}
                      ref={phoneRef}
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
                      className={cn(inputClass, 'tabular-nums')}
                      placeholder="050-0000000"
                    />
                  </TextField>
                </div>

                <TextField label="מה בונים?" htmlFor={`${id}-building`}>
                  <textarea
                    id={`${id}-building`}
                    value={building}
                    onChange={(event) => setBuilding(event.target.value)}
                    rows={3}
                    className={cn(inputClass, 'h-auto min-h-28 resize-none py-3 leading-relaxed')}
                    placeholder="למשל: חנות אונליין לתכשיטים עם סליקה ומשלוחים"
                  />
                </TextField>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <LiquidButton type="submit" size="lg" className="w-full sm:w-auto">
                    שליחה
                    <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover/liquid-btn:-translate-x-1" />
                  </LiquidButton>
                  <span className="text-[13.5px] text-white/50">אחזור אליכם אישית, בלי אנשי מכירות.</span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </LiquidSurface>
  );
}
