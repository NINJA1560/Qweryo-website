import NumberFlow from '@number-flow/react';
import { cn } from '@/lib/cn';

export interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Digit-by-digit rolling number. Always isolated as LTR with tabular figures so
 * prices and metrics never reorder or jitter inside RTL text.
 */
export function AnimatedNumber({ value, prefix, suffix, className }: AnimatedNumberProps) {
  return (
    <span dir="ltr" className={cn('inline-flex tabular-nums', className)}>
      <NumberFlow
        value={value}
        locales="en-US"
        format={{ maximumFractionDigits: 0 }}
        prefix={prefix}
        suffix={suffix}
      />
    </span>
  );
}

/** "₪349" — rolling shekel price. */
export function AnimatedPrice({ value, className }: { value: number; className?: string }) {
  return <AnimatedNumber value={value} prefix="₪" className={className} />;
}
