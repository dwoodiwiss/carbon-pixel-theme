import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabList, Tab, TabPanels, TabPanel, ContentSwitcher, Switch, IconTab, Stack } from '@carbon/react';
import { Dashboard, ListBulleted, Settings } from '@carbon/icons-react';

const meta: Meta = { title: 'Components/Tabs and content switcher' };
export default meta;
type Story = StoryObj;

export const LineTabs: Story = {
  tags: ['visual'],
  render: () => (
    <Tabs defaultSelectedIndex={1}>
      <TabList aria-label="Service sections">
        <Tab>Overview</Tab>
        <Tab>Deployments</Tab>
        <Tab>Incidents</Tab>
        <Tab disabled>Billing</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>Overview panel</TabPanel>
        <TabPanel>Five deployments this week.</TabPanel>
        <TabPanel>No open incidents.</TabPanel>
        <TabPanel>Billing</TabPanel>
      </TabPanels>
    </Tabs>
  ),
};

export const ContainedTabs: Story = {
  tags: ['visual'],
  render: () => (
    <Tabs>
      <TabList aria-label="Contained" contained>
        <Tab>Overview</Tab>
        <Tab secondaryLabel="(12)">Deployments</Tab>
        <Tab>Settings</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>Overview panel</TabPanel>
        <TabPanel>Deployments</TabPanel>
        <TabPanel>Settings</TabPanel>
      </TabPanels>
    </Tabs>
  ),
};

export const IconTabs: Story = {
  tags: ['visual'],
  render: () => (
    <Tabs>
      <TabList aria-label="Views" iconSize="lg">
        <IconTab label="Dashboard"><Dashboard /></IconTab>
        <IconTab label="List"><ListBulleted /></IconTab>
        <IconTab label="Settings"><Settings /></IconTab>
      </TabList>
    </Tabs>
  ),
};

export const Switcher: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} style={{ maxWidth: 480 }}>
      <ContentSwitcher onChange={() => {}} selectedIndex={1}>
        <Switch name="day" text="Day" />
        <Switch name="week" text="Week" />
        <Switch name="month" text="Month" />
      </ContentSwitcher>
      <ContentSwitcher onChange={() => {}} size="sm" lowContrast>
        <Switch name="a" text="Low contrast" />
        <Switch name="b" text="Second" />
      </ContentSwitcher>
    </Stack>
  ),
};
