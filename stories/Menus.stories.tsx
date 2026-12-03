import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { OverflowMenu, OverflowMenuItem, MenuButton, MenuItem, MenuItemDivider, ComboButton, Menu, MenuItemRadioGroup, MenuItemSelectable } from '@carbon/react';
import { clickFirst } from './support/play';

const meta: Meta = { title: 'Components/Menus' };
export default meta;
type Story = StoryObj;

export const Overflow: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ minHeight: 260, paddingLeft: 8 }}>
      <OverflowMenu aria-label="Deployment actions" id="om-1">
        <OverflowMenuItem itemText="Redeploy" />
        <OverflowMenuItem itemText="View logs" />
        <OverflowMenuItem itemText="Disabled" disabled />
        <OverflowMenuItem itemText="Delete" isDelete hasDivider />
      </OverflowMenu>
    </div>
  ),
  play: async ({ canvasElement }) => clickFirst(canvasElement, '.cds--overflow-menu'),
};

export const MenuStatic: Story = {
  tags: ['visual'],
  render: () => <StaticMenu />,
};

// Portal the open menu into the story's own box so it stays in place on long pages.
function StaticMenu() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setHost} style={{ minHeight: 280, position: 'relative', transform: 'translateZ(0)' }}>
      {host && (
      <Menu label="Actions" open mode="full" x={0} y={0} target={host}>
        <MenuItem label="Copy" shortcut="⌘C" />
        <MenuItem label="Paste" shortcut="⌘V" disabled />
        <MenuItemDivider />
        <MenuItemSelectable label="Show grid" defaultSelected />
        <MenuItemRadioGroup label="Density" items={['Compact', 'Normal']} defaultSelectedItem="Normal" />
        <MenuItemDivider />
        <MenuItem label="Delete" kind="danger" />
      </Menu>
      )}
    </div>
  );
}

export const Buttons: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ minHeight: 240 }} className="story-row">
      <MenuButton label="Actions" id="mb-1">
        <MenuItem label="Redeploy" />
        <MenuItem label="View logs" />
        <MenuItem label="Delete" kind="danger" />
      </MenuButton>
      <ComboButton label="Deploy">
        <MenuItem label="Deploy to staging" />
        <MenuItem label="Deploy with canary" />
      </ComboButton>
    </div>
  ),
  play: async ({ canvasElement }) => clickFirst(canvasElement, '.cds--menu-button__trigger'),
};
