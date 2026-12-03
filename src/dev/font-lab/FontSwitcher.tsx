import { ArrowLeft, Check, ChevronDown, ChevronUp, RotateCcw, Type } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { LiquidGlassSurface } from '@/components/ui/LiquidGlass';
import { Latin, MissingFaces, PresetName } from './parts';
import { CURRENT_ID, presetById, presets, webFaces } from './presets';
import { SPECIMEN_PATH, choosePreset, useFontLab } from './runtime';

const OPEN_KEY = 'qweryo-font-lab:open';

function readOpen(): boolean {
  try {
    return localStorage.getItem(OPEN_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * The floating font switcher. It sits in the bottom end corner, under the navbar's layer, and never
 * grows tall enough to reach the navbar. As a 'card' zone it rests the page grid while the cursor is
 * on it, like every other glass panel, and the magnifier droplet steps aside.
 */
export function FontSwitcher() {
  const { id, loading, missing } = useFontLab();
  const [open, setOpen] = useState(readOpen);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(OPEN_KEY, open ? '1' : '0');
    } catch {
      // Storage is blocked: the panel just opens closed next time.
    }
  }, [open]);

  const closeOnEscape = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !open) return;
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <LiquidGlassSurface
      zone="card"
      role="region"
      aria-label="החלפת גופנים"
      className="fl-switcher fl-ui"
      data-open={open}
      onKeyDown={closeOnEscape}
    >
      <button
        ref={toggle}
        type="button"
        className="fl-toggle"
        aria-expanded={open}
        aria-controls="font-lab-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <Type size={17} aria-hidden />
        גופנים
        <span className="fl-toggle-current">
          <PresetName preset={presetById(id)} />
        </span>
        {open ? <ChevronDown size={17} aria-hidden /> : <ChevronUp size={17} aria-hidden />}
      </button>

      <div id="font-lab-panel" className="fl-panel" hidden={!open}>
        {/* Lenis leaves the wheel alone here, so a long list scrolls by itself. */}
        <ul className="fl-options" data-lenis-prevent>
          {presets.map((preset) => (
            <li key={preset.id}>
              <button
                type="button"
                className="fl-option"
                aria-pressed={preset.id === id}
                onClick={() => choosePreset(preset.id)}
              >
                <span className="fl-letter">{preset.letter}</span>
                <span>
                  <span className="fl-option-name">
                    <PresetName preset={preset} />
                  </span>
                  <span className="fl-option-families">
                    {/* No-break spaces keep a family name on one line; the list wraps between names. */}
                    <Latin>
                      {webFaces(preset)
                        .map((face) => face.family.replace(/ /g, '\u00A0'))
                        .join(', ')}
                    </Latin>
                  </span>
                </span>
                {preset.id === id ? <Check size={16} aria-hidden /> : null}
              </button>
            </li>
          ))}
        </ul>

        <p className="fl-status" role="status" data-tone={missing.length ? 'warning' : undefined}>
          {loading ? 'טוען גופנים…' : <MissingFaces faces={missing} />}
        </p>

        <div className="fl-footer">
          <a href={SPECIMEN_PATH} className="fl-action">
            דף ההשוואה
            <ArrowLeft size={15} aria-hidden />
          </a>
          <button type="button" className="fl-action" onClick={() => choosePreset(CURRENT_ID)}>
            <RotateCcw size={15} aria-hidden />
            איפוס
          </button>
        </div>
      </div>
    </LiquidGlassSurface>
  );
}
