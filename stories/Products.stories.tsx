import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  AILabel, AILabelContent, AILabelActions, Button, IconButton, TextInput, Tile, Tag, Tab, TabList, Tabs,
  PageHeader, preview__ChatButton as ChatButton,
} from '@carbon/react';
import {
  SidePanel, Tearsheet, TearsheetNarrow, preview__Coachmark as Coachmark, preview__CoachmarkBeacon as CoachmarkBeacon,
} from '@carbon/ibm-products';
import { Add, Edit, Share, Chat, View } from '@carbon/icons-react';
import { blurFocus } from './support/play';

const meta: Meta = { title: 'Components/AI and product patterns', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

const aiContent = (
  <AILabelContent>
    <div>
      <p className="secondary">AI explained</p>
      <h2 className="ai-label-heading">84%</h2>
      <p className="secondary bold">Confidence score</p>
      <p className="secondary">This value was predicted from 1,204 similar deployments.</p>
    </div>
    <AILabelActions>
      <IconButton kind="ghost" label="View"><View /></IconButton>
      <Button>View details</Button>
    </AILabelActions>
  </AILabelContent>
);

export const AILabels: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 420, paddingBottom: 300 }}>
      <div className="story-row">
        {(['mini', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
          <AILabel key={s} size={s} autoAlign={false}>{aiContent}</AILabel>
        ))}
        <AILabel kind="inline" textLabel="Generated" autoAlign={false}>{aiContent}</AILabel>
      </div>
      <TextInput id="ai-1" labelText="Region" defaultValue="eu-de" decorator={<AILabel autoAlign={false}>{aiContent}</AILabel>} />
      <Tile decorator={<AILabel autoAlign={false}>{aiContent}</AILabel>}>
        <h4>Suggested rollout</h4>
        <p>Canary to 5% of traffic, then all regions.</p>
      </Tile>
      <div>
        <AILabel defaultOpen autoAlign={false} align="bottom-left">{aiContent}</AILabel>
      </div>
    </div>
  ),
};

export const PageHeaders: Story = {
  tags: ['visual'],
  render: () => (
    <PageHeader.Root>
      <PageHeader.BreadcrumbBar>
        <span>Deployments / payments-api</span>
      </PageHeader.BreadcrumbBar>
      <PageHeader.Content
        title="payments-api"
        pageActions={
          <PageHeader.ContentPageActions
            menuButtonLabel="Actions"
            actions={[
              { id: 'a1', onClick: () => {}, body: <Button kind="secondary" size="md">Share</Button>, menuItem: { label: 'Share' } },
              { id: 'a2', onClick: () => {}, body: <Button size="md" renderIcon={Add}>Deploy</Button>, menuItem: { label: 'Deploy' } },
            ]}
          />
        }
      >
        <PageHeader.ContentText subtitle="Production · 3 regions">
          Owns card authorisation and refunds. Last deployed 2 hours ago.
        </PageHeader.ContentText>
      </PageHeader.Content>
      <PageHeader.TabBar tags={[<Tag key="t1" type="green">Healthy</Tag>, <Tag key="t2" type="blue">v2.15.0</Tag>]}>
        <Tabs>
          <TabList aria-label="Sections">
            <Tab>Overview</Tab>
            <Tab>Logs</Tab>
            <Tab>Settings</Tab>
          </TabList>
        </Tabs>
      </PageHeader.TabBar>
    </PageHeader.Root>
  ),
};

/** Renders a floating product overlay into the story's own box. */
function Frame({ height, children }: { height: number; children: (host: HTMLElement) => React.ReactNode }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setHost} className="story-frame" style={{ height, position: 'relative', overflow: 'hidden', transform: 'translateZ(0)' }}>
      {host && children(host)}
    </div>
  );
}

export const SidePanels: Story = {
  tags: ['visual'],
  render: () => (
    <Frame height={560}>
      {() => (
        <SidePanel
          open
          size="md"
          title="Edit deployment"
          subtitle="Changes apply on the next rollout."
          labelText="payments-api"
          includeOverlay
          slideIn={false}
          onRequestClose={() => {}}
          actions={[
            { label: 'Save', kind: 'primary', onClick: () => {} },
            { label: 'Cancel', kind: 'secondary', onClick: () => {} },
          ]}
        >
          <div style={{ display: 'grid', gap: 16, padding: '0 16px' }}>
            <TextInput id="sp-1" labelText="Replicas" defaultValue="6" />
            <TextInput id="sp-2" labelText="Region" defaultValue="eu-de" />
          </div>
        </SidePanel>
      )}
    </Frame>
  ),
  play: blurFocus,
};

const tearsheetActions = [
  { label: 'Deploy', kind: 'primary' as const, onClick: () => {} },
  { label: 'Cancel', kind: 'ghost' as const, onClick: () => {} },
];

export const Tearsheets: Story = {
  tags: ['visual'],
  render: () => (
    <Frame height={640}>
      {(host) => (
        <Tearsheet
          open
          portalTarget={host}
          label="payments-api"
          title="Create a rollout"
          description="Choose where v2.15.0 goes first."
          hasCloseIcon
          influencer={<div style={{ padding: 16 }}><p>Step 1 of 3</p></div>}
          actions={tearsheetActions}
        >
          <div style={{ padding: 16, display: 'grid', gap: 16 }}>
            <TextInput id="ts-1" labelText="Rollout name" defaultValue="Canary 5%" />
          </div>
        </Tearsheet>
      )}
    </Frame>
  ),
  play: blurFocus,
};

export const TearsheetNarrowStory: Story = {
  name: 'Tearsheet narrow',
  tags: ['visual'],
  render: () => (
    <Frame height={560}>
      {(host) => (
        <TearsheetNarrow
          open
          portalTarget={host}
          label="payments-api"
          title="Rename service"
          description="Names must be unique in this account."
          hasCloseIcon
          actions={tearsheetActions}
        >
          <div style={{ padding: 16 }}>
            <TextInput id="tn-1" labelText="Name" defaultValue="payments-api" />
          </div>
        </TearsheetNarrow>
      )}
    </Frame>
  ),
  play: blurFocus,
};

export const Coachmarks: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ minHeight: 340, paddingTop: 8, paddingLeft: 8 }}>
      <Coachmark open align="bottom-start" onClose={() => {}}>
        <CoachmarkBeacon label="Show tip" />
        <Coachmark.Content>
          <Coachmark.ContentHeader closeIconDescription="Close" />
          <Coachmark.ContentBody>
            <h2>Deploy from here</h2>
            <p>Pick a version and a region, then press Deploy. You can roll back at any time.</p>
            <Button size="sm">Got it</Button>
          </Coachmark.ContentBody>
        </Coachmark.Content>
      </Coachmark>
    </div>
  ),
  play: blurFocus,
};

export const ChatButtons: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="story-row">
        <ChatButton>Primary</ChatButton>
        <ChatButton kind="secondary">Secondary</ChatButton>
        <ChatButton kind="tertiary">Tertiary</ChatButton>
        <ChatButton kind="ghost">Ghost</ChatButton>
        <ChatButton kind="danger">Danger</ChatButton>
      </div>
      <div className="story-row">
        <ChatButton renderIcon={Add}>With icon</ChatButton>
        <ChatButton isQuickAction renderIcon={Edit}>Quick action</ChatButton>
        <ChatButton isQuickAction isSelected renderIcon={Share}>Selected</ChatButton>
        <ChatButton size="sm" renderIcon={Chat}>Small</ChatButton>
        <ChatButton disabled>Disabled</ChatButton>
      </div>
    </div>
  ),
};
