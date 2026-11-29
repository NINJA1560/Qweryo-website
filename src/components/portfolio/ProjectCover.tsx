import { IconLock } from '@tabler/icons-react';
import { useState } from 'react';
import { displayDomain, type Project } from '@/data/projects';
import { cn } from '@/lib/cn';

const accentHex = {
  blue: { solid: '#2B88D8', soft: 'rgb(43 136 216 / 0.22)', faint: 'rgb(43 136 216 / 0.1)' },
  gold: { solid: '#F2CA38', soft: 'rgb(242 202 56 / 0.22)', faint: 'rgb(242 202 56 / 0.08)' },
  green: { solid: '#5AC15A', soft: 'rgb(90 193 90 / 0.22)', faint: 'rgb(90 193 90 / 0.08)' },
} as const;

function EngineeringMock({ project }: { project: Project }) {
  const tone = accentHex[project.accent];
  return (
    <div className="blueprint-grid relative h-full overflow-hidden bg-[#070B12] p-5" dir="rtl">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -bottom-12 -start-10 size-56">
        <circle cx="100" cy="100" r="82" fill="none" stroke={tone.solid} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 6" />
        <circle cx="100" cy="100" r="54" fill="none" stroke={tone.solid} strokeOpacity="0.65" strokeWidth="1.5" />
        <path d="M18 100 H182 M100 18 V182" stroke={tone.solid} strokeOpacity="0.35" strokeWidth="1" />
        <rect x="72" y="72" width="56" height="56" rx="6" fill={tone.soft} stroke={tone.solid} strokeOpacity="0.8" />
      </svg>
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="h-2 w-12 rounded-full" style={{ background: tone.solid }} />
          <span className="flex gap-1.5">
            <span className="h-1.5 w-7 rounded-full bg-white/20" />
            <span className="h-1.5 w-7 rounded-full bg-white/20" />
            <span className="h-1.5 w-7 rounded-full bg-white/20" />
          </span>
        </div>
        <p className="mt-6 font-display text-[1.7rem] font-bold leading-tight tracking-[-0.02em] text-white">
          {project.title}
        </p>
        <span className="mt-3 block h-2 w-40 rounded-full bg-white/15" />
        <span className="mt-2 block h-2 w-28 rounded-full bg-white/10" />
        <span className="mt-5 inline-block h-7 w-24 rounded-full" style={{ background: tone.solid }} />
      </div>
    </div>
  );
}

function CommunityMock({ project }: { project: Project }) {
  const tone = accentHex[project.accent];
  return (
    <div
      className="relative h-full overflow-hidden p-5"
      dir="rtl"
      style={{ background: `radial-gradient(circle at 85% 0%, ${tone.soft}, transparent 55%), #0A0D14` }}
    >
      <div className="flex items-center justify-between">
        <p className="font-display text-[1.35rem] font-bold tracking-[-0.02em] text-white">{project.title}</p>
        <span className="flex gap-1.5">
          <span className="h-1.5 w-8 rounded-full bg-white/20" />
          <span className="h-1.5 w-8 rounded-full bg-white/20" />
        </span>
      </div>
      <div className="mt-4 grid grid-cols-[1.3fr_1fr] gap-3">
        <div className="relative h-28 overflow-hidden rounded-2xl border border-white/10" style={{ background: `linear-gradient(150deg, ${tone.soft}, rgb(255 255 255 / 0.03))` }}>
          <svg aria-hidden viewBox="0 0 120 80" className="absolute inset-x-0 bottom-0 h-3/4 w-full">
            <path d="M60 78 V40" stroke={tone.solid} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="60" cy="30" r="18" fill={tone.solid} fillOpacity="0.35" />
            <circle cx="44" cy="40" r="12" fill={tone.solid} fillOpacity="0.25" />
            <circle cx="77" cy="40" r="13" fill={tone.solid} fillOpacity="0.28" />
          </svg>
        </div>
        <div className="flex flex-col gap-2">
          {[0, 1, 2].map((index) => (
            <div key={index} className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.04] p-2">
              <span className="size-6 shrink-0 rounded-lg" style={{ background: tone.soft }} />
              <span className="block h-1.5 flex-1 rounded-full bg-white/15" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="h-6 w-20 rounded-full" style={{ background: tone.solid }} />
        <span className="h-6 w-16 rounded-full border border-white/15" />
      </div>
    </div>
  );
}

function StoreMock({ project }: { project: Project }) {
  const tone = accentHex[project.accent];
  return (
    <div className="relative h-full overflow-hidden p-5" dir="rtl" style={{ background: `linear-gradient(160deg, #0A0D14 35%, ${tone.faint})` }}>
      <div className="flex items-center justify-between">
        <p className="font-display text-[1.3rem] font-bold tracking-[-0.02em] text-white">{project.title}</p>
        <span className="size-6 rounded-full" style={{ background: tone.soft }} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((index) => (
          <div key={index} className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-2">
            <div className="aspect-square rounded-xl" style={{ background: tone.soft }} />
            <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-white/15" />
            <span className="mt-1.5 block h-1.5 w-1/2 rounded-full" style={{ background: tone.solid, opacity: 0.7 }} />
          </div>
        ))}
      </div>
      <span className="mt-4 block h-8 w-full rounded-full bg-pearl/90" />
    </div>
  );
}

function BlankMock() {
  return (
    <div className="relative h-full overflow-hidden bg-white/[0.02] p-5" dir="rtl">
      <div className="h-full rounded-2xl border border-dashed border-white/15 p-4">
        <span className="block h-2.5 w-24 animate-pulse rounded-full bg-white/10" />
        <span className="mt-4 block h-2 w-40 animate-pulse rounded-full bg-white/[0.07]" />
        <span className="mt-2 block h-2 w-32 animate-pulse rounded-full bg-white/[0.07]" />
        <div className="mt-5 grid grid-cols-3 gap-2">
          <span className="h-14 animate-pulse rounded-xl bg-white/[0.05]" />
          <span className="h-14 animate-pulse rounded-xl bg-white/[0.05]" />
          <span className="h-14 animate-pulse rounded-xl bg-white/[0.05]" />
        </div>
      </div>
    </div>
  );
}

/** Browser-framed cover: the real screenshot when provided, otherwise a branded vector mock. */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.screenshotUrl) && !imageFailed;
  const domain = project.url ? displayDomain(project.url) : 'בקרוב';

  return (
    <div
      aria-hidden
      className={cn(
        'overflow-hidden rounded-[20px] bg-obsidian-raised shadow-[inset_0_1px_1px_rgb(255_255_255/0.1),0_0_0_1px_rgb(255_255_255/0.08),0_24px_50px_-30px_rgb(0_0_0/0.9)]',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.04] px-3 py-2" dir="ltr">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-white/[0.16]" />
          <span className="size-2 rounded-full bg-white/[0.16]" />
          <span className="size-2 rounded-full bg-white/[0.16]" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-white/55">
          <IconLock className="size-2.5 shrink-0" stroke={2} />
          <span className="truncate">{domain}</span>
        </span>
        <span className="w-[30px]" />
      </div>
      <div className="aspect-[16/10]">
        {showImage ? (
          <img
            src={project.screenshotUrl}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-full object-cover object-right-top"
          />
        ) : project.coverStyle === 'engineering' ? (
          <EngineeringMock project={project} />
        ) : project.coverStyle === 'community' ? (
          <CommunityMock project={project} />
        ) : project.coverStyle === 'store' ? (
          <StoreMock project={project} />
        ) : (
          <BlankMock />
        )}
      </div>
    </div>
  );
}
