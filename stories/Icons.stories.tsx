import type { Meta, StoryObj } from '@storybook/react-vite';
import { PixelIcon } from '../src/js/icons';
import { PIXEL_ICON_DATA } from '../src/js/icon-data';

const meta: Meta = { title: 'Components/Pixel icons' };
export default meta;
type Story = StoryObj;

export const All: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16, maxWidth: 880 }}>
      {Object.keys(PIXEL_ICON_DATA).sort().map((name) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PixelIcon name={name} size={16} />
          <PixelIcon name={name} size={24} />
          <span className="cds--label" style={{ margin: 0 }}>{name}</span>
        </div>
      ))}
    </div>
  ),
};
