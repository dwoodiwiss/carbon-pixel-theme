/**
 * Pixel icons, drawn on an 8×8 grid ('#' = ink). Names follow Carbon's icon
 * names in kebab case. Rendered at 16px each grid cell is 2px, which matches
 * Block's grid unit.
 *
 * This file is the single source: `npm run build:icons` generates the Sass
 * copy used to swap the icons inside Carbon's own components.
 */
import { HAND_DRAWN_SETS } from './icon-sets/registry.js';

const base: Record<string, string[]> = {
  'chevron-down': ['........', '........', '#......#', '##....##', '.##..##.', '..####..', '...##...', '........'],
  close: ['##....##', '###..###', '.######.', '..####..', '..####..', '.######.', '###..###', '##....##'],
  add: ['...##...', '...##...', '...##...', '########', '########', '...##...', '...##...', '...##...'],
  subtract: ['........', '........', '........', '########', '########', '........', '........', '........'],
  checkmark: ['........', '.......#', '......##', '#....##.', '##..##..', '.####...', '..##....', '........'],
  'arrow-right': ['........', '....#...', '....##..', '########', '########', '....##..', '....#...', '........'],
  'arrow-up': ['...##...', '..####..', '.######.', '########', '...##...', '...##...', '...##...', '...##...'],
  search: ['.####...', '##..##..', '#....#..', '#....#..', '##..##..', '.#####..', '.....##.', '......##'],
  menu: ['########', '########', '........', '########', '########', '........', '########', '########'],
  'overflow-menu-vertical': ['...##...', '...##...', '........', '...##...', '...##...', '........', '...##...', '...##...'],
  'overflow-menu-horizontal': ['........', '........', '........', '##.##.##', '##.##.##', '........', '........', '........'],
  calendar: ['.#....#.', '########', '#......#', '########', '#.#.#..#', '#......#', '#.#.#..#', '########'],
  time: ['..####..', '.#....#.', '#..#...#', '#..#...#', '#..###.#', '#......#', '.#....#.', '..####..'],
  'warning-filled': ['...##...', '..####..', '..#..#..', '.##..##.', '.######.', '###..###', '########', '........'],
  'information-filled': ['..####..', '.##..##.', '########', '###..###', '###..###', '###..###', '.######.', '..####..'],
  'error-filled': ['..####..', '.######.', '##.#####', '###.####', '####.###', '#####.##', '.######.', '..####..'],
  'checkmark-filled': ['..####..', '.######.', '######.#', '#.###.##', '##.#.###', '###.####', '.######.', '..####..'],
  notification: ['...##...', '..####..', '.######.', '.######.', '.######.', '########', '........', '...##...'],
  user: ['..####..', '..####..', '..####..', '...##...', '.######.', '########', '########', '########'],
  settings: ['...##...', '.#.##.#.', '..####..', '###..###', '###..###', '..####..', '.#.##.#.', '...##...'],
  'trash-can': ['...##...', '########', '.#....#.', '.#.##.#.', '.#.##.#.', '.#.##.#.', '.#....#.', '..####..'],
  edit: ['.....##.', '....####', '...####.', '..####..', '.####...', '####....', '##......', '###.....'],
  copy: ['###.....', '#.#####.', '#.#...#.', '#.#...#.', '###...#.', '..#...#.', '..#####.', '........'],
  download: ['...##...', '...##...', '...##...', '.######.', '..####..', '...##...', '#......#', '########'],
  upload: ['...##...', '..####..', '.######.', '...##...', '...##...', '...##...', '#......#', '########'],
  view: ['........', '..####..', '.#....#.', '#..##..#', '#..##..#', '.#....#.', '..####..', '........'],
  'view-off': ['#.......', '.#####..', '.##...#.', '#..#...#', '#...#..#', '.#...##.', '..#####.', '.......#'],
  filter: ['########', '.######.', '..####..', '...##...', '...##...', '...##...', '...##...', '........'],
  'grid': ['###..###', '###..###', '###..###', '........', '........', '###..###', '###..###', '###..###'],
  home: ['...##...', '..####..', '.######.', '########', '.#....#.', '.#.##.#.', '.#.##.#.', '.######.'],
  'app-switcher': ['##.##.##', '##.##.##', '........', '##.##.##', '##.##.##', '........', '##.##.##', '##.##.##'],
  'help': ['..####..', '.##..##.', '.....##.', '....##..', '...##...', '...##...', '........', '...##...'],
};

const rotate = (rows: string[]) => rows[0].split('').map((_, x) => rows.map((r) => r[x]).reverse().join(''));
const flipX = (rows: string[]) => rows.map((r) => r.split('').reverse().join(''));
const flipY = (rows: string[]) => [...rows].reverse();

const core: Record<string, string[]> = {
  ...base,
  'chevron-up': flipY(base['chevron-down']),
  'chevron-left': rotate(base['chevron-down']),
  'chevron-right': flipX(rotate(base['chevron-down'])),
  'arrow-left': flipX(base['arrow-right']),
  'arrow-down': flipY(base['arrow-up']),
  // Carbon calls the UI Shell's app switcher icon 'switcher'.
  switcher: base['app-switcher'],
};

/**
 * Names drawn in more than one place. The first drawing wins (core first, then
 * the batches in registry order); `npm run build:icons` lists these.
 */
export const DUPLICATE_ICON_NAMES: string[] = [];

function combine(sets: Record<string, string[]>[]): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const set of sets) {
    for (const [name, rows] of Object.entries(set)) {
      if (name in out) DUPLICATE_ICON_NAMES.push(name);
      else out[name] = rows;
    }
  }
  return out;
}

/** Every hand-drawn icon, by Carbon name. */
export const PIXEL_ICON_DATA: Record<string, string[]> = combine([core, ...HAND_DRAWN_SETS.map((s) => s.icons)]);

/** SVG path for a grid, one 1×1 square per ink cell, merged along rows. */
export function pixelPath(rows: string[]): string {
  let d = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] === '#') {
        const s = x;
        while (x < row.length && row[x] === '#') x++;
        d += `M${s} ${y}h${x - s}v1h-${x - s}z`;
      } else x++;
    }
  });
  return d;
}
