import { startPixelIcons } from './pixelate.js';
/** Pixel levels, in order of increasing pixelation. `off` is stock Carbon. */
export const PIXEL_LEVELS = ['off', 'block', 'dither', 'bitmap', 'bitmap-1bit'] as const;
export type PixelLevel = (typeof PIXEL_LEVELS)[number];

/** Carbon's four built-in themes. */
export const CARBON_THEMES = ['white', 'g10', 'g90', 'g100'] as const;
export type CarbonTheme = (typeof CARBON_THEMES)[number];

export const DEFAULT_PIXEL_LEVEL: PixelLevel = 'block';

export const PIXEL_LEVEL_LABELS: Record<PixelLevel, string> = {
  off: 'Off (Carbon)',
  block: 'Block',
  dither: 'Dither',
  bitmap: 'Bitmap Color',
  'bitmap-1bit': 'Bitmap 1-bit',
};

export const CARBON_THEME_LABELS: Record<CarbonTheme, string> = {
  white: 'White',
  g10: 'G10',
  g90: 'G90',
  g100: 'G100',
};

export const LEVEL_ATTRIBUTE = 'data-pixel-level';
export const LEVEL_EVENT = 'cdsp:levelchange';
export const THEME_EVENT = 'cdsp:themechange';

const LEVEL_KEY = 'carbon-pixel-level';
const THEME_KEY = 'carbon-pixel-theme';

export function isPixelLevel(value: unknown): value is PixelLevel {
  return typeof value === 'string' && (PIXEL_LEVELS as readonly string[]).includes(value);
}

export function isCarbonTheme(value: unknown): value is CarbonTheme {
  return typeof value === 'string' && (CARBON_THEMES as readonly string[]).includes(value);
}

function root(target?: Element): Element | null {
  if (target) return target;
  return typeof document === 'undefined' ? null : document.documentElement;
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: the choice lasts for this page view only */
  }
}

/** The level set on `target` (default: <html>), or the default level. */
export function getPixelLevel(target?: Element): PixelLevel {
  const value = root(target)?.getAttribute(LEVEL_ATTRIBUTE);
  return isPixelLevel(value) ? value : DEFAULT_PIXEL_LEVEL;
}

/**
 * Set the pixel level on `target` (default: <html>).
 * Pass `persist: true` to remember it in localStorage.
 */
export function setPixelLevel(level: PixelLevel, options: { target?: Element; persist?: boolean } = {}) {
  const el = root(options.target);
  if (!el) return;
  el.setAttribute(LEVEL_ATTRIBUTE, level);
  startPixelIcons();
  if (options.persist) write(LEVEL_KEY, level);
  el.dispatchEvent(new CustomEvent(LEVEL_EVENT, { bubbles: true, detail: { level } }));
}

/** The Carbon theme class on `target` (default: <html>), if any. */
export function getCarbonTheme(target?: Element): CarbonTheme | null {
  const el = root(target);
  if (!el) return null;
  return CARBON_THEMES.find((t) => el.classList.contains(`cds--${t}`)) ?? null;
}

/**
 * Apply a Carbon theme by putting Carbon's own zone class (cds--white,
 * cds--g10, cds--g90 or cds--g100) on `target` (default: <html>).
 * Apps that wrap content in Carbon's <Theme> should change that prop instead.
 */
export function setCarbonTheme(theme: CarbonTheme, options: { target?: Element; persist?: boolean } = {}) {
  const el = root(options.target);
  if (!el) return;
  CARBON_THEMES.forEach((t) => el.classList.remove(`cds--${t}`));
  el.classList.add(`cds--${theme}`);
  if (options.persist) write(THEME_KEY, theme);
  el.dispatchEvent(new CustomEvent(THEME_EVENT, { bubbles: true, detail: { theme } }));
}

/** The level and theme saved by the switcher, if any. */
export function getSavedPreferences(): { level: PixelLevel | null; theme: CarbonTheme | null } {
  const level = read(LEVEL_KEY);
  const theme = read(THEME_KEY);
  return { level: isPixelLevel(level) ? level : null, theme: isCarbonTheme(theme) ? theme : null };
}
