import type { ReactNode } from 'react';
import Balancer from 'react-wrap-balancer';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

export interface SectionHeadingProps {
  eyebrow: ReactNode;
  eyebrowIcon?: ReactNode;
  title: ReactNode;
  titleId?: string;
  description?: ReactNode;
  align?: 'center' | 'start';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  titleId,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <Reveal className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      <span className="glass-lite inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink/70">
        {eyebrowIcon}
        {eyebrow}
      </span>
      <h2 id={titleId} className="mt-6 font-display text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-5xl md:text-[3.35rem]">
        <Balancer>{title}</Balancer>
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-5 text-lg leading-relaxed text-ink/60 md:text-xl',
            centered && 'mx-auto max-w-2xl',
          )}
        >
          <Balancer>{description}</Balancer>
        </p>
      ) : null}
    </Reveal>
  );
}
