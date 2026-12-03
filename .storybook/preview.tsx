import type { Preview } from '@storybook/react-vite';
import { withPixelLevel } from '../stories/support/decorator';
import '../stories/support/styles';

const preview: Preview = {
  globalTypes: {
    pixelLevel: {
      description: 'Carbon Pixel level',
      toolbar: {
        title: 'Level',
        icon: 'grid',
        items: [
          { value: 'off', title: 'Off (Carbon)' },
          { value: 'block', title: 'Block' },
          { value: 'dither', title: 'Dither' },
          { value: 'bitmap', title: 'Bitmap Color' },
          { value: 'bitmap-1bit', title: 'Bitmap 1-bit' },
        ],
        dynamicTitle: true,
      },
    },
    carbonTheme: {
      description: 'Carbon theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'white', title: 'White' },
          { value: 'g10', title: 'G10' },
          { value: 'g90', title: 'G90' },
          { value: 'g100', title: 'G100' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { pixelLevel: 'block', carbonTheme: 'white' },
  decorators: [withPixelLevel],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
  },
};
export default preview;
