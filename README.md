# Carbon Pixel

A pixel-art theme for [IBM Carbon](https://carbondesignsystem.com) v11. It sits on top of the real
`@carbon/react` components: you keep using Carbon exactly as before, add one stylesheet, and pick how
pixelated things look.

There are four pixel levels plus **Off**, and every level works with all four Carbon themes
(White, G10, G90, G100).

| Level | Attribute value | Look |
| --- | --- | --- |
| Off | `off` | Stock Carbon, untouched |
| Block (default) | `block` | 2px grid, notched corners, Pixelify Sans headings and buttons, hard shadows |
| Dither | `dither` | Block plus ordered dithering, Silkscreen headings and buttons, Plex Mono body |
| Bitmap Color | `bitmap` | 4px grid, 8px notches, VT323 body, Carbon's full colour palette |
| Bitmap 1-bit | `bitmap-1bit` | Bitmap with two inks plus Carbon blue and error red |

## Setup

### 1. Install

The repository is private, so install it straight from GitHub (you need read access):

```sh
npm install @carbon/react github:dwoodiwiss/carbon-pixel-theme
```

Until PR #1 is merged, install from its branch: `github:dwoodiwiss/carbon-pixel-theme#claude/project-thread-vl8y8n`.

`npm install` builds the package automatically (`prepare` script), so `dist/` is created for you.

### 2. Load the styles

Load Carbon's styles first, then the pixel layer, then the pixel fonts:

```js
// e.g. src/main.jsx
import '@carbon/styles/css/styles.css'; // or your own Carbon Sass entry
import 'carbon-pixel-theme/css';
import 'carbon-pixel-theme/fonts.css';
```

Using Sass? Replace the CSS import with:

```scss
@use '@carbon/react';
@use 'carbon-pixel-theme/scss';
```

Every Carbon component on the page now renders at the default level, **Block**. To redraw Carbon's
icons in pixels too, add the switcher (step 3) or call `setPixelLevel('block')` once at startup.

### 3. Add the floating switcher

The switcher sits in the bottom-right corner and lets anyone viewing the page pick Off or any pixel level,
and a Carbon theme. Their choice is remembered in `localStorage`.

```jsx
import { PixelSwitcher } from 'carbon-pixel-theme';

export function App() {
  return (
    <>
      {/* your app */}
      <PixelSwitcher />
    </>
  );
}
```

Options: `defaultLevel` (`'block'`), `themes` (show the theme row, default `true`), `defaultTheme`
(`'white'`), `persist` (default `true`), `onLevelChange`, `onThemeChange`.

Not using React? The same switcher is available as a plain function:

```js
import { createPixelSwitcher } from 'carbon-pixel-theme';
const switcher = createPixelSwitcher({ defaultLevel: 'dither' });
// switcher.setLevel('bitmap'); switcher.destroy();
```

## Switching levels and themes

### Pixel level

The level is a data attribute. Put it on `<html>` for the whole page:

```html
<html data-pixel-level="dither">
```

or change it from code:

```js
import { setPixelLevel } from 'carbon-pixel-theme';
setPixelLevel('bitmap');      // whole page
setPixelLevel('off');         // back to stock Carbon
```

With no attribute anywhere, the page uses **Block**. Use `off` to turn the theme off without removing
the stylesheet.

Levels also work on part of a page. The closest element with the attribute wins:

```jsx
import { PixelTheme } from 'carbon-pixel-theme';

<PixelTheme level="bitmap-1bit">
  <Button>Retro button</Button>
</PixelTheme>
```

`off` turns off everything inside it, including any level set further down.

### Carbon theme

Colour themes are still Carbon's. Use Carbon's own `<Theme>` or `<GlobalTheme>`, or put Carbon's zone
class on `<html>`:

```jsx
import { Theme } from '@carbon/react';

<Theme theme="g100">…</Theme>
```

```js
import { setCarbonTheme } from 'carbon-pixel-theme';
setCarbonTheme('g90'); // adds cds--g90 to <html>
```

Any level combines with any theme, so `data-pixel-level="dither"` inside `<Theme theme="g100">` gives
Dither on Gray 100.

### Things that float

Menus, tooltips and modals are rendered by Carbon at the end of `<body>`. To style those too, set the
level on `<html>` (as `setPixelLevel` and the switcher do) rather than on a wrapper.

### Pixel icons

Every Carbon icon has a pixel version. 526 everyday icons are hand-drawn on an 8×8 grid; the other 2,263
are Carbon's own drawings reduced to 16×16 automatically. Hand-drawn always wins.

Icons already on the page are redrawn automatically: the ones inside Carbon's own components (chevrons,
close buttons, status icons, the UI shell, IBM Products) and any you render from `@carbon/icons-react`. A
small script recognises each Carbon icon by its drawing and adds the pixel version; the stylesheet shows
that one unless the level is Off. `setPixelLevel`, the switcher and `<PixelTheme>` start it for you. If you
only use the CSS and data attribute, start it yourself once:

```js
import { startPixelIcons } from 'carbon-pixel-theme';
startPixelIcons();
```

For icons you place yourself, import from `carbon-pixel-theme/icons`. The names match `@carbon/icons-react`
exactly, so switching is an import change:

```jsx
// import { Add, ChartBar, Settings } from '@carbon/icons-react';
import { Add, ChartBar, Settings } from 'carbon-pixel-theme/icons';

<Button renderIcon={Add}>Add</Button>
<ChartBar size={32} />
```

Or by name: `import { PixelIcon } from 'carbon-pixel-theme'` and `<PixelIcon name="chevron-down" size={24} />`.
Names are Carbon's in kebab case (`chart-bar`, `user-multiple`). The main entry only knows the hand-drawn
icons; importing `carbon-pixel-theme/icons` anywhere in your app makes every icon available.

Sizes that are multiples of 16 keep every pixel square. To change icons:

- Hand-drawn icons live in `src/js/icon-data.ts` and the batches in `src/js/icon-sets/`. Run
  `npm run build:icons` afterwards to regenerate the Sass copy the stylesheet uses.
- `npm run build:auto-icons` regenerates the automatic set from the installed `@carbon/icons` (run it after
  upgrading Carbon).

## AI and IBM Products components

AI label, Page header and Chat button come from `@carbon/react` and need nothing extra. Side panel,
Tearsheet and Coachmark come from `@carbon/ibm-products`: load its CSS after Carbon's and before the
pixel layer.

```js
import '@carbon/styles/css/styles.css';
import '@carbon/ibm-products/css/index-without-carbon.css';
import 'carbon-pixel-theme/css';
```

## How it works

- **Tokens.** Each level is a set of `--cdsp-*` custom properties (grid unit, notch size, border width,
  shadow offset, dither size, fonts). See `src/styles/_tokens.scss`.
- **Overrides.** Component files in `src/styles/components/` restyle Carbon's own `cds--` classes, written
  against those tokens. Every rule is skipped inside `data-pixel-level="off"`.
- **Colours** always come from Carbon's `--cds-*` tokens, which is why every Carbon theme works. Bitmap
  1-bit remaps Carbon's tokens to two inks.
- **No fork.** Carbon is a normal dependency, so upgrading Carbon is a version bump.

## Working on this repo

```sh
npm install
npm run storybook          # Storybook with Level and Theme in the toolbar
npm run gallery            # the phone-friendly preview page
npm run audit              # scans every story at every level for stock icons, rounded/soft styling and smooth motion
npm run test:visual        # screenshot tests (writes to tests/__screenshots__/local)
npm run build              # dist/carbon-pixel.css and dist/js
```

Screenshot tests capture every story tagged `visual` at every level, on White and G100. The baselines in
`tests/__screenshots__/baseline` are recorded on Linux and committed. There is no GitHub Actions workflow,
so nothing runs on GitHub: run `npm run test:visual` yourself, or ask Claude to run it in its cloud session.
On a Mac, fonts render slightly differently, so use `SNAPSHOTS=local npm run test:visual` to compare
against your own git-ignored copies.

## Preview and decisions

- Phone-friendly preview of every component, with the switcher: https://claude.ai/artifact/BgjPSuPie34dQpg4KHRL7e
  (private; build it yourself with `npm run build:gallery`).
- [DECISIONS.md](DECISIONS.md) lists every design and engineering decision made during the build.

## Licences

This repository has no licence yet (it's private). Carbon is Apache-2.0. The pixel fonts (Pixelify Sans,
Silkscreen, VT323) are under the SIL Open Font License and are installed from Fontsource.
