import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Tooltip, Toggletip, ToggletipButton, ToggletipContent, ToggletipLabel, DefinitionTooltip, Popover, PopoverContent,
  Modal, Button, TextInput, CopyButton, CodeSnippet,
} from '@carbon/react';
import { Information } from '@carbon/icons-react';

const meta: Meta = { title: 'Components/Tooltips, popovers and modal' };
export default meta;
type Story = StoryObj;

export const Popovers: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row" style={{ minHeight: 260, alignItems: 'flex-start', paddingTop: 80, gap: '6rem 9rem' }}>
      <Tooltip label="Redeploy the current version" align="bottom" defaultOpen>
        <button className="cds--btn cds--btn--secondary" type="button">Tooltip</button>
      </Tooltip>
      <Popover open align="bottom" caret>
        <span>Popover</span>
        <PopoverContent>
          <div style={{ padding: '1rem', maxWidth: 220 }}>
            <p className="cds--popover__title" style={{ fontWeight: 600, marginBottom: 8 }}>Canary</p>
            <p>5% of traffic for 30 minutes before a full rollout.</p>
          </div>
        </PopoverContent>
      </Popover>
      <div>
        <ToggletipLabel>Toggletip</ToggletipLabel>
        <Toggletip defaultOpen align="bottom">
          <ToggletipButton label="Show information"><Information /></ToggletipButton>
          <ToggletipContent><p>Replicas restart one at a time.</p></ToggletipContent>
        </Toggletip>
      </div>
      <p>
        A <DefinitionTooltip definition="95th percentile response time" openOnHover={false} defaultOpen>p95</DefinitionTooltip> target
      </p>
    </div>
  ),
};

export const ModalOpen: Story = {
  tags: ['visual'],
  render: () => (
    <Modal open modalHeading="Deploy v2.15.0" modalLabel="payments-api" primaryButtonText="Deploy" secondaryButtonText="Cancel">
      <p style={{ marginBottom: '1rem' }}>This rolls the new version out to all three regions, starting with a 5% canary.</p>
      <TextInput id="md-1" labelText="Type the version to confirm" placeholder="v2.15.0" data-modal-primary-focus />
    </Modal>
  ),
};

export const DangerModal: Story = {
  tags: ['visual'],
  render: () => (
    <Modal open danger size="xs" modalHeading="Delete payments-api?" primaryButtonText="Delete" secondaryButtonText="Cancel">
      <p>This can't be undone.</p>
    </Modal>
  ),
};

export const Copy: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row">
      <CopyButton />
      <CodeSnippet type="inline">npm i carbon-pixel-theme</CodeSnippet>
      <Button kind="ghost" hasIconOnly renderIcon={Information} iconDescription="Info" />
    </div>
  ),
};
