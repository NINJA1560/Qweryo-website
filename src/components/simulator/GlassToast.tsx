import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ToastTone = 'green' | 'gold' | 'blue';

const toneClasses: Record<ToastTone, string> = {
  green: 'bg-brand-green/15 text-brand-green',
  gold: 'bg-brand-gold/15 text-brand-gold',
  blue: 'bg-brand-blue/20 text-brand-blue-soft',
};

export interface GlassToastProps {
  tone: ToastTone;
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
}

/** Translucent dark Liquid Glass notification rendered through sonner's toast.custom. */
export function GlassToast({ tone, icon, title, description, meta }: GlassToastProps) {
  return (
    <div
      dir="rtl"
      className="liquid-surface liquid-blur flex w-[min(92vw,380px)] items-start gap-3 rounded-[22px] bg-[rgb(14_18_26/0.72)] p-4 font-sans text-start"
    >
      <span className={cn('grid size-10 shrink-0 place-items-center rounded-2xl', toneClasses[tone])}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[15px] font-semibold text-white">{title}</p>
          {meta ? <span className="shrink-0 text-[12px] font-medium text-white/45">{meta}</span> : null}
        </div>
        {description ? <p className="mt-0.5 text-[13.5px] leading-snug text-white/65">{description}</p> : null}
      </div>
    </div>
  );
}
