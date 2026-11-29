import { HourglassMediumIcon } from '@phosphor-icons/react';
import { IconBolt, IconGauge, IconZoomCheck } from '@tabler/icons-react';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { Reveal } from '@/components/ui/Reveal';
import { displayDomain, type Project, type ProjectMetrics } from '@/data/projects';
import { cn } from '@/lib/cn';
import { ProjectCover } from './ProjectCover';

const glowTone = {
  blue: 'bg-[radial-gradient(circle_at_50%_30%,rgb(43_136_216/0.16),transparent_65%)]',
  gold: 'bg-[radial-gradient(circle_at_50%_30%,rgb(242_202_56/0.12),transparent_65%)]',
  green: 'bg-[radial-gradient(circle_at_50%_30%,rgb(90_193_90/0.12),transparent_65%)]',
} as const;

/** Three frosted micro-badges with measured performance proof (no backdrop blur — 60fps guardrail). */
function MetricsBadges({ metrics }: { metrics: ProjectMetrics }) {
  const items = [
    { icon: IconGauge, text: metrics.pageSpeed, tone: 'text-brand-green', live: true },
    { icon: IconBolt, text: metrics.loadTime, tone: 'text-brand-gold', live: false },
    { icon: IconZoomCheck, text: metrics.seoStatus, tone: 'text-brand-blue-soft', live: false },
  ];
  return (
    <ul aria-label="מדדי ביצועים" className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5">
      {items.map(({ icon: Icon, text, tone, live }) => (
        <li
          key={text}
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgb(8_11_17/0.78)] py-1 ps-2 pe-2.5 text-[11.5px] font-semibold text-white tabular-nums shadow-[inset_0_1px_1px_rgb(255_255_255/0.16),0_8px_20px_-10px_rgb(0_0_0/0.9)]"
        >
          {live ? (
            <span className="relative flex size-1.5">
              <span className="live-ping absolute inline-flex size-full rounded-full bg-brand-green" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand-green" />
            </span>
          ) : null}
          <Icon className={cn('size-3.5 shrink-0', tone)} stroke={2} />
          <span dir="auto">{text}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <Reveal delay={delay} className="relative h-full">
      <div aria-hidden className={cn('glow-fade pointer-events-none absolute -inset-10 -z-10', glowTone[project.accent])} />
      <LiquidSurface whileHover={{ y: -4 }} className="group h-full rounded-[28px] p-3">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full flex-col rounded-[22px] outline-offset-4"
          aria-label={`${project.title} — ${displayDomain(project.url)} (נפתח בלשונית חדשה)`}
        >
          <div className="relative">
            <ProjectCover project={project} />
            {project.metrics ? (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 rounded-b-[20px] bg-linear-to-t from-black/60 to-transparent"
                />
                <MetricsBadges metrics={project.metrics} />
              </>
            ) : null}
          </div>
          <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[12px] font-medium text-white/70">
                {project.category}
              </span>
              {project.qwerControl ? <QwerControlBadge /> : null}
            </div>
            <h3 className="mt-3 font-display text-[1.45rem] font-semibold tracking-[-0.015em] text-white">
              {project.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/60">{project.description}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
              <span className="text-[12.5px] text-white/45">{project.tags.join(' · ')}</span>
              <span className="flex shrink-0 items-center gap-1 text-[13px] font-medium text-brand-blue-soft">
                <span dir="ltr">{displayDomain(project.url)}</span>
                <ArrowUpLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </a>
      </LiquidSurface>
    </Reveal>
  );
}

/** Reserved slot — frosted "project in development" frame. */
export function PlaceholderCard({
  project,
  onStart,
  delay = 0,
}: {
  project: Project;
  onStart: () => void;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="relative h-full">
      <LiquidSurface sheen={false} className="h-full rounded-[28px] bg-white/[0.03] p-3">
        <div className="flex h-full flex-col rounded-[22px] border border-dashed border-white/[0.14]">
          <div className="p-3 pb-0">
            <ProjectCover project={project} className="opacity-80" />
          </div>
          <div className="flex flex-1 flex-col items-start px-5 pt-5 pb-5">
            <span className="flex items-center gap-2 rounded-full bg-white/[0.06] px-2.5 py-1 text-[12px] font-medium text-white/60">
              <HourglassMediumIcon weight="duotone" className="size-3.5 text-brand-gold" />
              {project.category}
            </span>
            <h3 className="mt-3 font-display text-[1.4rem] font-semibold tracking-[-0.015em] text-white/85">
              {project.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/50">
              העבודה הבאה כבר בדרך. רוצה שהפרויקט שלך יהיה כאן?
            </p>
            <LiquidButton variant="glass" size="sm" onClick={onStart} className="mt-auto">
              בוא נבנה אותו
              <ArrowLeft className="size-4" />
            </LiquidButton>
          </div>
        </div>
      </LiquidSurface>
    </Reveal>
  );
}
