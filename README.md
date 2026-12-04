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

That's it: every Carbon component on the page now renders at the default level, **Block**.

### 3. (Optional) Add the floating switcher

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

Icons inside Carbon's own components (chevrons, close, checkmarks, the overflow menu and so on) are
swapped for 8×8 pixel drawings automatically. You don't need to change anything.

For icons you place yourself, the package has pixel versions with the same names as `@carbon/icons-react`,
so switching is an import change:

```jsx
// import { Add, Settings } from '@carbon/icons-react';
import { Add, Settings, PixelIcon } from 'carbon-pixel-theme';

<Button renderIcon={Add}>Add</Button>
<Settings size={16} />
<PixelIcon name="chevron-down" size={24} title="Expand" />
```

Sizes that are multiples of 8 keep the pixels square. The drawings live in `src/js/icon-data.ts`.
After changing them, run `npm run build:icons` to regenerate the Sass copy used by the stylesheet.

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
