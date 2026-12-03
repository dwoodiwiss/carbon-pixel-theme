import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextInput, PasswordInput, TextArea, NumberInput, Search, Stack } from '@carbon/react';

const meta: Meta<typeof TextInput> = {
  title: 'Components/Text inputs',
  component: TextInput,
  args: { id: 'playground', labelText: 'Service name', placeholder: 'payments-api', helperText: 'Lowercase, no spaces' },
};
export default meta;
type Story = StoryObj<typeof TextInput>;

export const Playground: Story = {};

export const States: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <TextInput id="ti-1" labelText="Service name" defaultValue="payments-api" helperText="Lowercase, no spaces" />
      <TextInput id="ti-2" labelText="Replicas" defaultValue="0" invalid invalidText="Enter at least 1" />
      <TextInput id="ti-3" labelText="Region" defaultValue="eu-de" warn warnText="Latency is above target here" />
      <TextInput id="ti-4" labelText="Owner" placeholder="Team name" disabled />
      <TextInput id="ti-5" labelText="Read only" defaultValue="v2.14.0" readOnly />
      <TextInput id="ti-6" labelText="Small field" size="sm" placeholder="Small" />
    </Stack>
  ),
};

export const Password: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <PasswordInput id="pw-1" labelText="API token" defaultValue="s3cr3t-token" helperText="Rotate every 90 days" />
      <PasswordInput id="pw-2" labelText="API token" defaultValue="short" invalid invalidText="At least 12 characters" />
    </Stack>
  ),
};

export const Area: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <TextArea id="ta-1" labelText="Release notes" defaultValue={'Fixes latency in eu-de.\nAdds canary releases.'} helperText="Markdown supported" enableCounter maxCount={200} />
      <TextArea id="ta-2" labelText="Reason" invalid invalidText="Tell us why you're rolling back" />
    </Stack>
  ),
};

export const Number: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <NumberInput id="ni-1" label="Replicas" min={1} max={20} defaultValue={3} helperText="1 to 20" />
      <NumberInput id="ni-2" label="Replicas" min={1} max={20} defaultValue={0} invalid invalidText="At least 1" />
      <NumberInput id="ni-3" label="Replicas" defaultValue={3} disabled />
    </Stack>
  ),
};

export const SearchField: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <Search id="se-1" labelText="Search" placeholder="Search deployments" size="lg" />
      <Search id="se-2" labelText="Search" defaultValue="payments" size="md" />
      <Search id="se-3" labelText="Search" placeholder="Disabled" size="sm" disabled />
    </Stack>
  ),
};
