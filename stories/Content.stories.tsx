import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Accordion, AccordionItem, Breadcrumb, BreadcrumbItem, CodeSnippet, TreeView, TreeNode, UnorderedList, OrderedList,
  ListItem, StructuredListWrapper, StructuredListHead, StructuredListRow, StructuredListCell, StructuredListBody,
  ContainedList, ContainedListItem, Stack,
} from '@carbon/react';
import { Folder, Document } from '@carbon/icons-react';

const meta: Meta = { title: 'Components/Content' };
export default meta;
type Story = StoryObj;

export const AccordionItems: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ maxWidth: 600 }}><Accordion>
      <AccordionItem title="What is a canary release?" open>
        5% of traffic goes to the new version for 30 minutes before a full rollout.
      </AccordionItem>
      <AccordionItem title="How do rollbacks work?">Rollbacks redeploy the previous version.</AccordionItem>
      <AccordionItem title="Disabled" disabled>Hidden</AccordionItem>
    </Accordion></div>
  ),
};

export const Breadcrumbs: Story = {
  tags: ['visual'],
  render: () => (
    <Breadcrumb noTrailingSlash>
      <BreadcrumbItem href="#">Services</BreadcrumbItem>
      <BreadcrumbItem href="#">payments-api</BreadcrumbItem>
      <BreadcrumbItem isCurrentPage>Deployments</BreadcrumbItem>
    </Breadcrumb>
  ),
};

export const Snippets: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={5} style={{ maxWidth: 600 }}>
      <CodeSnippet type="single">npm install github:dwoodiwiss/carbon-pixel-theme</CodeSnippet>
      <CodeSnippet type="multi">{`import 'carbon-pixel-theme/css';\nimport { PixelSwitcher } from 'carbon-pixel-theme';\n\nsetPixelLevel('dither');`}</CodeSnippet>
      <p>Inline: <CodeSnippet type="inline">data-pixel-level</CodeSnippet></p>
    </Stack>
  ),
};

export const Tree: Story = {
  tags: ['visual'],
  render: () => (
    <TreeView label="Files" selected={['b']} active="b" style={{ maxWidth: 320 }}>
      <TreeNode id="a" label="src" renderIcon={Folder} isExpanded>
        <TreeNode id="b" label="index.ts" renderIcon={Document} />
        <TreeNode id="c" label="levels.ts" renderIcon={Document} />
      </TreeNode>
      <TreeNode id="d" label="stories" renderIcon={Folder} />
    </TreeView>
  ),
};

export const Lists: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-row" style={{ alignItems: 'flex-start', gap: 48 }}>
      <UnorderedList>
        <ListItem>Block</ListItem>
        <ListItem>Dither
          <UnorderedList nested>
            <ListItem>Nested item</ListItem>
          </UnorderedList>
        </ListItem>
        <ListItem>Bitmap</ListItem>
      </UnorderedList>
      <OrderedList>
        <ListItem>Build</ListItem>
        <ListItem>Test</ListItem>
        <ListItem>Release</ListItem>
      </OrderedList>
    </div>
  ),
};

export const StructuredAndContained: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={7} style={{ maxWidth: 640 }}>
      <StructuredListWrapper aria-label="Plans">
        <StructuredListHead>
          <StructuredListRow head>
            <StructuredListCell head>Plan</StructuredListCell>
            <StructuredListCell head>vCPU</StructuredListCell>
            <StructuredListCell head>Price</StructuredListCell>
          </StructuredListRow>
        </StructuredListHead>
        <StructuredListBody>
          <StructuredListRow><StructuredListCell>Small</StructuredListCell><StructuredListCell>2</StructuredListCell><StructuredListCell>$40</StructuredListCell></StructuredListRow>
          <StructuredListRow><StructuredListCell>Medium</StructuredListCell><StructuredListCell>4</StructuredListCell><StructuredListCell>$80</StructuredListCell></StructuredListRow>
        </StructuredListBody>
      </StructuredListWrapper>
      <ContainedList label="Regions" kind="on-page">
        <ContainedListItem>us-south</ContainedListItem>
        <ContainedListItem onClick={() => {}}>eu-de (clickable)</ContainedListItem>
        <ContainedListItem>jp-tok</ContainedListItem>
      </ContainedList>
    </Stack>
  ),
};
