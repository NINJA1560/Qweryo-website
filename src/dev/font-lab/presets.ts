/**
 * Font Lab presets: the one place that says which families, weights and stylesheets a pairing uses,
 * and what it puts in the four font roles of src/index.css. The switcher, the specimen page and the
 * lock steps in README.md all read from here.
 *
 * Every URL below was fetched and checked: HTTP 200, each listed weight present, and a Hebrew subset
 * for every family that sets Hebrew.
 */

/** The four font roles defined in src/index.css. */
export const FONT_ROLES = ['--font-he-display', '--font-he-body', '--font-en-display', '--font-mono'] as const;
export type FontRole = (typeof FONT_ROLES)[number];

export interface Typeface {
  family: string;
  /** The weights the stylesheet serves. The browser maps any other weight to the nearest one here. */
  weights: readonly number[];
  /** Only the slanted style is loaded (`ital@1` in a Google Fonts URL), with no upright face. */
  ital?: boolean;
  /** Not a web font: nothing to load or check. */
  system?: boolean;
}

export interface FontPreset {
  id: string;
  /** A to E for the five candidates, empty for today's fonts. */
  letter: string;
  name: string;
  heDisplay: Typeface;
  heBody: Typeface;
  enDisplay: Typeface;
  /** A Latin accent face. Only the specimen page shows it: the site itself has no accent role. */
  enAccent?: Typeface;
  mono: Typeface;
  /**
   * The Google Fonts link that takes the place of the one in index.html while the preset is on.
   * It carries Amatic SC as well, because --font-hand stays as it is.
   */
  google: string | null;
  /** Fontshare links, one family per URL (see README.md for why). */
  fontshare: readonly string[];
  /** The four roles, or null to keep what src/index.css defines. */
  vars: Readonly<Record<FontRole, string>> | null;
}

export const CURRENT_ID = 'current';

const rubik: Typeface = { family: 'Rubik', weights: [400, 500, 600, 700] };
const heebo: Typeface = { family: 'Heebo', weights: [300, 400, 500, 600, 700, 800] };
const plexHebrew: Typeface = { family: 'IBM Plex Sans Hebrew', weights: [300, 400, 600, 700] };
const heeboB: Typeface = { family: 'Heebo', weights: [300, 400, 700, 900] };
const assistant: Typeface = { family: 'Assistant', weights: [300, 400, 700, 800] };
const rubikE: Typeface = { family: 'Rubik', weights: [300, 400, 600, 800] };
const geistMono: Typeface = { family: 'Geist Mono', weights: [400, 500] };

export const presets: readonly FontPreset[] = [
  {
    // Today's site. No stylesheet and no values: index.html and src/index.css already say it all.
    id: CURRENT_ID,
    letter: '',
    name: 'הנוכחי',
    heDisplay: rubik,
    heBody: heebo,
    enDisplay: { family: 'Plus Jakarta Sans', weights: [500, 600, 700, 800] },
    mono: { family: 'System mono', weights: [400, 700], system: true },
    google: null,
    fontshare: [],
    vars: null,
  },
  {
    id: 'a',
    letter: 'A',
    name: 'Space OS',
    heDisplay: plexHebrew,
    heBody: plexHebrew,
    enDisplay: { family: 'Syne', weights: [600, 700, 800] },
    mono: { family: 'JetBrains Mono', weights: [400, 500] },
    google:
      'https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&family=IBM+Plex+Sans+Hebrew:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&family=Syne:wght@600;700;800&display=swap',
    fontshare: [],
    vars: {
      '--font-he-display': '"IBM Plex Sans Hebrew", ui-sans-serif, system-ui, sans-serif',
      '--font-he-body': '"IBM Plex Sans Hebrew", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
      '--font-en-display': '"Syne", "IBM Plex Sans Hebrew", ui-sans-serif, system-ui, sans-serif',
      '--font-mono':
        '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
  },
  {
    id: 'b',
    letter: 'B',
    name: 'Awwwards / Basement',
    heDisplay: heeboB,
    heBody: heeboB,
    enDisplay: { family: 'Clash Display', weights: [500, 600, 700] },
    mono: geistMono,
    google:
      'https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&family=Geist+Mono:wght@400;500&family=Heebo:wght@300;400;700;900&display=swap',
    fontshare: ['https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap'],
    vars: {
      '--font-he-display': '"Heebo", ui-sans-serif, system-ui, sans-serif',
      '--font-he-body': '"Heebo", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
      '--font-en-display': '"Clash Display", "Heebo", ui-sans-serif, system-ui, sans-serif',
      '--font-mono':
        '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
  },
  {
    id: 'c',
    letter: 'C',
    name: 'Cyber Mechanical',
    heDisplay: { family: 'Miriam Libre', weights: [400, 700] },
    heBody: { family: 'Noto Sans Hebrew', weights: [300, 400, 600] },
    enDisplay: { family: 'Unbounded', weights: [500, 700, 800] },
    mono: { family: 'Kode Mono', weights: [400, 500] },
    google:
      'https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&family=Kode+Mono:wght@400;500&family=Miriam+Libre:wght@400;700&family=Noto+Sans+Hebrew:wght@300;400;600&family=Unbounded:wght@500;700;800&display=swap',
    fontshare: [],
    vars: {
      '--font-he-display': '"Miriam Libre", "Noto Sans Hebrew", ui-sans-serif, system-ui, sans-serif',
      '--font-he-body': '"Noto Sans Hebrew", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
      '--font-en-display': '"Unbounded", "Noto Sans Hebrew", ui-sans-serif, system-ui, sans-serif',
      '--font-mono':
        '"Kode Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
  },
  {
    id: 'd',
    letter: 'D',
    name: 'Dark Luxury Studio',
    heDisplay: assistant,
    heBody: assistant,
    // Satoshi carries the Latin role (wordmark, product name). Instrument Serif has one weight and
    // no upright bold, so it can only be an accent.
    enDisplay: { family: 'Satoshi', weights: [400, 500, 700] },
    enAccent: { family: 'Instrument Serif', weights: [400], ital: true },
    mono: { family: 'Space Mono', weights: [400, 700] },
    google:
      'https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&family=Assistant:wght@300;400;700;800&family=Instrument+Serif:ital@1&family=Space+Mono:wght@400;700&display=swap',
    fontshare: ['https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap'],
    vars: {
      '--font-he-display': '"Assistant", ui-sans-serif, system-ui, sans-serif',
      '--font-he-body': '"Assistant", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
      '--font-en-display': '"Satoshi", "Assistant", ui-sans-serif, system-ui, sans-serif',
      '--font-mono':
        '"Space Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
  },
  {
    id: 'e',
    letter: 'E',
    name: 'Precision Hardware',
    heDisplay: rubikE,
    heBody: rubikE,
    enDisplay: { family: 'Space Grotesk', weights: [500, 700] },
    mono: geistMono,
    google:
      'https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&family=Geist+Mono:wght@400;500&family=Rubik:wght@300;400;600;800&family=Space+Grotesk:wght@500;700&display=swap',
    fontshare: [],
    vars: {
      '--font-he-display': '"Rubik", ui-sans-serif, system-ui, sans-serif',
      '--font-he-body': '"Rubik", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
      '--font-en-display': '"Space Grotesk", "Rubik", ui-sans-serif, system-ui, sans-serif',
      '--font-mono':
        '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
  },
];

/** The preset with this id, or today's fonts when the id is unknown. */
export function presetById(id: string | null): FontPreset {
  return presets.find((preset) => preset.id === id) ?? presets[0];
}

/** The preset's web fonts, each family once. Hebrew faces come first. */
export function webFaces(preset: FontPreset): Array<Typeface & { hebrew: boolean }> {
  const faces = [
    { ...preset.heDisplay, hebrew: true },
    { ...preset.heBody, hebrew: true },
    { ...preset.enDisplay, hebrew: false },
    ...(preset.enAccent ? [{ ...preset.enAccent, hebrew: false }] : []),
    { ...preset.mono, hebrew: false },
  ];
  return faces.filter((face, index) => !face.system && faces.findIndex((other) => other.family === face.family) === index);
}

/** Every stylesheet the preset loads. */
export function stylesheetsOf(preset: FontPreset): string[] {
  return [...(preset.google ? [preset.google] : []), ...preset.fontshare];
}
