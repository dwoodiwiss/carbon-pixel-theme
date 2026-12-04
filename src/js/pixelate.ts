/**
 * Redraws every Carbon icon on the page in pixels, wherever it came from:
 * inside Carbon components (chevrons, close buttons, notification and status
 * icons, the UI shell…), from @carbon/icons-react in your own code, or from
 * @carbon/ibm-products.
 *
 * Each <svg> is fingerprinted (see icon-signature.ts) and, when it matches a
 * Carbon icon, gets a pixel <path class="cdsp-px"> drawn on top of its own
 * drawing and a data-cdsp-icon attribute. The stylesheet then hides the
 * original drawing, except under data-pixel-level="off", where the original
 * shows and the pixel path is hidden. Nothing React owns is removed, so React
 * can keep updating the icon; when it does, the pixel path is redrawn.
 */
import { pixelIconRows } from './icon-lookup.js';
import { pixelPath } from './icon-data.js';
import { CARBON_ICON_SIGNATURES } from './icon-signatures.js';
import { signatureOfElement } from './icon-signature.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const PX_CLASS = 'cdsp-px';

/** Redraws one <svg> if it is a Carbon icon. Returns the icon key, or undefined. */
export function pixelateIcon(svg: SVGSVGElement): string | undefined {
  // Our own <PixelIcon> is already pixel.
  if (svg.hasAttribute('data-cdsp-pixel')) return undefined;
  const old = svg.querySelector(`:scope > .${PX_CLASS}`);
  const key = CARBON_ICON_SIGNATURES[signatureOfElement(svg)];
  const rows = key ? pixelIconRows(key) : undefined;
  if (!key || !rows) {
    old?.remove();
    svg.removeAttribute('data-cdsp-icon');
    return undefined;
  }
  if (old && svg.getAttribute('data-cdsp-icon') === key) return key;
  old?.remove();
  const vb = svg.viewBox?.baseVal;
  const w = vb && vb.width ? vb.width : 32;
  const h = vb && vb.height ? vb.height : 32;
  const x = vb ? vb.x : 0;
  const y = vb ? vb.y : 0;
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('class', PX_CLASS);
  path.setAttribute('d', pixelPath(rows));
  path.setAttribute('shape-rendering', 'crispEdges');
  path.setAttribute('transform', `translate(${x} ${y}) scale(${w / rows[0].length} ${h / rows.length})`);
  svg.appendChild(path);
  svg.setAttribute('data-cdsp-icon', key);
  return key;
}

/** Redraws every Carbon icon under `root` once. */
export function pixelateIcons(root: ParentNode = document): number {
  let n = 0;
  root.querySelectorAll('svg').forEach((svg) => {
    if (pixelateIcon(svg)) n++;
  });
  return n;
}

let observer: MutationObserver | undefined;

/**
 * Redraws Carbon icons now and keeps doing it as the page changes. Safe to call
 * more than once. setPixelLevel() and the switcher call it for you.
 */
export function startPixelIcons(): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return () => {};
  if (observer) return stopPixelIcons;
  pixelateIcons(document);
  const pending = new Set<SVGSVGElement>();
  let scheduled = false;
  const flush = () => {
    scheduled = false;
    observer?.takeRecords();
    pending.forEach((svg) => svg.isConnected && pixelateIcon(svg));
    pending.clear();
    observer?.takeRecords();
  };
  const queue = (svg: SVGSVGElement | null) => {
    if (!svg) return;
    pending.add(svg);
    if (!scheduled) {
      scheduled = true;
      queueMicrotask(flush);
    }
  };
  observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'childList') {
        // Ignore our own pixel paths coming and going.
        const ours = [...r.addedNodes, ...r.removedNodes].every(
          (n) => n instanceof Element && n.classList.contains(PX_CLASS),
        );
        if (ours) continue;
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n instanceof SVGSVGElement) queue(n);
          else n.querySelectorAll?.('svg').forEach((s) => queue(s));
          const owner = n.closest?.('svg');
          if (owner instanceof SVGSVGElement) queue(owner);
        });
        const t = r.target instanceof Element ? r.target.closest('svg') : null;
        if (t instanceof SVGSVGElement && r.removedNodes.length) queue(t);
      } else if (r.type === 'attributes' && r.target instanceof Element) {
        const owner = r.target.closest('svg');
        if (owner instanceof SVGSVGElement && !r.target.classList.contains(PX_CLASS)) queue(owner);
      }
    }
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['d', 'points', 'cx', 'cy', 'r', 'transform'],
  });
  return stopPixelIcons;
}

/** Stops watching the page. Icons already redrawn stay redrawn. */
export function stopPixelIcons() {
  observer?.disconnect();
  observer = undefined;
}
