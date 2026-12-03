import { useInView } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LiquidPortfolioCard } from '@/components/portfolio/LiquidPortfolioCard';
import { liquidButtonClasses } from '@/components/ui/LiquidGlass';
import { brand } from '@/config/brand';
import { projects } from '@/data/projects';
import { Latin, MissingFaces, PresetName } from './parts';
import { CURRENT_ID, presetById, presets, type FontPreset, type Typeface } from './presets';
import { choosePreset, useFontLab } from './runtime';

/** True to this site: React, TypeScript, Vite and Tailwind. No Next.js, no WebGL. */
const TAGS = ['React 18.3', 'TypeScript 5.9', 'Vite 8', 'Tailwind CSS 4'];

const MARQUEE = [
  { text: 'בניית אתרים', lang: 'he' },
  { text: 'Web Development', lang: 'en' },
  { text: 'פתרונות תוכנה', lang: 'he' },
  { text: 'Software Solutions', lang: 'en' },
  { text: brand.slogan, lang: 'he' },
  { text: brand.productName, lang: 'en' },
] as const;

/**
 * The pairing's four font roles for its own wrapper, plus the weights the sample uses. The weights
 * come from what the pairing really loads: its heaviest Hebrew heading weight, its lightest body.
 */
function scopeOf(preset: FontPreset): CSSProperties {
  const medium = preset.enDisplay.weights.filter((weight) => weight >= 500);
  return {
    ...preset.vars,
    '--fl-heading-weight': Math.max(...preset.heDisplay.weights),
    '--fl-body-weight': Math.min(...preset.heBody.weights),
    '--fl-en-weight': Math.max(...preset.enDisplay.weights),
    '--fl-overline-weight': Math.min(...(medium.length ? medium : preset.enDisplay.weights)),
    '--fl-mono-weight': Math.min(...preset.mono.weights),
    ...(preset.enAccent && preset.vars
      ? { '--fl-en-accent': `"${preset.enAccent.family}", ${preset.vars['--font-en-display']}` }
      : null),
  } as CSSProperties;
}

function describe(face: Typeface): string {
  return `${face.family} ${face.weights.join(', ')}${face.ital ? ' Italic' : ''}`;
}

/** Which family does what, as rows of [role, family and weights]. */
function rolesOf(preset: FontPreset): Array<[string, string]> {
  const rows: Array<[string, string]> = [];
  if (preset.heDisplay.family === preset.heBody.family) {
    rows.push(['עברית', describe(preset.heDisplay)]);
  } else {
    rows.push(['כותרות בעברית', describe(preset.heDisplay)], ['טקסט בעברית', describe(preset.heBody)]);
  }
  rows.push(['אנגלית', describe(preset.enDisplay)]);
  if (preset.enAccent) rows.push(['הדגשה באנגלית', describe(preset.enAccent)]);
  rows.push(['מונו', describe(preset.mono)]);
  return rows;
}

/** The only moving thing in the lab. It runs while it is on screen and stands still for reduced motion. */
function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <div ref={ref} className="fl-marquee" dir="ltr" data-paused={!inView}>
      <div className="fl-marquee-track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} className="fl-marquee-group" aria-hidden={copy || undefined}>
            {MARQUEE.map((item) => (
              <li key={item.text} className="fl-marquee-item">
                <span lang={item.lang} dir={item.lang === 'he' ? 'rtl' : 'ltr'}>
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** The blocks every pairing is judged on. The hero copy is the site's real copy. */
function Sample({ index }: { index: string }) {
  const project = projects[0];

  return (
    <div className="fl-sample">
      <div className="fl-sample-grid">
        <div className="fl-sample-text">
          <p className="fl-overline" dir="ltr" lang="en">
            <span className="fl-index">{index}</span>
            Web development &amp; software
          </p>

          <p className="fl-headline">
            אתרים ואפליקציות ברמה של חברות הייטק.
            <span className="fl-headline-sub">בלי לשלם על משרדים מנופחים.</span>
          </p>

          <p className="fl-body">
            אתם מדברים ישירות איתי, מקבלים עיצוב ופיתוח מאפס בדיוק לפי הטעם שלכם, וחוסכים{' '}
            <span dir="ltr" className="fl-nums">
              20%–30%
            </span>{' '}
            מול המחירים של סוכנויות גדולות.
          </p>

          {/* The hero's two buttons, as pictures of buttons: nothing here should take focus. */}
          <div className="fl-actions" aria-hidden>
            <span className={liquidButtonClasses('primary', 'lg')}>
              התחל פרויקט
              <ArrowLeft size={18} />
            </span>
            <span className={liquidButtonClasses('glass', 'lg')}>
              <span>
                התנסה ב־
                <span lang="en" className="whitespace-nowrap font-brand font-semibold tracking-[-0.01em]">
                  {brand.productName}
                </span>
              </span>
            </span>
          </div>

          <p className="fl-en" dir="ltr" lang="en">
            Think ahead, <span className="fl-accent">think {brand.brandNameEn}.</span>
          </p>

          <Marquee />

          <ul className="fl-tags" dir="ltr" lang="en">
            {TAGS.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        {project ? (
          <div className="fl-card">
            <LiquidPortfolioCard project={project} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function PresetBlock({
  preset,
  index,
  active,
  missing,
}: {
  preset: FontPreset;
  index: string;
  active: boolean;
  missing: readonly string[];
}) {
  const titleId = `preset-${preset.id}-title`;

  return (
    <section
      id={`preset-${preset.id}`}
      className="fl-preset"
      aria-labelledby={titleId}
      data-accent={preset.enAccent ? '' : undefined}
      style={scopeOf(preset)}
    >
      <header className="fl-preset-head">
        <div>
          <h2 id={titleId} className="fl-preset-title">
            <span className="fl-letter">{preset.letter}</span>
            <Latin>{preset.name}</Latin>
          </h2>
          <dl className="fl-roles">
            {rolesOf(preset).map(([role, fonts]) => (
              <div key={role}>
                <dt>{role}</dt>
                <dd>
                  <Latin>{fonts}</Latin>
                </dd>
              </div>
            ))}
          </dl>
          <p className="fl-status" role="status" data-tone="warning">
            <MissingFaces faces={missing} />
          </p>
        </div>

        {active ? (
          <p className="fl-active">
            <Check size={16} aria-hidden />
            פעיל באתר
          </p>
        ) : (
          <button
            type="button"
            className="fl-apply"
            onClick={() => {
              choosePreset(preset.id);
              location.assign('/');
            }}
          >
            הצגה באתר
            <ArrowLeft size={16} aria-hidden />
          </button>
        )}
      </header>

      <div className="fl-frames">
        <div className="fl-frame" data-view="desktop">
          <p className="fl-frame-label">דסקטופ</p>
          <div className="fl-frame-body">
            <Sample index={index} />
          </div>
        </div>
        <div className="fl-frame" data-view="mobile">
          <p className="fl-frame-label">מובייל, רוחב 390</p>
          <div className="fl-frame-body">
            <Sample index={index} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * /font-lab: the five candidate pairings one under the other, each as a wide view next to a 390px
 * frame. Every pairing sets the four font roles on its own wrapper, so they all show at once.
 * `report` resolves with the faces that failed to load, per preset id.
 */
export function SpecimenPage({ report }: { report: Promise<Record<string, string[]>> }) {
  const { id } = useFontLab();
  const [missing, setMissing] = useState<Record<string, string[]>>({});
  const candidates = presets.filter((preset) => preset.vars);

  useEffect(() => {
    let alive = true;
    void report.then((result) => {
      if (alive) setMissing(result);
    });
    return () => {
      alive = false;
    };
  }, [report]);

  return (
    <div className="fl-page fl-ui">
      <header className="fl-bar">
        <div className="fl-wrap">
          <a href="/" className="fl-action">
            <ArrowRight size={15} aria-hidden />
            חזרה לאתר
          </a>
          <p className="fl-bar-title">
            באתר עכשיו: <PresetName preset={presetById(id)} />
          </p>
          {id === CURRENT_ID ? null : (
            <button type="button" className="fl-action" onClick={() => choosePreset(CURRENT_ID)}>
              <RotateCcw size={15} aria-hidden />
              איפוס
            </button>
          )}
          <nav className="fl-jump" aria-label="קפיצה לזיווג">
            {candidates.map((preset) => (
              <a key={preset.id} href={`#preset-${preset.id}`} aria-label={preset.name}>
                <span className="fl-letter">{preset.letter}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="fl-wrap">
        <div className="fl-intro">
          <h1>מעבדת גופנים</h1>
          <p>
            חמשת הזיווגים, אחד מתחת לשני, על הטקסטים האמיתיים של האתר. לכל זיווג יש תצוגה רחבה ולידה מסגרת מובייל.
            כשאחד מהם נראה טוב, לוחצים על "הצגה באתר" ורואים אותו על האתר עצמו.
          </p>
          <p>
            הטקסט הרץ, שורת הפתיח באנגלית ותגיות המונו קיימים רק בדף הזה. באתר עצמו מתחלפים הגופנים בלבד, והעיצוב נשאר
            כמו שהוא.
          </p>
        </div>

        <section aria-labelledby="fl-glance-title">
          <h2 id="fl-glance-title" className="fl-section-title">
            מבט מהיר
          </h2>
          <div className="fl-glance">
            {candidates.map((preset) => (
              <a key={preset.id} href={`#preset-${preset.id}`} className="fl-glance-row" style={scopeOf(preset)}>
                <span className="fl-glance-name">
                  <span className="fl-letter">{preset.letter}</span>
                  <Latin>{preset.name}</Latin>
                </span>
                <span className="fl-glance-he">אתרים ואפליקציות ברמה של חברות הייטק.</span>
                <span className="fl-glance-en" dir="ltr" lang="en">
                  {brand.productName}
                </span>
                <span className="fl-glance-mono" dir="ltr" lang="en">
                  {TAGS[1]}, {TAGS[2]}
                </span>
              </a>
            ))}
          </div>
        </section>

        {candidates.map((preset, index) => (
          <PresetBlock
            key={preset.id}
            preset={preset}
            index={String(index + 1).padStart(2, '0')}
            active={preset.id === id}
            missing={missing[preset.id] ?? []}
          />
        ))}
      </main>
    </div>
  );
}
