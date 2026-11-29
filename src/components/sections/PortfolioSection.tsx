import { BriefcaseIcon } from '@phosphor-icons/react';
import { PlaceholderCard, ProjectCard } from '@/components/portfolio/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/data/projects';
import { useScrollToSection } from '@/hooks/useScrollToSection';

export function PortfolioSection() {
  const scrollTo = useScrollToSection();

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          eyebrowIcon={<BriefcaseIcon weight="duotone" className="size-4 text-brand-blue-soft" />}
          eyebrow="תיק עבודות"
          titleId="work-title"
          title="פרויקטים שמדברים בעד עצמם."
          description="כל אתר נבנה מאפס סביב המותג, הקהל והמטרות של הלקוח — ונמדד במהירות, בדיוק ובתוצאות."
        />

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2">
          {projects.map((project, index) =>
            project.isPlaceholder ? (
              <PlaceholderCard
                key={project.id}
                project={project}
                onStart={() => scrollTo('contact')}
                delay={(index % 2) * 0.08}
              />
            ) : (
              <ProjectCard key={project.id} project={project} delay={(index % 2) * 0.08} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
