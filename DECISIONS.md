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
- **37 pixel icons on an 8×8 grid**, named after Carbon's icons. Apps use `<PixelIcon name="…">` or named
  exports (`ChevronDown`, `Close`, …) that mirror `@carbon/icons-react`, so swapping is a one-line import
  change. A full pixel version of Carbon's 2,000+ icons is out of scope.
- **Icons inside Carbon components are swapped by CSS** where the icon is stable: list-box and select
  chevrons, selected-item ticks, search and clear, calendar, overflow menu, modal close, and notification
  status icons. Other internal icons keep Carbon's drawing, rendered without anti-aliasing.
- **UI Shell:** thicker current-page bars in the header and side nav, the current side-nav link in the CTA
  font, stepped motion for the side nav and panels, and a hard shadow on header menus.
- **Not styled specifically:** AILabel, PageHeader, SidePanel, Tearsheet, Coachmark and Chat button. They
  still pick up the shared rules (fonts, focus, icons, floating shadow) but have no dedicated overrides.

## Preview gallery
- **The phone preview renders every `visual` story** with the real `@carbon/react` and the same
  `PixelSwitcher` apps get. Open modals and the open menu are kept inside their own preview boxes, and the
  gallery ignores Carbon's modal scroll lock, so the page scrolls normally on a phone.
- **The static Menu story portals into its own box** instead of `<body>`, so it stays in place on long
  pages. This doesn't change how the theme styles menus.
