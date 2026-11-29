import { motion } from 'framer-motion';
import { ArrowUpLeft, Check } from 'lucide-react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { Reveal } from '@/components/ui/Reveal';
import { displayDomain, type Project } from '@/data/projects';
import { spring } from '@/lib/motion';
import { ProjectCover } from './ProjectCover';

/** Large, open project showcase: a confident browser frame, then the story — no glow, no box. */
export function ProjectShowcase({ project, delay = 0 }: { project: Project; delay?: number }) {
  const domain = displayDomain(project.url);

  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-[26px] outline-offset-4"
          aria-label={`${project.title} — ${domain} (נפתח בלשונית חדשה)`}
        >
          <motion.div
            whileHover={{ y: -6 }}
            transition={spring}
            className="rounded-[26px] border border-white/12 bg-white/[0.04] p-2 shadow-[inset_0_1px_1px_rgb(255_255_255/0.1),0_34px_70px_-34px_rgb(0_0_0/0.95)]"
          >
            <ProjectCover project={project} />
          </motion.div>
        </a>

        <div className="mt-7 flex flex-1 flex-col px-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[13.5px] font-medium text-brand-blue-soft">{project.category}</p>
            {project.qwerControl ? <QwerControlBadge /> : null}
          </div>
          <h3 className="mt-2 font-display text-[1.65rem] font-semibold tracking-[-0.015em] text-white">
            {project.title}
          </h3>
          <p className="mt-3 text-[1.03rem] leading-relaxed text-white/60">{project.description}</p>

          <ul aria-label="מה השגנו בפרויקט" className="mt-5 flex flex-wrap gap-2">
            {project.proof.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[13px] text-white/80 tabular-nums"
              >
                <Check className="size-3.5 text-brand-green" strokeWidth={2.75} />
                {item}
              </li>
            ))}
          </ul>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-1.5 text-[14.5px] font-medium text-white transition-colors hover:text-brand-blue-soft"
          >
            לאתר החי
            <span dir="ltr" className="text-white/50">
              {domain}
            </span>
            <ArrowUpLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
