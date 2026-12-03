import { useLayoutEffect } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { setCarbonTheme, setPixelLevel, type CarbonTheme, type PixelLevel } from '../../src/js/levels';

/**
 * Applies the level and theme to <html>, the way an app would, so floating
 * pieces that Carbon renders into <body> (menus, modals, tooltips) pick them up.
 */
export const withPixelLevel: Decorator = (Story, context) => {
  const level = (context.globals.pixelLevel ?? 'block') as PixelLevel;
  const theme = (context.globals.carbonTheme ?? 'white') as CarbonTheme;
  useLayoutEffect(() => {
    setPixelLevel(level);
    setCarbonTheme(theme);
  }, [level, theme]);
  return <Story />;
};
