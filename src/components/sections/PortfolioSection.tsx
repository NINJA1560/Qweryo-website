import { BriefcaseIcon } from '@phosphor-icons/react';
import { AnimatePresence } from 'framer-motion';
import { useMemo, useState } from 'react';
import { NextProjectCard, ProjectCard } from '@/components/portfolio/ProjectCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { projectFilters, projects, type ProjectFilter } from '@/data/projects';
import { useScrollToSection } from '@/hooks/useScrollToSection';

type FilterId = ProjectFilter['id'];

export function PortfolioSection() {
  const [filter, setFilter] = useState<FilterId>('all');
  const scrollTo = useScrollToSection();

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrowIcon={<BriefcaseIcon weight="duotone" className="size-4 text-brand-blue-deep" />}
          eyebrow="עבודות נבחרות"
          titleId="work-title"
          title="פרויקטים שמדברים בעד עצמם."
          description="כל אתר נבנה מאפס סביב המותג, הקהל והמטרות של הלקוח — ונמדד במהירות, בדיוק ובתוצאות."
        />

        <Reveal className="mt-12 flex justify-center">
          <SegmentedControl<FilterId>
            options={projectFilters.map((item) => ({ value: item.id, label: item.label }))}
            value={filter}
            onChange={setFilter}
            layoutId="work-filter-pill"
            ariaLabel="סינון עבודות לפי סוג"
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
            <NextProjectCard key="next-flagship" onStart={() => scrollTo('contact')} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
