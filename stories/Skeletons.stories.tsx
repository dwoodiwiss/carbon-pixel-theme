import type { Meta, StoryObj } from '@storybook/react-vite';
import { SkeletonText, SkeletonPlaceholder, ButtonSkeleton, TextInputSkeleton, TagSkeleton, ToggleSkeleton, DataTableSkeleton, Stack, SkeletonIcon } from '@carbon/react';

const meta: Meta = { title: 'Components/Skeletons' };
export default meta;
type Story = StoryObj;

export const All: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} style={{ maxWidth: 640 }}>
      <SkeletonText heading width="40%" />
      <SkeletonText paragraph lineCount={3} />
      <div className="story-row">
        <SkeletonPlaceholder style={{ width: 96, height: 96 }} />
        <ButtonSkeleton />
        <TagSkeleton />
        <SkeletonIcon />
        <ToggleSkeleton />
      </div>
      <TextInputSkeleton />
      <DataTableSkeleton columnCount={3} rowCount={3} showHeader={false} showToolbar={false} />
    </Stack>
  ),
};
