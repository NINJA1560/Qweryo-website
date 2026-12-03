import { MotionConfig } from 'framer-motion';
import { StrictMode, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { spring } from '@/lib/motion';
import { FontSwitcher } from './FontSwitcher';
import { SpecimenPage } from './SpecimenPage';
import { SPECIMEN_PATH, startOnSite, startOnSpecimen } from './runtime';
import './font-lab.css';

function LabRoot({ children }: { children: ReactNode }) {
  return (
    <StrictMode>
      <MotionConfig reducedMotion="user" transition={spring}>
        {children}
      </MotionConfig>
    </StrictMode>
  );
}

/**
 * Dev only, loaded from src/main.tsx. Renders the site with the font switcher floating over it, or
 * the specimen page when the address is /font-lab. `app` is the site's own element, untouched.
 */
export function mountFontLab(root: Root, app: ReactNode) {
  if (location.pathname.replace(/\/+$/, '') === SPECIMEN_PATH) {
    document.title = 'מעבדת גופנים';
    root.render(
      <LabRoot>
        <SpecimenPage report={startOnSpecimen()} />
      </LabRoot>,
    );
    return;
  }

  // The saved choice goes on <html> before the first render, so a reload does not flash today's fonts.
  startOnSite();
  root.render(app);

  // The switcher lives in its own root next to #root: the site's tree stays exactly as it is.
  const host = document.createElement('div');
  host.id = 'font-lab-root';
  document.body.append(host);
  createRoot(host).render(
    <LabRoot>
      <FontSwitcher />
    </LabRoot>,
  );
}
