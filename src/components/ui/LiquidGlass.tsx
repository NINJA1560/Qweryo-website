import { motion, type HTMLMotionProps } from 'framer-motion';
import {
  forwardRef,
  useCallback,
  useRef,
  type ForwardedRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

/* ------------------------------------------------------------------ */
/*  Pointer / touch light-sheen tracking                               */
/* ------------------------------------------------------------------ */

type SheenHandlers<T extends HTMLElement> = {
  onPointerMove?: (event: ReactPointerEvent<T>) => void;
  onPointerEnter?: (event: ReactPointerEvent<T>) => void;
  onPointerLeave?: (event: ReactPointerEvent<T>) => void;
};

/**
 * Writes --mx / --my / --sheen CSS variables straight to the element (no React
 * re-render), so the radial highlight tracks the pointer at full frame rate.
 */
function useLiquidSheen<T extends HTMLElement>(
  forwardedRef: ForwardedRef<T>,
  handlers: SheenHandlers<T>,
  enabled: boolean,
) {
  const localRef = useRef<T | null>(null);

  const setRef = useCallback(
    (node: T | null) => {
      localRef.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  const { onPointerMove, onPointerEnter, onPointerLeave } = handlers;

  const track = useCallback((event: ReactPointerEvent<T>) => {
    const node = localRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, []);

  return {
    ref: setRef,
    onPointerMove: (event: ReactPointerEvent<T>) => {
      if (enabled) track(event);
      onPointerMove?.(event);
    },
    onPointerEnter: (event: ReactPointerEvent<T>) => {
      if (enabled) {
        track(event);
        localRef.current?.style.setProperty('--sheen', '1');
      }
      onPointerEnter?.(event);
    },
    onPointerLeave: (event: ReactPointerEvent<T>) => {
      if (enabled) localRef.current?.style.setProperty('--sheen', '0');
      onPointerLeave?.(event);
    },
  };
}

/* ------------------------------------------------------------------ */
/*  <LiquidSurface>                                                    */
/* ------------------------------------------------------------------ */

export type LiquidSurfaceProps = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode;
  /** Heavy backdrop blur. Keep false for surfaces nested inside another blurred surface. */
  blur?: boolean;
  /** Pointer-tracked interior sheen + caustic rim light. */
  sheen?: boolean;
};

export const LiquidSurface = forwardRef<HTMLDivElement, LiquidSurfaceProps>(function LiquidSurface(
  {
    blur = true,
    sheen = true,
    className,
    children,
    onPointerMove,
    onPointerEnter,
    onPointerLeave,
    ...rest
  },
  ref,
) {
  const sheenProps = useLiquidSheen<HTMLDivElement>(
    ref,
    { onPointerMove, onPointerEnter, onPointerLeave },
    sheen,
  );

  return (
    <motion.div
      {...rest}
      {...sheenProps}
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

export type LiquidCardProps = LiquidSurfaceProps & {
  /** Gentle spring lift on hover. */
  interactive?: boolean;
};

export const LiquidCard = forwardRef<HTMLDivElement, LiquidCardProps>(function LiquidCard(
  { interactive = true, className, ...rest },
  ref,
) {
  return (
    <LiquidSurface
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
    'bg-pearl text-ink shadow-[inset_0_-1px_0_rgb(11_13_18/0.12),0_10px_30px_-12px_rgb(255_255_255/0.35)] hover:bg-white hover:shadow-[inset_0_-1px_0_rgb(11_13_18/0.12),-18px_12px_38px_-14px_rgb(43_136_216/0.85),18px_12px_38px_-14px_rgb(90_193_90/0.7),0_18px_40px_-16px_rgb(242_202_56/0.75)]',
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
  {
    variant = 'primary',
    size = 'md',
    className,
    children,
    type = 'button',
    onPointerMove,
    onPointerEnter,
    onPointerLeave,
    ...rest
  },
  ref,
) {
  const sheenProps = useLiquidSheen<HTMLButtonElement>(
    ref,
    { onPointerMove, onPointerEnter, onPointerLeave },
    variant !== 'ghost',
  );

  return (
    <motion.button
      type={type}
      whileHover={rest.disabled ? undefined : { y: -1 }}
      whileTap={rest.disabled ? undefined : { scale: 0.97 }}
      transition={spring}
      {...rest}
      {...sheenProps}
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
  {
    variant = 'primary',
    size = 'md',
    className,
    children,
    onPointerMove,
    onPointerEnter,
    onPointerLeave,
    ...rest
  },
  ref,
) {
  const sheenProps = useLiquidSheen<HTMLAnchorElement>(
    ref,
    { onPointerMove, onPointerEnter, onPointerLeave },
    variant === 'glass',
  );

  return (
    <motion.a
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={spring}
      {...rest}
      {...sheenProps}
      className={liquidButtonClasses(variant, size, className)}
    >
      {variant === 'glass' ? <span aria-hidden className="liquid-sheen" /> : null}
      {children}
    </motion.a>
  );
});
