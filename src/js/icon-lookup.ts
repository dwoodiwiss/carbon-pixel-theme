// Finds the pixel drawing for an icon name: hand-drawn first, then automatic.
import { PIXEL_ICON_DATA } from './icon-data.js';
import { AUTO_ICON_DATA } from './icon-data-auto.js';


/** Decodes a 16×16 hex grid (4 hex digits per row) into '#'/'.' rows. */
export function decodeHexGrid(hex: string): string[] {
  const rows: string[] = [];
  for (let i = 0; i < hex.length; i += 4) {
    rows.push(parseInt(hex.slice(i, i + 4), 16).toString(2).padStart(16, '0').replace(/1/g, '#').replace(/0/g, '.'));
  }
  return rows;
}

/** Rows for an icon: the hand-drawn 8×8 drawing, else the automatic 16×16 one, else undefined. */
export function pixelIconRows(name: string): string[] | undefined {
  if (PIXEL_ICON_DATA[name]) return PIXEL_ICON_DATA[name];
  const hex = AUTO_ICON_DATA[name];
  return hex ? decodeHexGrid(hex) : undefined;
}
