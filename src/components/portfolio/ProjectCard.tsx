import { RocketLaunchIcon } from '@phosphor-icons/react';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';
import { forwardRef } from 'react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { categoryLabels, type Project } from '@/data/projects';
import { qwerControlThreshold } from '@/lib/format';
import { spring } from '@/lib/motion';
import { ProjectCover } from './ProjectCover';

export const ProjectCard = forwardRef<HTMLDivElement, { project: Project }>(function ProjectCard(
  { project },
  ref,
) {
  return (
    <LiquidSurface
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      transition={spring}
      className="group rounded-[28px] p-3"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col rounded-[22px] outline-offset-4"
        aria-label={`${project.name} — ${project.domain} (נפתח בלשונית חדשה)`}
      >
        <ProjectCover project={project} />
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink/[0.05] px-2.5 py-1 text-[12px] font-medium text-ink/60">
              {categoryLabels[project.category]}
            </span>
            {project.qwerControl ? <QwerControlBadge /> : null}
          </div>
          <h3 className="mt-3 font-display text-[1.4rem] font-semibold tracking-[-0.015em] text-ink">
            {project.name}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{project.summary}</p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="text-[12.5px] text-ink/45">{project.services.join(' · ')}</span>
            <span className="flex shrink-0 items-center gap-1 text-[13px] font-medium text-brand-blue-deep">
              <span dir="ltr">{project.domain.replace(/\.vercel\.app$/, '')}</span>
              <ArrowUpLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </a>
    </LiquidSurface>
  );
});

export const NextProjectCard = forwardRef<HTMLDivElement, { onStart: () => void }>(function NextProjectCard(
  { onStart },
  ref,
) {
  return (
    <LiquidSurface
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={spring}
      className="rounded-[28px] p-3"
    >
      <div className="relative flex h-full min-h-[26rem] flex-col items-center justify-center overflow-hidden rounded-[22px] border-[1.5px] border-dashed border-ink/[0.12] px-6 py-10 text-center">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgb(43_136_216/0.12),transparent_50%),radial-gradient(circle_at_75%_35%,rgb(242_202_56/0.16),transparent_45%),radial-gradient(circle_at_50%_90%,rgb(90_193_90/0.12),transparent_50%)]"
        />
        <span className="grid size-16 place-items-center rounded-[22px] bg-white/85 text-brand-blue-deep shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_0_0_1px_rgb(11_13_18/0.05),0_14px_30px_-16px_rgb(43_136_216/0.6)]">
          <RocketLaunchIcon weight="duotone" className="size-8" />
        </span>
        <h3 className="mt-6 font-display text-[1.5rem] font-semibold tracking-[-0.015em] text-ink">
          פרויקט הדגל הבא
        </h3>
        <p className="mt-2 max-w-[16rem] text-[15px] leading-relaxed text-ink/60">
          המקום הזה שמור לפרויקט שלך. בוא נבנה משהו שאי אפשר להתעלם ממנו.
        </p>
        <QwerControlBadge note={`כלול מ־${qwerControlThreshold}`} className="mt-5" />
        <LiquidButton onClick={onStart} className="mt-6">
          בוא נבנה אותו
          <ArrowLeft className="size-4" />
        </LiquidButton>
      </div>
    </LiquidSurface>
  );
});
