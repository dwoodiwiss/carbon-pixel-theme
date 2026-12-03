import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, CheckboxGroup, RadioButton, RadioButtonGroup, Toggle, Stack } from '@carbon/react';

const meta: Meta = { title: 'Components/Checkbox, radio and toggle' };
export default meta;
type Story = StoryObj;

export const Checkboxes: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6}>
      <CheckboxGroup legendText="Notify me about">
        <Checkbox id="cb-1" labelText="Deployments" defaultChecked />
        <Checkbox id="cb-2" labelText="Incidents" />
        <Checkbox id="cb-3" labelText="Some regions" indeterminate />
        <Checkbox id="cb-4" labelText="Billing (disabled)" disabled />
        <Checkbox id="cb-5" labelText="Audit log (disabled, on)" disabled defaultChecked />
      </CheckboxGroup>
      <CheckboxGroup legendText="Required" invalid invalidText="Pick at least one">
        <Checkbox id="cb-6" labelText="Email" />
        <Checkbox id="cb-7" labelText="Slack" />
      </CheckboxGroup>
    </Stack>
  ),
};

export const Radios: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6}>
      <RadioButtonGroup legendText="Release strategy" name="rb-1" defaultSelected="canary">
        <RadioButton labelText="All at once" value="all" id="rb-1a" />
        <RadioButton labelText="Canary" value="canary" id="rb-1b" />
        <RadioButton labelText="Blue/green" value="bg" id="rb-1c" />
        <RadioButton labelText="Manual (disabled)" value="manual" id="rb-1d" disabled />
      </RadioButtonGroup>
      <RadioButtonGroup legendText="Vertical" name="rb-2" orientation="vertical" defaultSelected="b" invalid invalidText="Choose a region">
        <RadioButton labelText="us-south" value="a" id="rb-2a" />
        <RadioButton labelText="eu-de" value="b" id="rb-2b" />
      </RadioButtonGroup>
    </Stack>
  ),
};

export const Toggles: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6}>
      <Toggle id="tg-1" labelText="Auto-rollback" defaultToggled />
      <Toggle id="tg-2" labelText="Maintenance mode" />
      <Toggle id="tg-3" labelText="Small" size="sm" defaultToggled />
      <Toggle id="tg-4" labelText="Disabled" disabled defaultToggled />
      <Toggle id="tg-5" labelText="Hidden label" hideLabel />
    </Stack>
  ),
};
