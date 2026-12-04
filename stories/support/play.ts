/** Small helpers for opening menus in stories (used by play functions). */
export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function clickFirst(root: Element, selector: string) {
  await wait(50);
  const el = root.querySelector<HTMLElement>(selector) ?? document.querySelector<HTMLElement>(selector);
  el?.click();
  await wait(150);
}

/** Overlays focus their close button on open, which pops its tooltip. Clear it for a calm screenshot. */
export async function blurFocus() {
  await wait(200);
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  await wait(100);
}
