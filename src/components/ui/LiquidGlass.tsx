import { motion, type HTMLMotionProps } from 'framer-motion';
import { forwardRef, type ReactNode } from 'react';
import { usePointerLight } from '@/hooks/usePointerLight';
import { cn } from '@/lib/cn';
import type { ClaimableZone } from '@/lib/interaction';
import { spring } from '@/lib/motion';

/* ------------------------------------------------------------------ */
/*  <LiquidGlassSurface>                                               */
/* ------------------------------------------------------------------ */

export type LiquidGlassSurfaceProps = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode;
  /** Backdrop blur. Keep false for surfaces nested inside another blurred surface. */
  blur?: boolean;
  /** Cursor-tracked specular border and interior light. */
  sheen?: boolean;
  /**
   * Territory the surface claims while the cursor is on it. Panels are 'card' by default, which
   * rests the page grid beneath them; 'global' lets the grid keep reacting, refracted by the glass.
   */
  zone?: ClaimableZone | 'global';
};

export const LiquidGlassSurface = forwardRef<HTMLDivElement, LiquidGlassSurfaceProps>(function LiquidGlassSurface(
  { blur = true, sheen = true, zone = 'card', className, children, onPointerEnter, onPointerLeave, ...rest },
  ref,
) {
  const claimed = zone === 'global' ? undefined : zone;
  const lightProps = usePointerLight<HTMLDivElement>(
    ref,
    { onPointerEnter, onPointerLeave },
    { light: sheen, zone: claimed },
  );

  return (
    <motion.div
      {...rest}
      {...lightProps}
      data-interaction-zone={claimed}
      className={cn('liquid-surface', blur && 'liquid-blur', className)}
    >
      {sheen ? <span aria-hidden className="liquid-sheen" /> : null}
      {children}
    </motion.div>
  );
});

/* ------------------------------------------------------------------ */
/*  <LiquidCard>                                                       */
/* ------------------------------------------------------------------ */

export type LiquidCardProps = LiquidGlassSurfaceProps & {
  /** Gentle spring lift on hover. */
  interactive?: boolean;
};

export const LiquidCard = forwardRef<HTMLDivElement, LiquidCardProps>(function LiquidCard(
  { interactive = true, className, ...rest },
  ref,
) {
  return (
    <LiquidGlassSurface
      ref={ref}
      whileHover={interactive ? { y: -4 } : undefined}
      transition={spring}
      className={cn('rounded-[28px] p-7 md:p-9', className)}
      {...rest}
    />
  );
});

/* ------------------------------------------------------------------ */
/*  <LiquidButton> / <LiquidLink>                                      */
/* ------------------------------------------------------------------ */

export type LiquidButtonVariant = 'primary' | 'glass' | 'ghost';
export type LiquidButtonSize = 'sm' | 'md' | 'lg';

const base =
  'group/liquid-btn relative isolate inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] outline-none transition-[background-color,box-shadow,color,opacity] duration-300 disabled:opacity-45';

const variants: Record<LiquidButtonVariant, string> = {
  primary:
    'bg-pearl text-ink shadow-[inset_0_-1px_0_rgb(11_13_18/0.12),0_10px_28px_-14px_rgb(255_255_255/0.3)] hover:bg-white hover:shadow-[inset_0_-1px_0_rgb(11_13_18/0.12),0_14px_32px_-14px_rgb(255_255_255/0.42)]',
  glass: 'liquid-surface text-white hover:bg-white/[0.1]',
  ghost: 'text-white/70 hover:bg-white/[0.06] hover:text-white',
};

const sizes: Record<LiquidButtonSize, string> = {
  sm: 'h-9 px-4 text-[14px]',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-[3.25rem] px-7 text-base',
};

export function liquidButtonClasses(
  variant: LiquidButtonVariant = 'primary',
  size: LiquidButtonSize = 'md',
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type SharedButtonProps = {
  variant?: LiquidButtonVariant;
  size?: LiquidButtonSize;
  children?: ReactNode;
};

export type LiquidButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & SharedButtonProps;

export const LiquidButton = forwardRef<HTMLButtonElement, LiquidButtonProps>(function LiquidButton(
  { variant = 'primary', size = 'md', className, children, type = 'button', onPointerEnter, onPointerLeave, ...rest },
  ref,
) {
  const lightProps = usePointerLight<HTMLButtonElement>(
    ref,
    { onPointerEnter, onPointerLeave },
    { light: variant !== 'ghost' },
  );

  return (
    <motion.button
      type={type}
      whileHover={rest.disabled ? undefined : { y: -1 }}
      whileTap={rest.disabled ? undefined : { scale: 0.97 }}
      transition={spring}
      {...rest}
      {...lightProps}
      className={liquidButtonClasses(variant, size, className)}
    >
      {variant === 'glass' ? <span aria-hidden className="liquid-sheen" /> : null}
      {variant === 'primary' ? <span aria-hidden className="liquid-sheen-primary" /> : null}
      {children}
    </motion.button>
  );
});

export type LiquidLinkProps = Omit<HTMLMotionProps<'a'>, 'children'> & SharedButtonProps;

export const LiquidLink = forwardRef<HTMLAnchorElement, LiquidLinkProps>(function LiquidLink(
  { variant = 'primary', size = 'md', className, children, onPointerEnter, onPointerLeave, ...rest },
  ref,
) {
  const lightProps = usePointerLight<HTMLAnchorElement>(
    ref,
    { onPointerEnter, onPointerLeave },
    { light: variant === 'glass' },
  );

  return (
    <motion.a
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={spring}
      {...rest}
      {...lightProps}
      className={liquidButtonClasses(variant, size, className)}
    >
      {variant === 'glass' ? <span aria-hidden className="liquid-sheen" /> : null}
      {children}
    </motion.a>
  );
});
