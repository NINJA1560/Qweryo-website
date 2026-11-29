import { useId } from 'react';

/** Vector product art for the demo store — tuned for dark surfaces, no external images. */
export function LampArt({ className, glow = true }: { className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="56%" r="50%">
          <stop offset="0%" stopColor="#F2CA38" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F2CA38" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7DB" />
          <stop offset="100%" stopColor="#F2CA38" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9AA4B8" />
          <stop offset="55%" stopColor="#5B6476" />
          <stop offset="100%" stopColor="#363C4A" />
        </linearGradient>
      </defs>
      {glow ? <ellipse cx="120" cy="130" rx="108" ry="86" fill={`url(#${id}-glow)`} /> : null}
      <ellipse cx="120" cy="198" rx="50" ry="8" fill="#F2CA38" opacity="0.12" />
      <rect x="82" y="182" width="76" height="13" rx="6.5" fill={`url(#${id}-metal)`} />
      <rect x="116.5" y="104" width="7" height="80" rx="3.5" fill={`url(#${id}-metal)`} />
      <path d="M58 114 C58 70 87 44 120 44 C153 44 182 70 182 114 Z" fill={`url(#${id}-shade)`} />
      <path d="M58 114 H182" stroke="#C9A013" strokeWidth="3" strokeLinecap="round" />
      <path d="M82 98 C84 77 99 61 118 56" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" fill="none" />
      <ellipse cx="120" cy="116" rx="17" ry="6" fill="#FFF9E3" />
    </svg>
  );
}
