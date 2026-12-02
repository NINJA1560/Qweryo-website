import { LiquidPortfolioCard } from '@/components/portfolio/LiquidPortfolioCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/data/projects';

export function PortfolioSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="תיק עבודות"
          titleId="work-title"
          title="פרויקטים שכבר באוויר."
          description="אתרים שבניתי מאפס, כל אחד לפי מה שהלקוח באמת היה צריך. אפשר להיכנס ולבדוק בעצמכם."
        />

        <div className="mt-16 grid gap-8 md:mt-20 md:grid-cols-2 lg:gap-10">
          {projects.map((project, index) => (
            <LiquidPortfolioCard key={project.id} project={project} delay={(index % 2) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
