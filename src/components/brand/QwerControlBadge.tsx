import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';
import { QweryoEmblem } from './QweryoLogo';

export interface QwerControlBadgeProps {
  className?: string;
  /** Optional Hebrew suffix, e.g. "כלול". */
  note?: string;
}

/** Compact "QWER Control" product badge used on portfolio cards and the QWER Control section. */
export function QwerControlBadge({ className, note }: QwerControlBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] py-1 ps-1.5 pe-2.5 text-[12px] font-semibold text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.18),0_0_0_1px_rgb(255_255_255/0.1)]',
        className,
      )}
    >
      <QweryoEmblem size={16} />
      <span lang="en" dir="ltr" className="font-brand tracking-[-0.01em]">
        {brand.productName}
      </span>
      {note ? <span className="font-medium text-white/55">{note}</span> : null}
    </span>
  );
}
