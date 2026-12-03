import { motion } from 'framer-motion';
import { ArrowUpLeft, Check } from 'lucide-react';
import { useState } from 'react';
import { QwerControlBadge } from '@/components/brand/QwerControlBadge';
import { Reveal } from '@/components/ui/Reveal';
import { displayDomain, type Project } from '@/data/projects';
import { usePointerLight } from '@/hooks/usePointerLight';
import { spring } from '@/lib/motion';
import { ProjectCover } from './ProjectCover';

/**
 * Portfolio card in two visual layers: a dark perforated plate underneath and a Liquid Glass shell
 * on top. Hovering lights the plate's dots right under the cursor and catches a glint on the glass
 * border, all in CSS (radial masks on --mouse-x / --mouse-y, no canvas). The card claims the 'card'
 * territory, so the page grid rests while it has the pointer. The hover also plays the project's
 * screen recording inside the cover.
 */
export function LiquidPortfolioCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const domain = displayDomain(project.url);
  const [hovered, setHovered] = useState(false);
  const lightProps = usePointerLight<HTMLElement>(null, {}, { zone: 'card' });

  return (
    <Reveal delay={delay} className="h-full">
      <motion.article
        {...lightProps}
        data-interaction-zone="card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ y: -4 }}
        transition={spring}
        className="liquid-surface liquid-blur liquid-touch-solid portfolio-card group flex h-full flex-col rounded-[30px] p-2.5"
      >
        <span aria-hidden className="portfolio-plate" />
        <span aria-hidden className="portfolio-plate portfolio-plate-lit" />
        <span aria-hidden className="portfolio-shell" />

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-[20px] outline-offset-4"
          aria-label={`${project.title}, ${domain} (נפתח בלשונית חדשה)`}
        >
          <ProjectCover project={project} hovered={hovered} />
        </a>

        <div className="flex flex-1 flex-col px-4 pt-6 pb-5 sm:px-5">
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

        <span aria-hidden className="portfolio-glare" />
      </motion.article>
    </Reveal>
  );
}
