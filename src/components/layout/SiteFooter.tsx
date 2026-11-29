import type { MouseEvent } from 'react';
import { QweryoLogo } from '@/components/brand/QweryoLogo';
import { brand, whatsappNumber } from '@/config/brand';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { cn } from '@/lib/cn';
import { telHref } from '@/lib/whatsapp';
import { navLinks } from './navigation';

export function SiteFooter() {
  const scrollTo = useScrollToSection();
  const year = new Date().getFullYear();

  const go = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    scrollTo(id);
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-14 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col items-center gap-3 lg:items-start">
          <QweryoLogo size={32} />
          <p className="text-[14px] text-white/55">בניית אתרים ופתרונות תוכנה</p>
          <p className="text-[15px] font-medium text-white/60">{brand.slogan}</p>
          <p className="text-[13px] text-white/45">
            נוסדה על ידי {brand.founder.nameHe} · {brand.founder.roleHe}
          </p>
          {brand.contact.phone || brand.contact.email ? (
            <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[14px] text-white/60 lg:justify-start">
              {brand.contact.phone ? (
                <a href={telHref(whatsappNumber)} dir="ltr" className="tabular-nums transition-colors hover:text-white">
                  {brand.contact.phone}
                </a>
              ) : null}
              {brand.contact.email ? (
                <a href={`mailto:${brand.contact.email}`} dir="ltr" className="transition-colors hover:text-white">
                  {brand.contact.email}
                </a>
              ) : null}
            </p>
          ) : null}
        </div>

        <nav aria-label="ניווט תחתון">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] text-white/60">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  lang={link.latin ? 'en' : undefined}
                  className={cn('transition-colors hover:text-white', link.latin && 'font-brand')}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={go('contact')} className="transition-colors hover:text-white">
                צור קשר
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-sm text-white/45">
          © {year}{' '}
          <span lang="en" className="font-brand font-semibold">
            {brand.brandNameEn}
          </span>{' '}
          · כל הזכויות שמורות
        </p>
      </div>
    </footer>
  );
}
