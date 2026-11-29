import { BriefcaseIcon } from '@phosphor-icons/react';
import { ProjectShowcase } from '@/components/portfolio/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/data/projects';

export function PortfolioSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          eyebrowIcon={<BriefcaseIcon weight="duotone" className="size-4 text-brand-blue-soft" />}
          eyebrow="תיק עבודות"
          titleId="work-title"
          title="פרויקטים שכבר באוויר."
          description="אתרים שבניתי מאפס, כל אחד לפי מה שהלקוח באמת היה צריך. אפשר להיכנס ולבדוק בעצמכם."
        />

        <div className="mt-16 grid gap-x-10 gap-y-20 md:mt-20 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} delay={(index % 2) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
