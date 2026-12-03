import {
  CARBON_THEMES,
  CARBON_THEME_LABELS,
  DEFAULT_PIXEL_LEVEL,
  PIXEL_LEVELS,
  PIXEL_LEVEL_LABELS,
  type CarbonTheme,
  type PixelLevel,
  getCarbonTheme,
  getPixelLevel,
  getSavedPreferences,
  setCarbonTheme,
  setPixelLevel,
} from './levels.js';

export interface PixelSwitcherOptions {
  /** Element that receives data-pixel-level and the theme class. Default: <html>. */
  target?: Element;
  /** Where the switcher is appended. Default: <body>. */
  container?: Element;
  /** Level used when nothing is saved and none is set. Default: 'block'. */
  defaultLevel?: PixelLevel;
  /** Show Carbon's White/G10/G90/G100 themes as well. Default: true. */
  themes?: boolean;
  /** Theme used when nothing is saved and none is set. Default: 'white'. */
  defaultTheme?: CarbonTheme;
  /** Remember choices in localStorage. Default: true. */
  persist?: boolean;
  /** Start with the panel open. Default: false. */
  open?: boolean;
  onLevelChange?: (level: PixelLevel) => void;
  onThemeChange?: (theme: CarbonTheme) => void;
}

export interface PixelSwitcherHandle {
  element: HTMLElement;
  setLevel(level: PixelLevel): void;
  setTheme(theme: CarbonTheme): void;
  open(): void;
  close(): void;
  destroy(): void;
}

// 8×8 pixel drawing of a grid, used as the switcher's icon.
const ICON =
  '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M0 0h3v3H0zM5 0h3v3H5zM0 5h3v3H0zM5 5h3v3H5z"/></svg>';

const LEVEL_RANK: Record<PixelLevel, number> = { off: 0, block: 1, dither: 2, bitmap: 3, 'bitmap-1bit': 4 };

function meter(rank: number) {
  return `<span class="cdsp-switcher__meter" aria-hidden="true">${[1, 2, 3, 4]
    .map((i) => `<i class="${i <= rank ? 'on' : ''}"></i>`)
    .join('')}</span>`;
}

let count = 0;

/**
 * Add a floating switcher to the bottom-right corner of the page that
 * switches between stock Carbon (Off) and the four pixel levels, and
 * optionally between Carbon's four themes. Works without React.
 */
export function createPixelSwitcher(options: PixelSwitcherOptions = {}): PixelSwitcherHandle {
  const {
    target = document.documentElement,
    container = document.body,
    defaultLevel = DEFAULT_PIXEL_LEVEL,
    themes = true,
    defaultTheme = 'white',
    persist = true,
    open: startOpen = false,
    onLevelChange,
    onThemeChange,
  } = options;

  const id = `cdsp-switcher-${++count}`;
  const saved = persist ? getSavedPreferences() : { level: null, theme: null };
  let level: PixelLevel = saved.level ?? (target.hasAttribute('data-pixel-level') ? getPixelLevel(target) : defaultLevel);
  let theme: CarbonTheme = saved.theme ?? getCarbonTheme(target) ?? defaultTheme;

  const el = document.createElement('div');
  el.className = 'cdsp-switcher';
  el.innerHTML = `
    <div class="cdsp-switcher__panel" id="${id}-panel" role="dialog" aria-label="Carbon Pixel display" hidden>
      <span class="cdsp-switcher__legend" id="${id}-levels">Pixel level</span>
      <div class="cdsp-switcher__group" role="radiogroup" aria-labelledby="${id}-levels">
        ${PIXEL_LEVELS.map(
          (l) => `<button type="button" role="radio" class="cdsp-switcher__option" data-level="${l}">
            <span>${PIXEL_LEVEL_LABELS[l]}</span>${meter(LEVEL_RANK[l])}</button>`,
        ).join('')}
      </div>
      ${
        themes
          ? `<span class="cdsp-switcher__legend" id="${id}-themes">Carbon theme</span>
      <div class="cdsp-switcher__group cdsp-switcher__group--themes" role="radiogroup" aria-labelledby="${id}-themes">
        ${CARBON_THEMES.map(
          (t) => `<button type="button" role="radio" class="cdsp-switcher__option" data-theme="${t}">${CARBON_THEME_LABELS[t]}</button>`,
        ).join('')}
      </div>`
          : ''
      }
    </div>
    <button type="button" class="cdsp-switcher__toggle" aria-expanded="false" aria-controls="${id}-panel">
      ${ICON}<span class="cdsp-switcher__current"></span>
    </button>`;

  const panel = el.querySelector<HTMLElement>('.cdsp-switcher__panel')!;
  const toggle = el.querySelector<HTMLButtonElement>('.cdsp-switcher__toggle')!;
  const current = el.querySelector<HTMLElement>('.cdsp-switcher__current')!;

  function render() {
    current.textContent = PIXEL_LEVEL_LABELS[level];
    toggle.setAttribute('aria-label', `Display: ${PIXEL_LEVEL_LABELS[level]}${themes ? `, ${CARBON_THEME_LABELS[theme]}` : ''}`);
    el.querySelectorAll<HTMLElement>('[data-level]').forEach((b) => {
      const on = b.dataset.level === level;
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    el.querySelectorAll<HTMLElement>('[data-theme]').forEach((b) => {
      const on = b.dataset.theme === theme;
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
    });
  }

  function applyLevel(next: PixelLevel) {
    level = next;
    setPixelLevel(next, { target, persist });
    render();
    onLevelChange?.(next);
  }

  function applyTheme(next: CarbonTheme) {
    theme = next;
    setCarbonTheme(next, { target, persist });
    render();
    onThemeChange?.(next);
  }

  function openPanel() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    el.querySelector<HTMLElement>('[data-level][aria-checked="true"]')?.focus();
  }

  function closePanel(returnFocus = false) {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }

  function onClick(e: Event) {
    const t = e.target as Element;
    if (t.closest('.cdsp-switcher__toggle')) {
      panel.hidden ? openPanel() : closePanel();
      return;
    }
    const l = t.closest<HTMLElement>('[data-level]');
    if (l) applyLevel(l.dataset.level as PixelLevel);
    const th = t.closest<HTMLElement>('[data-theme]');
    if (th) applyTheme(th.dataset.theme as CarbonTheme);
  }

  // Arrow keys move within a radio group, as in any ARIA radiogroup.
  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && !panel.hidden) {
      closePanel(true);
      return;
    }
    const opt = (e.target as Element).closest<HTMLElement>('.cdsp-switcher__option');
    if (!opt) return;
    const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    const items = Array.from(opt.parentElement!.querySelectorAll<HTMLElement>('.cdsp-switcher__option'));
    const next = items[(items.indexOf(opt) + delta + items.length) % items.length];
    next.click();
    next.focus();
  }

  function onOutside(e: Event) {
    if (!panel.hidden && !el.contains(e.target as Node)) closePanel();
  }

  el.addEventListener('click', onClick);
  el.addEventListener('keydown', onKeydown);
  document.addEventListener('pointerdown', onOutside);
  container.appendChild(el);

  setPixelLevel(level, { target });
  if (themes) setCarbonTheme(theme, { target });
  render();
  if (startOpen) openPanel();

  return {
    element: el,
    setLevel: applyLevel,
    setTheme: applyTheme,
    open: openPanel,
    close: () => closePanel(),
    destroy() {
      el.removeEventListener('click', onClick);
      el.removeEventListener('keydown', onKeydown);
      document.removeEventListener('pointerdown', onOutside);
      el.remove();
    },
  };
}
