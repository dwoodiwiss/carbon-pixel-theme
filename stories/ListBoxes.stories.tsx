import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown, ComboBox, MultiSelect, FilterableMultiSelect, Stack } from '@carbon/react';
import { clickFirst } from './support/play';

const regions = ['us-south', 'us-east', 'eu-de', 'eu-gb', 'jp-tok', 'au-syd'].map((id) => ({ id, text: id }));
const toText = (i: { text: string } | null) => i?.text ?? '';

const meta: Meta = { title: 'Components/Dropdown and combo box', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

export const DropdownOpen: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ minHeight: 360, maxWidth: 320 }}>
      <Dropdown id="dd-1" titleText="Region" label="Choose a region" items={regions} itemToString={toText} initialSelectedItem={regions[2]} helperText="Where new replicas start" />
    </div>
  ),
  play: async ({ canvasElement }) => clickFirst(canvasElement, '.cds--list-box__field'),
};

export const DropdownStates: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <Dropdown id="dd-2" titleText="Region" label="Choose a region" items={regions} itemToString={toText} />
      <Dropdown id="dd-3" titleText="Region" label="Choose a region" items={regions} itemToString={toText} invalid invalidText="Pick a region" />
      <Dropdown id="dd-4" titleText="Region" label="Choose a region" items={regions} itemToString={toText} warn warnText="This region is busy" />
      <Dropdown id="dd-5" titleText="Region" label="Disabled" items={regions} itemToString={toText} disabled />
      <Dropdown id="dd-6" titleText="Inline" type="inline" label="Choose" items={regions} itemToString={toText} initialSelectedItem={regions[0]} />
    </Stack>
  ),
};

export const ComboBoxOpen: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ minHeight: 360, maxWidth: 320 }}>
      <ComboBox id="cb-1" onChange={() => {}} titleText="Region" placeholder="Filter regions" items={regions} itemToString={toText} />
    </div>
  ),
  play: async ({ canvasElement }) => clickFirst(canvasElement, '.cds--list-box__menu-icon'),
};

export const MultiSelectOpen: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ minHeight: 380, maxWidth: 320 }}>
      <MultiSelect id="ms-1" titleText="Regions" label="Choose regions" items={regions} itemToString={toText} initialSelectedItems={[regions[0], regions[2]]} />
    </div>
  ),
  play: async ({ canvasElement }) => clickFirst(canvasElement, '.cds--list-box__field'),
};

export const FilterableMultiSelectField: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <FilterableMultiSelect id="fms-1" titleText="Regions" placeholder="Filter" items={regions} itemToString={toText} initialSelectedItems={[regions[1]]} />
    </div>
  ),
};
