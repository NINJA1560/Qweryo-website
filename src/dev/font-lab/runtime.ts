import { useSyncExternalStore } from 'react';
import { CURRENT_ID, FONT_ROLES, presetById, presets, stylesheetsOf, webFaces, type FontPreset } from './presets';

/** The dev-only address of the specimen page. */
export const SPECIMEN_PATH = '/font-lab';

const STORAGE_KEY = 'qweryo-font-lab:preset';
/** How long a font file may take before the lab calls it missing. */
const LOAD_TIMEOUT = 8000;

export interface FontLabState {
  /** The chosen preset. */
  id: string;
  /** True while the preset's stylesheets and font files are still coming in. */
  loading: boolean;
  /** Faces that did not arrive, as "Family 700". Text set in them is showing a fallback. */
  missing: readonly string[];
}

function readChoice(): string {
  try {
    return presetById(localStorage.getItem(STORAGE_KEY)).id;
  } catch {
    return CURRENT_ID;
  }
}

function writeChoice(id: string) {
  try {
    if (id === CURRENT_ID) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Storage is blocked: the choice still applies, it just won't survive a reload.
  }
}

let state: FontLabState = { id: readChoice(), loading: false, missing: [] };
/** True on the site itself, where the choice is put on the document. The specimen page only stores it. */
let onSite = false;
const listeners = new Set<() => void>();

function update(patch: Partial<FontLabState>) {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useFontLab(): FontLabState {
  return useSyncExternalStore(subscribe, () => state);
}

/* ------------------------------------------------------------------ */
/*  Stylesheets                                                        */
/* ------------------------------------------------------------------ */

/** href → resolves true once the stylesheet is in, false if it failed. */
const stylesheets = new Map<string, Promise<boolean>>();

function loadStylesheet(href: string): Promise<boolean> {
  let pending = stylesheets.get(href);
  if (!pending) {
    pending = new Promise<boolean>((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.fontLab = href;
      link.addEventListener('load', () => resolve(true));
      link.addEventListener('error', () => resolve(false));
      document.head.append(link);
    });
    stylesheets.set(href, pending);
  }
  return pending;
}

function dropStylesheetsExcept(keep: readonly string[]) {
  for (const link of document.head.querySelectorAll<HTMLLinkElement>('link[data-font-lab]')) {
    const href = link.dataset.fontLab ?? '';
    if (keep.includes(href)) continue;
    stylesheets.delete(href);
    link.remove();
  }
}

/** The Google Fonts link that index.html ships with. */
function siteFontLink(): HTMLLinkElement | null {
  return document.head.querySelector<HTMLLinkElement>(
    'link[rel="stylesheet"][href*="fonts.googleapis.com"]:not([data-font-lab])',
  );
}

/* ------------------------------------------------------------------ */
/*  Did the fonts really arrive?                                        */
/* ------------------------------------------------------------------ */

const NAMED_WEIGHTS: Record<string, string> = { normal: '400', bold: '700' };

/** A @font-face weight descriptor is one number or a variable font's range, "300 800". */
function coversWeight(descriptor: string, weight: number): boolean {
  const [low, high = low] = (NAMED_WEIGHTS[descriptor] ?? descriptor).split(' ').map(Number);
  return weight >= low && weight <= high;
}

/**
 * Asks the browser to load every face of the preset and reports the ones that did not come back
 * with the right weight and style. Hebrew families are asked for Hebrew letters, so a family that
 * has no Hebrew subset shows up here instead of quietly falling back.
 *
 * The request names no style: a family that only has a slanted face answers with that face, and
 * the answer says which style it is.
 */
async function missingFaces(preset: FontPreset): Promise<string[]> {
  const missing: string[] = [];
  await Promise.all(
    webFaces(preset).flatMap((face) =>
      face.weights.map(async (weight) => {
        const timeout = new Promise<never[]>((resolve) => window.setTimeout(() => resolve([]), LOAD_TIMEOUT));
        const loaded = await Promise.race([
          document.fonts.load(`${weight} 16px "${face.family}"`, face.hebrew ? 'אבג' : 'Abc'),
          timeout,
        ]).catch(() => []);
        const found = loaded.some(
          (item) => (item.style !== 'normal') === Boolean(face.ital) && coversWeight(item.weight, weight),
        );
        if (!found) missing.push(`${face.family} ${weight}`);
      }),
    ),
  );
  return missing.sort();
}

/* ------------------------------------------------------------------ */
/*  On the site                                                        */
/* ------------------------------------------------------------------ */

/**
 * Puts a preset on the page the way locking it would: the four roles on <html>, the preset's own
 * stylesheets in <head>, and the site's font link switched off, so only the weights the preset
 * really loads exist (Heebo and Rubik are in presets too, with other weights). Today's fonts undo
 * all three.
 */
async function apply(preset: FontPreset) {
  const root = document.documentElement;
  for (const role of FONT_ROLES) {
    if (preset.vars) root.style.setProperty(role, preset.vars[role]);
    else root.style.removeProperty(role);
  }
  // Chromium writes the style attribute out lazily. Reading it first makes sure an emptied one is
  // really there to remove, instead of coming back later as style="".
  if (root.getAttribute('style') === '') root.removeAttribute('style');

  const site = siteFontLink();
  const urls = stylesheetsOf(preset);

  if (!preset.vars) {
    if (site) site.disabled = false;
    dropStylesheetsExcept(urls);
    update({ loading: false, missing: [] });
    return;
  }

  update({ loading: true, missing: [] });
  const arrived = await Promise.all(urls.map(loadStylesheet));
  if (state.id !== preset.id) return;
  // The site's link goes off only if the preset's Google link is really in: that one carries
  // Amatic SC too. If it failed, the site's link comes back on.
  if (site) site.disabled = Boolean(preset.google && arrived[0]);
  dropStylesheetsExcept(urls);

  const missing = await missingFaces(preset);
  if (state.id !== preset.id) return;
  update({ loading: false, missing });
}

/** Saves the choice. On the site it is applied right away; the specimen page only stores it. */
export function choosePreset(id: string) {
  const preset = presetById(id);
  writeChoice(preset.id);
  update({ id: preset.id });
  if (onSite) void apply(preset);
}

function followOtherTabs() {
  window.addEventListener('storage', (event) => {
    if (event.key !== null && event.key !== STORAGE_KEY) return;
    const id = readChoice();
    if (id === state.id) return;
    update({ id });
    if (onSite) void apply(presetById(id));
  });
}

/** The site itself: apply the saved choice now and keep following it. */
export function startOnSite() {
  onSite = true;
  void apply(presetById(state.id));
  followOtherTabs();
}

/* ------------------------------------------------------------------ */
/*  On the specimen page                                               */
/* ------------------------------------------------------------------ */

/**
 * The specimen page shows the five candidates side by side, so it loads all their stylesheets. The
 * site's font link goes off here too: left on, its Heebo and Rubik would merge with the ones in
 * presets B and E and give them weights they do not load. Resolves with what failed to load, per
 * preset id.
 */
export async function startOnSpecimen(): Promise<Record<string, string[]>> {
  followOtherTabs();
  const candidates = presets.filter((preset) => preset.vars);
  const site = siteFontLink();
  if (site) site.disabled = true;
  await Promise.all(candidates.flatMap(stylesheetsOf).map(loadStylesheet));
  const entries = await Promise.all(
    candidates.map(async (preset) => [preset.id, await missingFaces(preset)] as const),
  );
  return Object.fromEntries(entries);
}
