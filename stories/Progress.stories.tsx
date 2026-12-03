import type { Meta, StoryObj } from '@storybook/react-vite';
import { Loading, InlineLoading, ProgressBar, ProgressIndicator, ProgressStep, Stack } from '@carbon/react';

const meta: Meta = { title: 'Components/Loading and progress' };
export default meta;
type Story = StoryObj;

export const Loaders: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row">
      <Loading withOverlay={false} description="Loading" />
      <Loading withOverlay={false} small description="Loading" />
      <InlineLoading status="active" description="Deploying…" />
      <InlineLoading status="finished" description="Deployed" />
      <InlineLoading status="error" description="Failed" />
    </div>
  ),
};

export const Bars: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} style={{ maxWidth: 480 }}>
      <ProgressBar label="Uploading build" helperText="62 of 100 MB" value={62} />
      <ProgressBar label="Big" size="big" value={35} />
      <ProgressBar label="Finished" value={100} status="finished" helperText="Done" />
      <ProgressBar label="Error" value={40} status="error" helperText="Upload failed" />
      <ProgressBar label="Indeterminate" helperText="Waiting for a runner" />
    </Stack>
  ),
};

export const Steps: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={7}>
      <ProgressIndicator currentIndex={2}>
        <ProgressStep label="Build" secondaryLabel="2 min" />
        <ProgressStep label="Test" />
        <ProgressStep label="Canary" />
        <ProgressStep label="Release" invalid />
        <ProgressStep label="Verify" disabled />
      </ProgressIndicator>
      <ProgressIndicator vertical currentIndex={1}>
        <ProgressStep label="Plan" />
        <ProgressStep label="Apply" />
        <ProgressStep label="Report" />
      </ProgressIndicator>
    </Stack>
  ),
};
