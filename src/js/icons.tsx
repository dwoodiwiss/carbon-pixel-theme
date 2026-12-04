import { createElement, forwardRef, type SVGProps } from 'react';
import { PIXEL_ICON_DATA, pixelPath } from './icon-data.js';
import { pixelIconRows } from './icon-lookup.js';

export { decodeHexGrid, pixelIconRows } from './icon-lookup.js';

export type PixelIconName = keyof typeof PIXEL_ICON_DATA;

export interface PixelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** Icon name, in Carbon's kebab-case naming (e.g. 'chevron-down'). */
  name: PixelIconName | string;
  /** Pixel size. Default 16, like Carbon. Use multiples of 8 to keep pixels square. */
  size?: number;
  /** Accessible label. Without one the icon is hidden from assistive tech. */
  title?: string;
}


/** A pixel-art icon: hand-drawn on an 8×8 grid, or Carbon's own drawing reduced to 16×16. */
export const PixelIcon = forwardRef<SVGSVGElement, PixelIconProps>(function PixelIcon(
  { name, size = 16, title, ...rest },
  ref,
) {
  const rows = pixelIconRows(name) ?? PIXEL_ICON_DATA['help'];
  return createElement(
    'svg',
    {
      ref,
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: `0 0 ${rows[0].length} ${rows.length}`,
      width: size,
      height: size,
      fill: 'currentColor',
      shapeRendering: 'crispEdges',
      'data-cdsp-pixel': '',
      focusable: 'false',
      'aria-hidden': title ? undefined : true,
      role: title ? 'img' : undefined,
      ...rest,
    },
    title ? createElement('title', null, title) : null,
    createElement('path', { d: pixelPath(rows) }),
  );
});

type NamedProps = Omit<PixelIconProps, 'name'>;
/** Makes a named icon component, like those in @carbon/icons-react. */
export const named = (name: string, display: string) => {
  const C = forwardRef<SVGSVGElement, NamedProps>((props, ref) => createElement(PixelIcon, { ...props, name, ref }));
  C.displayName = display;
  return C;
};

// Named exports matching Carbon's icon component names, so swapping an import
// from '@carbon/icons-react' to 'carbon-pixel-theme' is a one-line change.
export const Add = named('add', 'Add');
export const AppSwitcher = named('app-switcher', 'AppSwitcher');
export const ArrowDown = named('arrow-down', 'ArrowDown');
export const ArrowLeft = named('arrow-left', 'ArrowLeft');
export const ArrowRight = named('arrow-right', 'ArrowRight');
export const ArrowUp = named('arrow-up', 'ArrowUp');
export const Calendar = named('calendar', 'Calendar');
export const Checkmark = named('checkmark', 'Checkmark');
export const CheckmarkFilled = named('checkmark-filled', 'CheckmarkFilled');
export const ChevronDown = named('chevron-down', 'ChevronDown');
export const ChevronLeft = named('chevron-left', 'ChevronLeft');
export const ChevronRight = named('chevron-right', 'ChevronRight');
export const ChevronUp = named('chevron-up', 'ChevronUp');
export const Close = named('close', 'Close');
export const Copy = named('copy', 'Copy');
export const Download = named('download', 'Download');
export const Edit = named('edit', 'Edit');
export const ErrorFilled = named('error-filled', 'ErrorFilled');
export const Filter = named('filter', 'Filter');
export const Grid = named('grid', 'Grid');
export const Help = named('help', 'Help');
export const Home = named('home', 'Home');
export const InformationFilled = named('information-filled', 'InformationFilled');
export const Menu = named('menu', 'Menu');
export const Notification = named('notification', 'Notification');
export const OverflowMenuHorizontal = named('overflow-menu-horizontal', 'OverflowMenuHorizontal');
export const OverflowMenuVertical = named('overflow-menu-vertical', 'OverflowMenuVertical');
export const Search = named('search', 'Search');
export const Settings = named('settings', 'Settings');
export const Subtract = named('subtract', 'Subtract');
export const Time = named('time', 'Time');
export const TrashCan = named('trash-can', 'TrashCan');
export const Upload = named('upload', 'Upload');
export const User = named('user', 'User');
export const View = named('view', 'View');
export const ViewOff = named('view-off', 'ViewOff');
export const WarningFilled = named('warning-filled', 'WarningFilled');
