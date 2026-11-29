import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { QweryoLogo } from '@/components/brand/QweryoLogo';
import { LiquidButton, LiquidSurface } from '@/components/ui/LiquidGlass';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';
import { navLinks, sectionIds } from './navigation';

/** Detached floating Liquid Glass navbar. */
export function SiteHeader() {
  const scrollTo = useScrollToSection();
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  const go = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollTo(id);
  };

  return (
    <header className="fixed inset-x-0 top-5 z-50 px-4 sm:px-6">
      <LiquidSurface
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring, delay: 0.15 }}
        className={cn(
          'mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full ps-4 pe-2 transition-[background-color,box-shadow] duration-500 sm:ps-5',
          scrolled && 'bg-white/75 shadow-[inset_0_1px_1px_rgb(255_255_255/0.95),0_0_0_1px_rgb(11_13_18/0.05),0_20px_44px_-18px_rgb(11_13_18/0.16)]',
        )}
      >
        <a
          href="#top"
          onClick={go('top')}
          aria-label="QWERYO — חזרה לראש העמוד"
          className="rounded-full"
        >
          <QweryoLogo size={34} wordmarkClassName="max-[359px]:hidden" />
        </a>

        <nav aria-label="ניווט ראשי" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={go(link.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300',
                      isActive ? 'text-ink' : 'text-ink/60 hover:text-ink',
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={spring}
                        className="absolute inset-0 rounded-full bg-white/90 shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_0_0_1px_rgb(11_13_18/0.04),0_6px_16px_-8px_rgb(11_13_18/0.2)]"
                      />
                    ) : null}
                    <span
                      lang={link.latin ? 'en' : undefined}
                      className={cn('relative z-10', link.latin && 'font-brand tracking-[-0.01em]')}
                    >
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <LiquidButton size="sm" onClick={() => scrollTo('contact')} className="px-4">
            התחל פרויקט
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover/liquid-btn:-translate-x-0.5" />
          </LiquidButton>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'סגירת תפריט' : 'פתיחת תפריט'}
            className="grid size-10 place-items-center rounded-full text-ink/75 transition-colors hover:bg-white/70 md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </LiquidSurface>

      <AnimatePresence>
        {menuOpen ? (
          <LiquidSurface
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={spring}
            className="mx-auto mt-3 max-w-6xl rounded-[28px] p-2 md:hidden"
          >
            <nav aria-label="ניווט נייד">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={go(link.id)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-medium text-ink/80 transition-colors hover:bg-white/70"
                    >
                      <span lang={link.latin ? 'en' : undefined} className={cn(link.latin && 'font-brand')}>
                        {link.label}
                      </span>
                      <ArrowLeft className="size-4 text-ink/35" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </LiquidSurface>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
