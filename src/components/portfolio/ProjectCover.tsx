import { IconLock } from '@tabler/icons-react';
import { useState } from 'react';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/cn';

const accentHex = {
  blue: { solid: '#2B88D8', soft: 'rgb(43 136 216 / 0.14)', faint: 'rgb(43 136 216 / 0.07)' },
  gold: { solid: '#F2CA38', soft: 'rgb(242 202 56 / 0.22)', faint: 'rgb(242 202 56 / 0.1)' },
  green: { solid: '#5AC15A', soft: 'rgb(90 193 90 / 0.18)', faint: 'rgb(90 193 90 / 0.08)' },
} as const;

function BrandingMock({ project }: { project: Project }) {
  const tone = accentHex[project.accent];
  return (
    <div className="blueprint-grid relative h-full overflow-hidden bg-white p-5">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -bottom-10 -start-10 size-52 opacity-80">
        <circle cx="100" cy="100" r="80" fill="none" stroke={tone.solid} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 6" />
        <circle cx="100" cy="100" r="52" fill="none" stroke={tone.solid} strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M20 100 H180 M100 20 V180" stroke={tone.solid} strokeOpacity="0.3" strokeWidth="1" />
        <rect x="72" y="72" width="56" height="56" rx="6" fill={tone.soft} stroke={tone.solid} strokeOpacity="0.6" />
      </svg>
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="h-2 w-12 rounded-full" style={{ background: tone.solid }} />
          <span className="flex gap-1.5">
            <span className="h-1.5 w-7 rounded-full bg-ink/15" />
            <span className="h-1.5 w-7 rounded-full bg-ink/15" />
            <span className="h-1.5 w-7 rounded-full bg-ink/15" />
          </span>
        </div>
        <p className="mt-6 font-display text-[1.65rem] font-bold leading-tight tracking-[-0.02em] text-ink">
          {project.name}
        </p>
        <span className="mt-3 block h-2 w-40 rounded-full bg-ink/12" />
        <span className="mt-2 block h-2 w-28 rounded-full bg-ink/10" />
        <span className="mt-5 inline-block h-7 w-24 rounded-full" style={{ background: tone.solid }} />
      </div>
    </div>
  );
}

function StoreMock({ project }: { project: Project }) {
  const tone = accentHex[project.accent];
  return (
    <div className="relative h-full overflow-hidden bg-white p-5" style={{ background: `linear-gradient(160deg, #fff 30%, ${tone.faint})` }}>
      <div className="flex items-center justify-between">
        <p className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-ink">{project.name}</p>
        <span className="h-6 w-6 rounded-full" style={{ background: tone.soft }} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((index) => (
          <div key={index} className="rounded-2xl bg-white p-2 shadow-[0_0_0_1px_rgb(11_13_18/0.05),0_8px_18px_-12px_rgb(11_13_18/0.2)]">
            <div className="grid aspect-square place-items-center rounded-xl" style={{ background: tone.soft }}>
              <svg aria-hidden viewBox="0 0 40 40" className="size-3/5">
                <path d="M20 34 V18" stroke={tone.solid} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M20 22 C12 22 8 16 8 9 C15 9 20 13 20 22 Z" fill={tone.solid} fillOpacity={0.85 - index * 0.15} />
                <path d="M20 19 C27 19 32 14 32 7 C25 7 20 11 20 19 Z" fill={tone.solid} fillOpacity={0.6 - index * 0.1} />
                <rect x="13" y="32" width="14" height="5" rx="2" fill="#0B0D12" fillOpacity="0.15" />
              </svg>
            </div>
            <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-ink/12" />
            <span className="mt-1.5 block h-1.5 w-1/2 rounded-full" style={{ background: tone.solid, opacity: 0.6 }} />
          </div>
        ))}
      </div>
      <span className="mt-4 block h-8 w-full rounded-full bg-ink/90" />
    </div>
  );
}

/** Browser-framed cover: a real screenshot when provided, otherwise a branded vector mock. */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.cover) && !imageFailed;

  return (
    <div
      aria-hidden
      className={cn(
        'overflow-hidden rounded-[20px] bg-white/80 shadow-[inset_0_1px_1px_rgb(255_255_255/0.95),0_0_0_1px_rgb(11_13_18/0.06),0_18px_40px_-26px_rgb(11_13_18/0.35)]',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-ink/[0.06] bg-white/80 px-3 py-2" dir="ltr">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-ink/[0.13]" />
          <span className="size-2 rounded-full bg-ink/[0.13]" />
          <span className="size-2 rounded-full bg-ink/[0.13]" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-1 rounded-full bg-ink/[0.045] px-2.5 py-0.5 text-[11px] text-ink/50">
          <IconLock className="size-2.5 shrink-0" stroke={2} />
          <span className="truncate">{project.domain}</span>
        </span>
        <span className="w-[30px]" />
      </div>
      <div className="aspect-[16/10]">
        {showImage ? (
          <img
            src={project.cover}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-full object-cover object-top"
          />
        ) : project.category === 'stores' ? (
          <StoreMock project={project} />
        ) : (
          <BrandingMock project={project} />
        )}
      </div>
    </div>
  );
}
