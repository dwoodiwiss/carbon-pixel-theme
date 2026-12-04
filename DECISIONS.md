# Decisions log

Calls made while building, for review. Each one is easy to change.

## Setup
- **One branch, one PR.** Darren asked not to approve each phase, so all six phases land as separate commits
  on one branch and one pull request, instead of six PRs merged one by one.
- **Initial commit on `main`.** The repo was empty, so `main` got a one-file initial commit to give the PR a
  base.
- **No licence.** The repo is private, so I didn't pick one. `package.json` says `UNLICENSED`.
- **Install from GitHub.** The package isn't published to npm; apps install `github:dwoodiwiss/carbon-pixel-theme`
  and the `prepare` script builds it.

## Architecture
- **Level attribute:** `data-pixel-level="off | block | dither | bitmap | bitmap-1bit"`. `bitmap` is Bitmap
  Color. No attribute means Block.
- **Off** turns off every override inside it, including levels nested further down. Implemented by wrapping
  every override in `:not([data-pixel-level="off"], [data-pixel-level="off"] *)`.
- **Colours are never redefined per level** except in Bitmap 1-bit, so Carbon's White/G10/G90/G100 all work.
- **Bitmap 1-bit uses one tint.** Carbon paints hover, selected and accent states as flat colours, so 1-bit
  maps them to a 16% mix of ink and paper instead of a dither pattern. Disabled text keeps Carbon's grey.
- **Dither never sits behind text.** Dithered fills are used for shadows, tracks, off states and icon-only
  hovers, never under a label.
- **Pixel fonts scale with `font-size-adjust`** instead of changing Carbon's type sizes, so layouts keep
  Carbon's metrics. VT323 body text is scaled up to Plex's x-height.
- **Carbon's sizes are kept.** The Bitmap explorer made controls 48px tall; the theme keeps Carbon's own
  sizes (sm/md/lg) so it doesn't break layouts.
- **Icons render with `shape-rendering: crispEdges`** at every level, so curves step like pixels.

## Switcher
- The floating switcher includes Carbon's four themes as well as the levels (turn off with `themes={false}`).
- It is plain DOM with a thin React wrapper, so non-React pages can use it too.
- It always looks pixel, even when the page is set to Off, so it's recognisable.

## Testing and preview
- **No GitHub Actions.** Darren asked (2026-12-04) for nothing to run on GitHub-hosted runners, so the
  workflow was deleted. Builds and screenshot tests run in Claude's own cloud session, and the baselines
  recorded there are committed to `tests/__screenshots__/baseline`.
- **Screenshots cover Off, the four levels, on White and G100** (not G10/G90), to keep the count manageable.
- **Plex is self-hosted in previews and tests** so they never depend on IBM's font CDN.
- **The preview gallery is built from the Storybook stories** tagged `visual`, so there's one source of truth.

## Components
- **Fields** (text, password, number, search, select, date/time, list boxes) get a bottom rule at the level's
  border width and a square focus ring. At Bitmap density they also get a 2px frame so they read as boxes.
- **Checkbox ticks, radio rings and radio dots are drawn as pixel masks** (8×8 and 9×9 grids) rather than
  Carbon's rotated borders and circles.
- **Toggle knob is 16px with a 4px margin** (Carbon's is 18px/3px) so it clears the stepped track corners.
  Its focus ring moves from the track to the whole toggle, because the stepped track clips outlines.
- **Toggle "off" tracks are dithered** in Dither and Bitmap levels.
- **Slider thumbs are square** with a notch; the track is thicker and dithered where dithering is on.
- **Floating surfaces** (menus, list-box menus, overflow menus, calendars, popovers, toasts, modals) swap
  Carbon's blurred shadow for a hard offset shadow. It's solid rather than dithered, because a dithered
  shadow needs a pseudo-element that scrolling menus would clip.
- **Highlighted menu rows** get a pixel bar on the leading edge.
- **Selected tabs** use the pixel CTA font and a thicker bar; contained tabs get notched top corners.
- **ContentSwitcher** loses its rounded ends (notched instead) and uses the CTA font.
- **Calendar:** square day cells, notched selected day, dithered range band, square "today" pixel.
- **Notifications** get a status bar twice Carbon's width, and in Dither and Bitmap levels a dithered stripe
  beside it. Titles use the heading font.
- **Tags** are stepped pills; outline tags get a notched box.
- **Loading spinners turn in eight hard steps**, like a sprite, with a thicker stroke.
- **Progress bars are segmented**, with a dithered empty track. Indeterminate bars move in steps.
- **Popover carets are redrawn as a stepped triangle.**
- **Modal scrims are dithered** in Dither and Bitmap levels (solid in Block). Modal titles use the heading font.
- **Skeletons are dithered blocks** with a stepped shimmer.
- **Tiles get a hard offset shadow** (dithered in Dither and Bitmap), and clickable/selectable tiles lift one
  step on hover. The shadow is a masked pseudo-element so the tile keeps its own background. Expandable
  tiles skip the shadow because they clip their overflow while animating.
- **Table, list and accordion rules** are half a unit thick (1px in Block, 2px in Bitmap) so dense data stays
  calm; header rules are a full unit. Selected rows, tree nodes, open accordion items and selected structured
  list rows get the leading pixel bar used in menus.
- **Unordered list bullets are square pixels**; breadcrumb separators become `>`.
- **Code snippets** follow the level's mono font (VT323 at Bitmap density) and their fade edge is dithered.

## Icons and UI Shell
- **Every Carbon icon has a pixel version (2,788, from `@carbon/icons` 11.93).** 526 are hand-drawn on an
  8×8 grid (the original 38 plus ten themed batches drawn in parallel: core actions, navigation and layout,
  status and feedback, files and documents, people and communication, data and charts, devices, cloud and
  dev, commerce and business, media and editing, weather, nature and AI). The rest are Carbon's own drawings
  reduced to a 16×16 grid by `scripts/build-auto-icons.mjs` (a cell is ink when 40% or more is covered).
  Hand-drawn always wins.
- **Duplicates across batches:** 28 names were drawn twice. The drawing closer to Carbon's was kept (for
  example the outline thumbs and microphone, the dashboard with tiles, the box with a lid for package).
  `npm run build:icons` would list any new duplicates.
- **`error-filled` redrawn** as Carbon's circle with a slash (it was an X, which is Carbon's `misuse`).
- **Two entries:** the main entry keeps `PixelIcon` and the original named exports; the full set is
  `carbon-pixel-theme/icons`, named exactly as in `@carbon/icons-react`, so apps that don't import it don't
  ship the extra ~250 KB of icon data.
- **Icons inside Carbon components are swapped by CSS** where the icon is stable: list-box and select
  chevrons, selected-item ticks, search and clear, calendar, overflow menu, modal close, and notification
  status icons. Other internal icons keep Carbon's drawing, rendered without anti-aliasing.
- **UI Shell:** thicker current-page bars in the header and side nav, the current side-nav link in the CTA
  font, stepped motion for the side nav and panels, and a hard shadow on header menus.

- **Every Carbon icon in the page is redrawn at runtime (`src/js/pixelate.ts`).** Carbon icons have no
  class saying which icon they are, so CSS alone could only swap the few it can target. The script
  fingerprints each `<svg>`'s drawing, matches it against all sizes of all 2,788 icons, and adds a pixel
  `<path class="cdsp-px">` inside it. It never removes React's own nodes, so React can keep updating the
  icon; Off hides the pixel path and shows Carbon's drawing again. It ships in the main entry (about
  350 KB of icon data uncompressed) so it works with nothing extra to import.
- **One-off drawings that aren't in Carbon's icon set** (date picker month arrows, toggle tick, slider
  handles) are swapped in CSS.
- **`npm run audit`** scans all 69 stories at all four levels on White and G100 for any visible stock icon,
  rounded corner, blurred shadow or blur filter. It found 25 stock icons and 8 rounded/soft styles
  (content switcher, overflow menu shadow, AI caret, toggle skeleton, rounded icon boxes); all are fixed
  and it now reports 0.
- **Motion is stepped everywhere.** One zero-specificity rule gives every transition and animation inside a
  pixel level the level's stepped timing (`steps(3)`, or `steps(2)` at Bitmap), so hovers, accordions,
  modals, chevrons, date pickers, copy feedback and IBM Products animations never show smooth in-between
  frames. Off keeps Carbon's easing.
- **The audit also checks motion** (`scripts/audit-motion.mjs`): it hovers and clicks every interactive part
  of every story at all four levels with animations slowed tenfold, and samples frames mid-transition for
  stock icons and smooth timing. First run found 62 smooth transitions; it now reports 0.
- **Toggle:** the track swaps colour in one frame (a stepped fade from the dithered off state passed
  through a transparent frame). The small toggle's tick is a 6×5 pixel drawing inside the knob, shown only
  once the knob has arrived.
- **Loading spinner** is a sprite: eight pixel blocks in a ring, with a lit head and a two-block trail that
  steps one block per frame (8 frames, 720 ms). Nothing rotates, so blocks stay on the pixel grid. The
  track is dithered at Dither and Bitmap; 1-bit uses the interactive colour on a tint track with no greys.
  Carbon's SVG stays in the DOM, hidden, so its title still labels the spinner. Reduced motion halves the
  pace rather than stopping it, since the spinner is the only sign that something is happening.

## AI and product patterns
- **AI label:** square, notched buttons in the CTA font; the explanation callout is square, framed in the
  AI border colour, with the stepped popover caret.
- **AI aura, posterised:** Carbon's soft blue gradient becomes a solid band, a dithered band (solid in Block)
  and then the plain surface. Used on the AI callout, AI tiles and modals, and fields with an AI label. AI
  rows in data tables get a hard band and a pixel edge instead of a fade.
- **Chat button:** the stepped pixel pill used for tags; outlined variants use a one-pixel notch so their
  frame stays closed. Hover and selected backgrounds are dithered.
- **Page header:** pixel heading font for the title, label font for the subtitle and breadcrumb, and a
  dithered pixel rule under the tab bar.
- **Side panel and Tearsheet (IBM Products):** dithered scrims, a thick pixel edge on the side facing the
  page, heading fonts, and grid-unit dividers. `@carbon/ibm-products` is a dev dependency for stories only;
  apps that use it load its CSS as usual, before the pixel layer.
- **Coachmark:** the round rippling beacon becomes a pixel dot in a pixel ring that blinks in steps (and
  stops for reduced motion).
- **1-bit:** Carbon's AI and chat tokens are remapped to the two inks plus the tint.
- **IBM Products imports `@carbon/react/icons`,** which the published `@carbon/react` doesn't ship. Storybook
  and the gallery alias it to `@carbon/icons-react`.

## Preview gallery
- **The phone preview renders every `visual` story** with the real `@carbon/react` and the same
  `PixelSwitcher` apps get. Open modals and the open menu are kept inside their own preview boxes, and the
  gallery ignores Carbon's modal scroll lock, so the page scrolls normally on a phone.
- **The static Menu story portals into its own box** instead of `<body>`, so it stays in place on long
  pages. This doesn't change how the theme styles menus.
