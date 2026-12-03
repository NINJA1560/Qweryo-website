import type { ReactNode } from 'react';
import { CURRENT_ID, type FontPreset } from './presets';

/** Font and preset names stay in Latin, left to right, inside the Hebrew interface. */
export function Latin({ children }: { children: ReactNode }) {
  return (
    <span dir="ltr" lang="en">
      {children}
    </span>
  );
}

/** A preset's name: Latin for the five candidates, Hebrew for today's fonts. */
export function PresetName({ preset }: { preset: FontPreset }) {
  return preset.id === CURRENT_ID ? <>{preset.name}</> : <Latin>{preset.name}</Latin>;
}

/** The warning for faces that did not load ("Family 700"). Nothing when they all did. */
export function MissingFaces({ faces }: { faces: readonly string[] }) {
  if (!faces.length) return null;
  return (
    <>
      לא נטענו: <Latin>{faces.join(', ')}</Latin>. במקומם מוצג גופן חלופי.
    </>
  );
}
