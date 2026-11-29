import type { MouseEvent } from 'react';
import { QweryoLogo } from '@/components/brand/QweryoLogo';
import { brand } from '@/config/brand';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { cn } from '@/lib/cn';
import { navLinks } from './navigation';

export function SiteFooter() {
  const scrollTo = useScrollToSection();
  const year = new Date().getFullYear();

  const go = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    scrollTo(id);
  };

  return (
    <footer className="relative z-10 border-t border-ink/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-14 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <QweryoLogo size={32} />
          <p className="text-[15px] font-medium text-ink/55">{brand.slogan}</p>
        </div>

        <nav aria-label="ניווט תחתון">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] text-ink/60">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  lang={link.latin ? 'en' : undefined}
                  className={cn('transition-colors hover:text-ink', link.latin && 'font-brand')}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={go('contact')} className="transition-colors hover:text-ink">
                צור קשר
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-sm text-ink/45">
          © {year} <span lang="en" className="font-brand font-semibold">{brand.brandNameEn}</span> ·
          כל הזכויות שמורות
        </p>
      </div>
    </footer>
  );
}
