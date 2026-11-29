import type { ReactNode } from 'react';
import Balancer from 'react-wrap-balancer';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

export interface SectionHeadingProps {
  /** Small plain label above the title. */
  eyebrow?: ReactNode;
  title: ReactNode;
  titleId?: string;
  description?: ReactNode;
  align?: 'start' | 'center';
  className?: string;
}

/** Editorial section heading — start-aligned by default, no pills, icons or numbering. */
export function SectionHeading({ eyebrow, title, titleId, description, align = 'start', className }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <Reveal className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? <p className="text-[14.5px] font-medium text-brand-blue-soft">{eyebrow}</p> : null}
      <h2
        id={titleId}
        className="mt-3 font-display text-[2rem] font-semibold leading-[1.18] tracking-[-0.02em] text-white sm:text-[2.5rem] md:text-[2.85rem]"
      >
        <Balancer>{title}</Balancer>
      </h2>
      {description ? (
        <p className={cn('mt-5 max-w-2xl text-lg leading-relaxed text-white/60', centered && 'mx-auto')}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
