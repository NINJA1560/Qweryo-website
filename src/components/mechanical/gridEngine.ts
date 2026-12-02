import { mechanical } from '@/config/mechanical';
import { coarsePointer, interaction, onFrame, reducedMotion, wake } from '@/lib/interaction';

/**
 * 'cursor': dots near the mouse swell, light up and bulge like a lens over the grid.
 * 'ambient': touch devices, a faint crest that drifts through the dots with the scroll position.
 * 'static': reduced motion, the resting grid only.
 */
type Mode = 'cursor' | 'ambient' | 'static';

/** Inclusive cell bounds on the dot lattice. */
interface Box {
  i0: number;
  j0: number;
  i1: number;
  j1: number;
}

const TAU = Math.PI * 2;
const MAX_DPR = 2;
/** Backing-store budget in device px, so very large displays never allocate a runaway canvas. */
const MAX_PIXELS = 8_500_000;
const EPSILON = 0.004;

/** Dot energy time constants, ms: quick to wake, slow to settle, which reads as viscous. */
const RISE_TAU = 90;
const FALL_TAU = 300;
const SCROLL_TAU = 260;

/** A lit dot grows to SOLID_SCALE; inside the magnifier it opens into a ring of RING_SCALE. */
const SOLID_SCALE = 3;
const RING_SCALE = 6;
const RING_STROKE = 1.1;
const SOLID_ALPHA = 0.7;
const RING_ALPHA = 0.85;
/** Fisheye: how far the lens pushes dots away from its centre. */
const BULGE_SOLID = 0.2;
const BULGE_RING = 0.4;
/**
 * Share of electric lime at full energy. It scales with the cube of the energy, so only the dots
 * at the very centre pick it up and the rest of the light stays cool white.
 */
const FOCAL_SOLID = 0.3;
const FOCAL_RING = 0.85;
/** Crosshair ticks appear on the rings closest to the cursor. */
const TICK_START = 0.3;

const WAVE_LENGTH = 560;
const WAVE_ANGLE = 1.15;
const WAVE_SCROLL = 1400;
const WAVE_PEAK = 0.3;

const TINTS = 24;

function buildPalette(): string[] {
  const { specular, focal } = mechanical;
  return Array.from({ length: TINTS }, (_, level) => {
    const t = level / (TINTS - 1);
    const channel = (index: 0 | 1 | 2) => Math.round(specular[index] + (focal[index] - specular[index]) * t);
    return `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
  });
}

function readMode(): Mode {
  if (reducedMotion?.matches) return 'static';
  return coarsePointer?.matches ? 'ambient' : 'cursor';
}

/**
 * Draws the page grid on the given canvas and keeps it in step with the shared interaction state.
 * Works in device pixels with the lattice snapped to whole pixels, so every resting dot rasterises
 * identically at any zoom level. A frame repaints only the cells around the lens, never the page.
 * Returns the teardown function.
 */
export function mountMechanicalGrid(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return () => {};

  const background = getComputedStyle(canvas).backgroundColor;
  const palette = buildPalette();

  let mode = readMode();
  let dpr = 0;
  let width = 0;
  let height = 0;
  let step = 0;
  let cols = 0;
  let rows = 0;
  let originX = 0;
  let originY = 0;
  let restRadius = 0;
  let reach = 0;
  let energy = new Float32Array(0);
  let queue = new Int32Array(0);
  /** Cells that were drawn away from rest in the last frame. */
  let awake: Box | null = null;
  let lensX = 0;
  let lensY = 0;
  let lensGain = 0;
  let lensRing = 0;
  let scroll = 0;

  const drawActive = (index: number) => {
    const e = energy[index];
    const i = index % cols;
    let x = originX + i * step;
    let y = originY + ((index - i) / cols) * step;

    if (lensGain > 0) {
      const dx = x - lensX;
      const dy = y - lensY;
      const u2 = (dx * dx + dy * dy) / (reach * reach);
      if (u2 < 1) {
        const bulge = lensGain * (BULGE_SOLID + (BULGE_RING - BULGE_SOLID) * lensRing) * (1 - u2) * (1 - u2);
        x += dx * bulge;
        y += dy * bulge;
      }
    }

    const solid = 1 + e * (SOLID_SCALE - 1);
    const hollow = 1 + e * (RING_SCALE - 1);
    const radius = restRadius * (solid + (hollow - solid) * lensRing);
    const hole = Math.max(0, radius - RING_STROKE * dpr) * lensRing;
    const peak = SOLID_ALPHA + (RING_ALPHA - SOLID_ALPHA) * lensRing;
    const alpha = mechanical.restAlpha + (peak - mechanical.restAlpha) * e;
    const tint = e * e * e * (FOCAL_SOLID + (FOCAL_RING - FOCAL_SOLID) * lensRing);
    const color = palette[Math.round(tint * (TINTS - 1))];

    ctx.globalAlpha = alpha;
    ctx.beginPath();
    if (hole < 0.25 * dpr) {
      ctx.fillStyle = color;
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
      return;
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = radius - hole;
    ctx.arc(x, y, (radius + hole) / 2, 0, TAU);
    ctx.stroke();

    const ticks = (e * lensRing - TICK_START) / (1 - TICK_START);
    if (ticks <= 0) return;
    const near = radius + 2 * dpr;
    const far = near + (1.5 + 3 * ticks) * dpr;
    ctx.globalAlpha = alpha * 0.7 * ticks;
    ctx.lineWidth = dpr;
    ctx.beginPath();
    ctx.moveTo(x - far, y);
    ctx.lineTo(x - near, y);
    ctx.moveTo(x + near, y);
    ctx.lineTo(x + far, y);
    ctx.moveTo(x, y - far);
    ctx.lineTo(x, y - near);
    ctx.moveTo(x, y + near);
    ctx.lineTo(x, y + far);
    ctx.stroke();
  };

  /** Clears the cells of `box` and redraws them: resting dots in one batched path, lit dots one by one. */
  const paint = (box: Box) => {
    const half = step >> 1;
    const left = originX + box.i0 * step - half;
    const top = originY + box.j0 * step - half;
    const boxWidth = (box.i1 - box.i0 + 1) * step;
    const boxHeight = (box.j1 - box.j0 + 1) * step;

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, boxWidth, boxHeight);
    ctx.clip();
    ctx.globalAlpha = 1;
    ctx.fillStyle = background;
    ctx.fillRect(left, top, boxWidth, boxHeight);

    let queued = 0;
    ctx.beginPath();
    for (let j = box.j0; j <= box.j1; j++) {
      const y = originY + j * step;
      for (let i = box.i0; i <= box.i1; i++) {
        const index = j * cols + i;
        if (energy[index] > 0) {
          queue[queued++] = index;
          continue;
        }
        const x = originX + i * step;
        ctx.moveTo(x + restRadius, y);
        ctx.arc(x, y, restRadius, 0, TAU);
      }
    }
    ctx.globalAlpha = mechanical.restAlpha;
    ctx.fillStyle = palette[0];
    ctx.fill();

    for (let n = 0; n < queued; n++) drawActive(queue[n]);
    ctx.restore();
  };

  const paintAll = () => {
    ctx.globalAlpha = 1;
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
    paint({ i0: 0, j0: 0, i1: cols - 1, j1: rows - 1 });
  };

  /** Touch devices: a soft diagonal crest whose phase follows the scroll position. */
  const wave = () => {
    const cos = Math.cos(WAVE_ANGLE);
    const sin = Math.sin(WAVE_ANGLE);
    const length = WAVE_LENGTH * dpr;
    const phase = scroll / WAVE_SCROLL;
    for (let j = 0; j < rows; j++) {
      const along = (originY + j * step) * sin;
      for (let i = 0; i < cols; i++) {
        const crest = 0.5 + 0.5 * Math.cos(TAU * (((originX + i * step) * cos + along) / length + phase));
        const sharp = crest * crest * crest;
        const e = WAVE_PEAK * sharp * sharp;
        energy[j * cols + i] = e < EPSILON * 4 ? 0 : e;
      }
    }
  };

  const ambientFrame = (dt: number): boolean => {
    const target = window.scrollY;
    if (scroll === target) return false;
    const next = scroll + (target - scroll) * (1 - Math.exp(-dt / SCROLL_TAU));
    scroll = Math.abs(target - next) < 0.5 ? target : next;
    wave();
    paintAll();
    return scroll !== target;
  };

  const cursorFrame = (dt: number): boolean => {
    lensGain = interaction.proximity;
    lensRing = interaction.magnifier;
    lensX = interaction.smoothX * dpr;
    lensY = interaction.smoothY * dpr;

    let i0 = cols;
    let j0 = rows;
    let i1 = -1;
    let j1 = -1;
    if (awake) ({ i0, j0, i1, j1 } = awake);
    if (lensGain > 0) {
      i0 = Math.min(i0, Math.floor((lensX - reach - originX) / step));
      j0 = Math.min(j0, Math.floor((lensY - reach - originY) / step));
      i1 = Math.max(i1, Math.ceil((lensX + reach - originX) / step));
      j1 = Math.max(j1, Math.ceil((lensY + reach - originY) / step));
    }
    // One cell of margin: a lit dot never reaches further than that from its resting place.
    i0 = Math.max(0, i0 - 1);
    j0 = Math.max(0, j0 - 1);
    i1 = Math.min(cols - 1, i1 + 1);
    j1 = Math.min(rows - 1, j1 + 1);
    if (i0 > i1 || j0 > j1) return false;

    const rise = 1 - Math.exp(-dt / RISE_TAU);
    const fall = 1 - Math.exp(-dt / FALL_TAU);
    const reach2 = reach * reach;
    let busy = false;
    let next: Box | null = null;

    for (let j = j0; j <= j1; j++) {
      const dy = originY + j * step - lensY;
      for (let i = i0; i <= i1; i++) {
        const dx = originX + i * step - lensX;
        const u2 = (dx * dx + dy * dy) / reach2;
        // Fisheye falloff: a dome that stays strong through the middle and eases out at the rim.
        const target = u2 < 1 ? lensGain * (1 - u2) * Math.sqrt(1 - u2) : 0;
        const index = j * cols + i;
        let e = energy[index];
        if (e !== target) {
          e += (target - e) * (target > e ? rise : fall);
          if (Math.abs(target - e) < EPSILON) e = target;
          else busy = true;
          energy[index] = e;
        }
        if (e > 0) {
          if (next) {
            if (i < next.i0) next.i0 = i;
            if (i > next.i1) next.i1 = i;
            if (j < next.j0) next.j0 = j;
            if (j > next.j1) next.j1 = j;
          } else {
            next = { i0: i, j0: j, i1: i, j1: j };
          }
        }
      }
    }

    awake = next;
    paint({ i0, j0, i1, j1 });
    return busy;
  };

  /** Back to rest for the current mode: used after a resize and when a media query flips. */
  const settle = () => {
    mode = readMode();
    awake = null;
    lensGain = 0;
    lensRing = 0;
    scroll = window.scrollY;
    if (cols === 0) return;
    energy.fill(0);
    if (mode === 'ambient') wave();
    paintAll();
    wake();
  };

  const resize = () => {
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    if (cssWidth === 0 || cssHeight === 0) return;
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_DPR, Math.sqrt(MAX_PIXELS / (cssWidth * cssHeight)));
    const nextWidth = Math.round(cssWidth * ratio);
    const nextHeight = Math.round(cssHeight * ratio);
    if (ratio === dpr && nextWidth === width && nextHeight === height) return;

    dpr = ratio;
    width = nextWidth;
    height = nextHeight;
    canvas.width = width;
    canvas.height = height;
    step = Math.max(4, Math.round(mechanical.pitch * dpr));
    cols = Math.ceil(width / step) + 1;
    rows = Math.ceil(height / step) + 1;
    originX = Math.round((width - (cols - 1) * step) / 2);
    originY = step >> 1;
    restRadius = mechanical.dotRadius * dpr;
    reach = mechanical.radius * dpr;
    energy = new Float32Array(cols * rows);
    queue = new Int32Array(cols * rows);
    settle();
  };

  const handleScroll = () => {
    if (mode === 'ambient') wake();
  };

  // Browsers may drop a hidden tab's canvas bitmap; repaint when the page comes back.
  const handleVisibility = () => {
    if (!document.hidden) settle();
  };

  const stop = onFrame((dt) => {
    if (cols === 0 || mode === 'static') return false;
    return mode === 'ambient' ? ambientFrame(dt) : cursorFrame(dt);
  });

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener('contextrestored', settle);
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('visibilitychange', handleVisibility);
  coarsePointer?.addEventListener('change', settle);
  reducedMotion?.addEventListener('change', settle);
  resize();

  return () => {
    stop();
    observer.disconnect();
    canvas.removeEventListener('contextrestored', settle);
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', handleScroll);
    document.removeEventListener('visibilitychange', handleVisibility);
    coarsePointer?.removeEventListener('change', settle);
    reducedMotion?.removeEventListener('change', settle);
  };
}
