import { startPixelIcons } from './pixelate.js';
import { createElement, useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { createPixelSwitcher, type PixelSwitcherHandle, type PixelSwitcherOptions } from './switcher.js';
import type { PixelLevel } from './levels.js';

export type PixelSwitcherProps = Omit<PixelSwitcherOptions, 'container' | 'target'>;

/**
 * Floating bottom-right switcher for Off (stock Carbon) and the four pixel
 * levels, plus Carbon's themes. Render it once, anywhere in the app.
 */
export function PixelSwitcher(props: PixelSwitcherProps) {
  const handle = useRef<PixelSwitcherHandle | null>(null);
  const callbacks = useRef(props);
  callbacks.current = props;

  useEffect(() => {
    handle.current = createPixelSwitcher({
      ...props,
      onLevelChange: (l) => callbacks.current.onLevelChange?.(l),
      onThemeChange: (t) => callbacks.current.onThemeChange?.(t),
    });
    return () => handle.current?.destroy();
    // The switcher is created once; option changes after mount are ignored.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

export interface PixelThemeProps extends HTMLAttributes<HTMLElement> {
  /** Pixel level for everything inside. */
  level: PixelLevel;
  /** Element to render. Default: div. */
  as?: string;
  children?: ReactNode;
}

/**
 * Apply a pixel level to part of a page. Combine with Carbon's <Theme>
 * to pick the colour theme for the same area.
 */
export function PixelTheme({ level, as = 'div', children, ...rest }: PixelThemeProps) {
  useEffect(() => {
    startPixelIcons();
  }, []);
  return createElement(as, { ...rest, 'data-pixel-level': level }, children);
}
