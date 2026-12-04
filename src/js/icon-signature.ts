/**
 * A short fingerprint of an icon's drawing, used to recognise Carbon icons in
 * the page (whatever component rendered them) so they can be redrawn in pixels.
 * The same function runs at build time over @carbon/icons and at runtime over
 * the DOM, so both sides must read the same attributes in the same order.
 */
const ATTRS = ['d', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'width', 'height', 'points', 'x1', 'y1', 'x2', 'y2', 'transform'];

export interface IconNode {
  elem: string;
  attrs?: Record<string, string | number>;
  content?: IconNode[];
}

function fnv(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

// Whitespace is collapsed: builds of @carbon/icons-react turn tabs in path data into spaces.
const norm = (v: string | null | undefined) => (v == null ? '' : v.replace(/\s+/g, ' ').trim());
const part = (tag: string, get: (a: string) => string | null | undefined) =>
  tag + ':' + ATTRS.map((a) => norm(get(a))).join(',');

/** Fingerprint of an @carbon/icons descriptor (build time). */
export function signatureOfDescriptor(svg: IconNode): string {
  const parts: string[] = [];
  const walk = (n: IconNode) => {
    for (const c of n.content ?? []) {
      if (c.elem === 'title') continue;
      parts.push(part(c.elem, (a) => (c.attrs?.[a] == null ? undefined : String(c.attrs[a]))));
      walk(c);
    }
  };
  walk(svg);
  return fnv(parts.join(';'));
}

/** Fingerprint of a rendered <svg> (runtime). Our own pixel layer is skipped. */
export function signatureOfElement(svg: Element): string {
  const parts: string[] = [];
  const walk = (n: Element) => {
    for (const c of Array.from(n.children)) {
      const tag = c.tagName.toLowerCase();
      if (tag === 'title' || c.classList.contains('cdsp-px')) continue;
      parts.push(part(tag, (a) => c.getAttribute(a)));
      walk(c);
    }
  };
  walk(svg);
  return fnv(parts.join(';'));
}
