import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@carbon/react';
import { PixelIcon } from '../src/js/icons';
import { NAVIGATION_LAYOUT_ICONS } from '../src/js/icon-sets/navigation-layout';
import * as Named from '../src/js/icon-sets/navigation-layout-components';

const meta: Meta = { title: 'Components/Pixel icons' };
export default meta;
type Story = StoryObj;

const pascal = (n: string) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');

/** Contact sheet for the navigation and layout batch: 16px, 32px, and in an icon-only ghost button. */
export const NavigationAndLayout: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px 12px', maxWidth: 360 }}>
      {Object.keys(NAVIGATION_LAYOUT_ICONS).sort().map((name) => {
        const Icon = (Named as Record<string, typeof Named.CaretDown>)[pascal(name)];
        return (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
            <PixelIcon name={name} size={16} />
            <PixelIcon name={name} size={32} />
            <Button kind="ghost" size="sm" hasIconOnly renderIcon={Icon} iconDescription={name} tooltipPosition="right" />
            <span className="cds--label" style={{ margin: 0, fontSize: 10, overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
          </div>
        );
      })}
    </div>
  ),
};
