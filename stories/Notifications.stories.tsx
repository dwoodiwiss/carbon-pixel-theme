import type { Meta, StoryObj } from '@storybook/react-vite';
import { InlineNotification, ToastNotification, ActionableNotification, Callout, Stack } from '@carbon/react';

const meta: Meta = { title: 'Components/Notifications' };
export default meta;
type Story = StoryObj;

const kinds = ['error', 'success', 'warning', 'info'] as const;

export const Inline: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={4} style={{ maxWidth: 640 }}>
      {kinds.map((k) => (
        <InlineNotification key={k} kind={k} title={`${k[0].toUpperCase()}${k.slice(1)}.`} subtitle="v2.14.0 in eu-de, 13:48." />
      ))}
      {kinds.map((k) => (
        <InlineNotification key={`lc-${k}`} kind={k} lowContrast title="Low contrast." subtitle="Same message, lighter surface." />
      ))}
    </Stack>
  ),
};

export const Toast: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={4}>
      <ToastNotification kind="success" title="Deployed" subtitle="v2.14.0 is live in us-south." caption="14:02" timeout={0} />
      <ToastNotification kind="error" lowContrast title="Build failed" subtitle="Step 3 of 5: 2 tests failing." caption="13:40" timeout={0} />
    </Stack>
  ),
};

export const Actionable: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={4} style={{ maxWidth: 640 }}>
      <ActionableNotification kind="warning" title="Latency above target." subtitle="p95 is 412 ms in eu-de." actionButtonLabel="Scale up" inline />
      <ActionableNotification kind="info" lowContrast title="New version available." subtitle="v2.15.0 is ready to deploy." actionButtonLabel="Deploy" inline />
    </Stack>
  ),
};

export const Callouts: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={4} style={{ maxWidth: 640 }}>
      <Callout kind="info" title="Maintenance window" subtitle="Deploys pause Saturday 02:00–04:00 UTC." />
      <Callout kind="warning" title="Quota" subtitle="You've used 90% of build minutes." />
    </Stack>
  ),
};
