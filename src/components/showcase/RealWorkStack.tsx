import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ProjectCover } from '@/components/portfolio/ProjectCover';
import { HandArrow, HandNote } from '@/components/ui/HandDrawn';
import { projects, type Project } from '@/data/projects';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { cn } from '@/lib/cn';

function PhotoFrame({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-[20px] border border-white/12 bg-obsidian-raised p-1.5 shadow-[0_30px_60px_-28px_rgb(0_0_0/0.95)]',
        className,
      )}
    >
      <ProjectCover project={project} />
    </div>
  );
}

/** Two real, live projects laid on top of each other like printed shots — not mockups. */
export function RealWorkStack() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const scrollTo = useScrollToSection();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const backY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -24]);
  const frontY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [48, -48]);
  const [front, back] = projects;

  if (!front) return null;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[540px] pt-16">
      <div aria-hidden className="absolute top-0 start-0 z-20 flex items-start gap-1 lg:start-9">
        <HandNote>שני אתרים שבניתי</HandNote>
        <HandArrow flip className="mt-5 size-14 text-brand-gold" />
      </div>

      {back ? (
        <motion.button
          type="button"
          onClick={() => scrollTo('work')}
          style={{ y: backY }}
          aria-label={`${back.title}, לתיק העבודות`}
          className="relative ms-auto block w-[84%] rotate-[3deg] text-start transition-[rotate] duration-500 hover:rotate-[1deg]"
        >
          <PhotoFrame project={back} />
        </motion.button>
      ) : null}

      <motion.button
        type="button"
        onClick={() => scrollTo('work')}
        style={{ y: frontY }}
        aria-label={`${front.title}, לתיק העבודות`}
        className={cn(
          'relative z-10 block w-[84%] -rotate-2 text-start transition-[rotate] duration-500 hover:rotate-0',
          back && '-mt-[28%]',
        )}
      >
        <PhotoFrame project={front} />
      </motion.button>
    </div>
  );
}
