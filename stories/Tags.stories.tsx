import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag, DismissibleTag, SelectableTag, OperationalTag, Stack } from '@carbon/react';
import { Rocket } from '@carbon/icons-react';

const meta: Meta = { title: 'Components/Tag' };
export default meta;
type Story = StoryObj;

const types = ['red', 'magenta', 'purple', 'blue', 'cyan', 'teal', 'green', 'gray', 'cool-gray', 'warm-gray', 'high-contrast', 'outline'] as const;

export const Types: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={5}>
      <div className="story-row">
        {types.map((t) => (
          <Tag key={t} type={t}>{t}</Tag>
        ))}
      </div>
      <div className="story-row">
        <Tag size="sm" type="blue">Small</Tag>
        <Tag size="md" type="green">Medium</Tag>
        <Tag size="lg" type="purple" renderIcon={Rocket}>Large with icon</Tag>
        <Tag type="gray" disabled>Disabled</Tag>
      </div>
    </Stack>
  ),
};

export const Interactive: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row">
      <DismissibleTag type="blue" text="eu-de" title="Remove eu-de" />
      <SelectableTag text="Production" selected />
      <SelectableTag text="Staging" />
      <OperationalTag type="cyan" text="3 regions" />
    </div>
  ),
};
