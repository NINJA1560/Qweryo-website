import { useId, useState, type SVGProps } from 'react';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';

/*
 * QWERYO modular "Q" emblem — geometry on a 100×100 grid, centre (50, 50):
 *  • Cerulean arc   r = 39.5, stroke 13, open between −60° and −30° for the node
 *  • Solar ring     r = 23.25, stroke 8.5
 *  • Connector      −45°, from the ring to a node of r = 8.5 sitting in the arc gap
 *  • Emerald tail   round-capped diagonal crossing both rings, knocked out of them
 */
const TAIL = { x1: 54.2, y1: 56.4, x2: 84.3, y2: 89.8, width: 12.6 } as const;
const KNOCKOUT = 3.4;

export interface QweryoEmblemProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Pixel size (width = height). Omit to size with CSS classes. */
  size?: number;
  /** Accessible label. When omitted the emblem is decorative. */
  title?: string;
}

export function QweryoEmblem({ size, title, className, ...rest }: QweryoEmblemProps) {
  const maskId = `qweryo-mask-${useId().replace(/:/g, '')}`;
  const { blue, gold, green } = brand.colors;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <line
            x1={TAIL.x1}
            y1={TAIL.y1}
            x2={TAIL.x2}
            y2={TAIL.y2}
            stroke="#000"
            strokeWidth={TAIL.width + KNOCKOUT}
            strokeLinecap="round"
          />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <path
          d="M 84.21 30.25 A 39.5 39.5 0 1 1 69.75 15.79"
          fill="none"
          stroke={blue}
          strokeWidth={13}
        />
        <circle cx="50" cy="50" r="23.25" fill="none" stroke={gold} strokeWidth={8.5} />
        <line
          x1="66.1"
          y1="33.9"
          x2="81.47"
          y2="18.53"
          stroke={gold}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <circle cx="81.47" cy="18.53" r="8.5" fill={gold} />
      </g>

      <line
        x1={TAIL.x1}
        y1={TAIL.y1}
        x2={TAIL.x2}
        y2={TAIL.y2}
        stroke={green}
        strokeWidth={TAIL.width}
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface QweryoLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
}

/**
 * Emblem + "QWERYO" wordmark. Always LTR internally so the mark reads [Q] QWERYO
 * inside the RTL layout. Honours an optional /public/brand override with a safe
 * fallback to the inline SVG.
 */
export function QweryoLogo({
  size = 36,
  showWordmark = true,
  className,
  wordmarkClassName,
}: QweryoLogoProps) {
  const [overrideFailed, setOverrideFailed] = useState(false);
  const overrideSrc = brand.assets.logoSrc;

  return (
    <span dir="ltr" className={cn('inline-flex items-center gap-2.5', className)}>
      {overrideSrc && !overrideFailed ? (
        <img
          src={overrideSrc}
          width={size}
          height={size}
          alt=""
          className="shrink-0 object-contain"
          onError={() => setOverrideFailed(true)}
        />
      ) : (
        <QweryoEmblem size={size} className="shrink-0" />
      )}
      {showWordmark ? (
        <span
          lang="en"
          className={cn(
            'font-brand text-[1.15rem] font-extrabold leading-none tracking-[-0.03em] text-white',
            wordmarkClassName,
          )}
        >
          {brand.brandNameEn}
        </span>
      ) : null}
      <span className="sr-only">{brand.brandNameHe}</span>
    </span>
  );
}
