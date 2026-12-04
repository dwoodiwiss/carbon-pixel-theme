/**
 * Hand-drawn pixel icons: status and feedback. Same rules as icon-data.ts:
 * an 8×8 grid ('#' = ink), named after Carbon's icons in kebab case.
 *
 * Small helpers build the status badges and slashes that Carbon puts on
 * these icons, so every variant shares one drawing of the badge.
 */
type Grid = string[];

const g = (rows: Grid) => rows.map((r) => r.split(''));
const s = (cells: string[][]) => cells.map((r) => r.join(''));

/** Clear the bottom-right 4×4 and draw a 3×3 badge in the bottom-right corner. */
function badge(base: Grid, mark: Grid): Grid {
  const c = g(base);
  for (let y = 4; y < 8; y++) for (let x = 4; x < 8; x++) c[y][x] = '.';
  mark.forEach((row, y) => row.split('').forEach((v, x) => (c[y + 5][x + 5] = v)));
  return s(c);
}

/** Draw a slash from the top-right corner to the bottom-left, with a 1px gap on its left. */
function slash(base: Grid): Grid {
  const c = g(base);
  for (let i = 0; i < 8; i++) {
    const x = 7 - i;
    c[i][x] = '#';
    if (x - 1 >= 0) c[i][x - 1] = '.';
  }
  return s(c);
}

/** Keep only the left half (columns 0-3). */
const leftHalf = (rows: Grid): Grid => rows.map((r) => r.slice(0, 4) + '....');
const flipY = (rows: Grid): Grid => [...rows].reverse();

// 3×3 status badges.
const WARN = ['.#.', '###', '###'];
const ERR = ['##.', '#.#', '.##'];
const CANCEL = ['#.#', '.#.', '#.#'];

const ring: Grid = ['..####..', '.#....#.', '#......#', '#......#', '#......#', '#......#', '.#....#.', '..####..'];
const checkCircle: Grid = ['..####..', '.#....#.', '#....#.#', '#...#..#', '##.#...#', '#.#....#', '.#....#.', '..####..'];
const checkFilled: Grid = ['..####..', '.######.', '######.#', '#.###.##', '##.#.###', '###.####', '.######.', '..####..'];
const inProgress: Grid = ['..####..', '.#..###.', '#...####', '#...####', '#....###', '#......#', '.#....#.', '..####..'];
const incomplete: Grid = ['..##.#..', '.###..#.', '####....', '####...#', '####...#', '####....', '.###..#.', '..##.#..'];
const bellFilled: Grid = ['...##...', '..####..', '.######.', '.######.', '.######.', '########', '........', '...##...'];
const xFilled: Grid = ['..####..', '.######.', '##.##.##', '###..###', '###..###', '##.##.##', '.######.', '..####..'];
const xOutline: Grid = ['..####..', '.#....#.', '#.#..#.#', '#..##..#', '#..##..#', '#.#..#.#', '.#....#.', '..####..'];
const thumbUp: Grid = ['...#....', '...##...', '...#.###', '##.#...#', '##.#...#', '##.#...#', '##.#..#.', '##.####.'];
const thumbUpFilled: Grid = ['...#....', '...##...', '...#####', '##.#####', '##.#####', '##.#####', '##.#####', '##.####.'];
const starFilled: Grid = ['...##...', '..####..', '########', '.######.', '..####..', '.######.', '.##..##.', '##....##'];

export const STATUS_FEEDBACK_ICONS: Record<string, Grid> = {
  // Warning family
  warning: ['..####..', '.#.##.#.', '#..##..#', '#..##..#', '#......#', '#..##..#', '.#....#.', '..####..'],
  'warning-alt': ['...##...', '..#..#..', '..#..#..', '.#.##.#.', '.#.##.#.', '#......#', '#..##..#', '########'],
  'warning-alt-filled': ['...##...', '..####..', '..####..', '.##..##.', '.##..##.', '########', '###..###', '########'],
  'warning-alt-inverted': ['########', '#..##..#', '.#.##.#.', '.#....#.', '..####..', '..#..#..', '...##...', '...##...'],
  'warning-alt-inverted-filled': ['########', '###..###', '.##..##.', '.######.', '..#..#..', '..####..', '...##...', '...##...'],
  'warning-square': ['########', '#..##..#', '#..##..#', '#..##..#', '#......#', '#..##..#', '#......#', '########'],
  'warning-square-filled': ['########', '###..###', '###..###', '###..###', '########', '###..###', '########', '########'],
  'warning-hex': ['.######.', '.#.##.#.', '#..##..#', '#..##..#', '#......#', '#..##..#', '.#....#.', '.######.'],
  'warning-hex-filled': ['.######.', '.##..##.', '###..###', '###..###', '########', '###..###', '.######.', '.######.'],
  'warning-diamond': ['...##...', '..#..#..', '.#.##.#.', '#..##..#', '#......#', '.#.##.#.', '..#..#..', '...##...'],
  'warning-other': ['.###....', '#.#.#...', '#.#.#...', '#...#...', '#.#.#...', '.###.###', '........', '...#####'],

  // Error and misuse
  error: ['..####..', '.#....#.', '#.#....#', '#..#...#', '#...#..#', '#....#.#', '.#....#.', '..####..'],
  'error-outline': ['..####..', '.#....#.', '#......#', '#..#...#', '#...#..#', '#......#', '.#....#.', '..####..'],
  misuse: xFilled,
  'misuse-outline': xOutline,
  'close-filled': xFilled,
  'close-outline': xOutline,

  // Information
  information: ['..####..', '.#.##.#.', '#......#', '#.###..#', '#..##..#', '#.####.#', '.#....#.', '..####..'],
  'information-square': ['########', '#..##..#', '#......#', '#.###..#', '#..##..#', '#..##..#', '#.####.#', '########'],
  'information-square-filled': ['########', '###..###', '########', '##...###', '###..###', '###..###', '##....##', '########'],
  'information-disabled': ['..####.#', '.#.#..#.', '#....#.#', '#.#.#..#', '#..#...#', '#.#....#', '.#....#.', '#.####..'],

  // Checkmark variants
  'checkmark-outline': checkCircle,
  'checkmark-outline-warning': badge(checkCircle, WARN),
  'checkmark-outline-error': badge(checkCircle, ERR),
  'checkmark-filled-warning': badge(checkFilled, WARN),
  'checkmark-filled-error': badge(checkFilled, ERR),

  // Progress states
  'in-progress': inProgress,
  'in-progress-error': badge(inProgress, ERR),
  'in-progress-warning': badge(inProgress, WARN),
  pending: ['..####..', '.#....#.', '#......#', '##.##.##', '##.##.##', '#......#', '.#....#.', '..####..'],
  'pending-filled': ['..####..', '.######.', '########', '#.#..#.#', '#.#..#.#', '########', '.######.', '..####..'],
  incomplete,
  'incomplete-cancel': badge(incomplete, CANCEL),
  'incomplete-error': badge(incomplete, ERR),
  'incomplete-warning': badge(incomplete, WARN),
  undefined: ['...##...', '..#..#..', '.#....#.', '#.####.#', '#.####.#', '.#....#.', '..#..#..', '...##...'],
  'undefined-filled': ['...##...', '..####..', '.######.', '##....##', '##....##', '.######.', '..####..', '...##...'],
  'circle-dash': ['...##...', '.#....#.', '#......#', '........', '........', '#......#', '.#....#.', '...##...'],
  'circle-filled': ['..####..', '.#....#.', '#..##..#', '#.####.#', '#.####.#', '#..##..#', '.#....#.', '..####..'],
  'subtract-alt': ['..####..', '.#....#.', '#......#', '#.####.#', '#.####.#', '#......#', '.#....#.', '..####..'],

  // Locks
  locked: ['..####..', '.#....#.', '.#....#.', '########', '#......#', '#..##..#', '#......#', '########'],
  unlocked: ['.####...', '#....#..', '#.......', '########', '#......#', '#..##..#', '#......#', '########'],

  // Notifications
  'notification-new': ['...#.##.', '..###..#', '.#####..', '.######.', '.######.', '########', '........', '...##...'],
  'notification-filled': bellFilled,
  'notification-off': ['...##..#', '..#..##.', '.#...#..', '.#..#.#.', '.#.#..#.', '###.####', '.#......', '#..##...'],
  'notification-off-filled': slash(bellFilled),

  // Help
  'help-filled': ['..####..', '.##..##.', '##.##.##', '#####.##', '###..###', '########', '.##..##.', '..####..'],
  unknown: ['...##...', '..#..#..', '.#.##.#.', '#....#.#', '#..##..#', '.#....#.', '..####..', '...##...'],
  'unknown-filled': ['...##...', '..####..', '.##..##.', '#####.##', '####.###', '.######.', '..#..#..', '...##...'],

  // Feedback
  'thumbs-up': thumbUp,
  'thumbs-up-filled': thumbUpFilled,
  'thumbs-down': flipY(thumbUp),
  'thumbs-down-filled': flipY(thumbUpFilled),
  'face-satisfied': ['..####..', '.#....#.', '#.#..#.#', '#......#', '#.#..#.#', '#..##..#', '.#....#.', '..####..'],
  'face-neutral': ['..####..', '.#....#.', '#.#..#.#', '#......#', '#......#', '#.####.#', '.#....#.', '..####..'],
  'face-dissatisfied': ['..####..', '.#....#.', '#.#..#.#', '#......#', '#..##..#', '#.#..#.#', '.#....#.', '..####..'],
  star: ['...##...', '..#..#..', '###..###', '.#....#.', '..#..#..', '.#....#.', '.#.##.#.', '##....##'],
  'star-filled': starFilled,
  'star-half': leftHalf(starFilled),
  flag: ['#######.', '#....#..', '#...#...', '#....#..', '#######.', '#.......', '#.......', '#.......'],
  'flag-filled': ['#######.', '######..', '#####...', '######..', '#######.', '#.......', '#.......', '#.......'],
};
