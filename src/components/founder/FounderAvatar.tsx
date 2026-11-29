import { useState } from 'react';
import { brand } from '@/config/brand';
import { cn } from '@/lib/cn';

export interface FounderAvatarProps {
  /** Rendered size in px (square). */
  size: number;
  /** Small green "available" dot on the corner. */
  online?: boolean;
  /** Border colour of the dot, matching the surface behind the avatar. */
  dotClassName?: string;
  /** Set when the name is printed right next to the avatar, so screen readers don't hear it twice. */
  decorative?: boolean;
  loading?: 'lazy' | 'eager';
  className?: string;
}

/**
 * Small round face crop of the founder: a hairline edge and nothing else (no glow, per his request).
 * Falls back to his initial if the image is missing.
 */
export function FounderAvatar({
  size,
  online = false,
  dotClassName = 'border-obsidian',
  decorative = false,
  loading = 'lazy',
  className,
}: FounderAvatarProps) {
  const [failed, setFailed] = useState(false);
  const { founder } = brand;
  const dot = Math.max(10, Math.round(size * 0.24));

  return (
    <span className={cn('relative inline-block shrink-0', className)} style={{ width: size, height: size }}>
      {failed ? (
        <span
          role={decorative ? undefined : 'img'}
          aria-label={decorative ? undefined : founder.nameHe}
          aria-hidden={decorative || undefined}
          className="grid size-full place-items-center rounded-full bg-white/[0.08] font-display font-semibold text-white"
          style={{ fontSize: Math.round(size * 0.36) }}
        >
          {founder.nameHe.charAt(0)}
        </span>
      ) : (
        <img
          src={founder.avatarSrc}
          alt={decorative ? '' : founder.nameHe}
          width={size}
          height={size}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full rounded-full object-cover shadow-[0_0_0_1px_rgb(255_255_255/0.14)]"
        />
      )}
      {online ? (
        <span
          aria-hidden
          className={cn('absolute end-0 bottom-0 rounded-full border-2 bg-brand-green', dotClassName)}
          style={{ width: dot, height: dot }}
        />
      ) : null}
    </span>
  );
}
