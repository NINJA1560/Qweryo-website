import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  tone?: 'green' | 'gold' | 'blue';
  className?: string;
}

const tones = {
  green: 'bg-brand-green',
  gold: 'bg-brand-gold',
  blue: 'bg-brand-blue',
} as const;

/** iOS-style switch. Logical alignment, so "on" mirrors correctly in RTL. */
export function Switch({ checked, onChange, label, tone = 'green', className }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-[30px] w-[50px] shrink-0 items-center rounded-full p-[3px] transition-colors duration-300',
        checked ? tones[tone] : 'bg-ink/[0.13]',
        checked ? 'justify-end' : 'justify-start',
        className,
      )}
    >
      <motion.span
        layout
        transition={spring}
        className="block size-6 rounded-full bg-white shadow-[0_2px_6px_rgb(11_13_18/0.22),0_0_0_0.5px_rgb(11_13_18/0.04)]"
      />
    </button>
  );
}
