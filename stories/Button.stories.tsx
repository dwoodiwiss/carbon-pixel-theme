import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ButtonSet, IconButton } from '@carbon/react';
import { Add, ArrowRight, TrashCan, Edit, Copy } from '@carbon/icons-react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Deploy', kind: 'primary', size: 'lg', disabled: false },
  argTypes: {
    kind: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'ghost', 'danger', 'danger--tertiary', 'danger--ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', '2xl'] },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {
  args: { renderIcon: ArrowRight },
};

export const Kinds: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-stack">
      <div className="story-row">
        <Button kind="primary" renderIcon={ArrowRight}>Primary</Button>
        <Button kind="secondary">Secondary</Button>
        <Button kind="tertiary">Tertiary</Button>
        <Button kind="ghost">Ghost</Button>
      </div>
      <div className="story-row">
        <Button kind="danger" renderIcon={TrashCan}>Danger</Button>
        <Button kind="danger--tertiary">Danger tertiary</Button>
        <Button kind="danger--ghost">Danger ghost</Button>
      </div>
      <div className="story-row">
        <Button kind="primary" disabled>Disabled</Button>
        <Button kind="tertiary" disabled>Disabled</Button>
        <Button kind="ghost" disabled>Disabled</Button>
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row">
      {(['sm', 'md', 'lg', 'xl', '2xl'] as const).map((s) => (
        <Button key={s} size={s} renderIcon={Add}>
          Size {s}
        </Button>
      ))}
    </div>
  ),
};

export const IconOnly: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row">
      <IconButton label="Add" kind="primary"><Add /></IconButton>
      <IconButton label="Edit" kind="secondary"><Edit /></IconButton>
      <IconButton label="Copy" kind="tertiary"><Copy /></IconButton>
      <IconButton label="Delete" kind="ghost"><TrashCan /></IconButton>
      <IconButton label="Edit" kind="ghost" isSelected><Edit /></IconButton>
    </div>
  ),
};

export const Set: Story = {
  tags: ['visual'],
  render: () => (
    <ButtonSet>
      <Button kind="secondary">Cancel</Button>
      <Button kind="primary">Save changes</Button>
    </ButtonSet>
  ),
};

export const Focus: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row">
      <Button kind="primary" autoFocus>Focused primary</Button>
    </div>
  ),
};
