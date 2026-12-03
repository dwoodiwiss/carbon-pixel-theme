import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Header, HeaderName, HeaderNavigation, HeaderMenuItem, HeaderMenu, HeaderGlobalBar, HeaderGlobalAction, HeaderPanel,
  SideNav, SideNavItems, SideNavLink, SideNavMenu, SideNavMenuItem, SideNavDivider, Switcher, SwitcherItem, SwitcherDivider,
  HeaderMenuButton, Content,
} from '@carbon/react';
import { Search, Notification, Switcher as SwitcherIcon, Dashboard, Rocket, WarningAlt } from '@carbon/icons-react';

const meta: Meta = { title: 'Components/UI Shell', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Shell: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ height: 520, position: 'relative', transform: 'translateZ(0)', overflow: 'hidden' }}>
      <Header aria-label="Carbon Pixel Ops">
        <HeaderMenuButton aria-label="Open menu" isActive={false} />
        <HeaderName href="#" prefix="Carbon">Pixel Ops</HeaderName>
        <HeaderNavigation aria-label="Main">
          <HeaderMenuItem href="#" isActive>Overview</HeaderMenuItem>
          <HeaderMenuItem href="#">Deployments</HeaderMenuItem>
          <HeaderMenu aria-label="More" menuLinkName="More">
            <HeaderMenuItem href="#">Incidents</HeaderMenuItem>
            <HeaderMenuItem href="#">Settings</HeaderMenuItem>
          </HeaderMenu>
        </HeaderNavigation>
        <HeaderGlobalBar>
          <HeaderGlobalAction aria-label="Search"><Search size={20} /></HeaderGlobalAction>
          <HeaderGlobalAction aria-label="Notifications"><Notification size={20} /></HeaderGlobalAction>
          <HeaderGlobalAction aria-label="App switcher" isActive tooltipAlignment="end"><SwitcherIcon size={20} /></HeaderGlobalAction>
        </HeaderGlobalBar>
        <HeaderPanel expanded aria-label="App switcher" href="#">
          <Switcher aria-label="Apps">
            <SwitcherItem href="#" aria-label="Ops" isSelected>Ops</SwitcherItem>
            <SwitcherItem href="#" aria-label="Billing">Billing</SwitcherItem>
            <SwitcherDivider />
            <SwitcherItem href="#" aria-label="Docs">Docs</SwitcherItem>
          </Switcher>
        </HeaderPanel>
        <SideNav aria-label="Side navigation" expanded isPersistent isChildOfHeader>
          <SideNavItems>
            <SideNavLink renderIcon={Dashboard} href="#" isActive>Overview</SideNavLink>
            <SideNavLink renderIcon={Rocket} href="#">Deployments</SideNavLink>
            <SideNavMenu renderIcon={WarningAlt} title="Incidents" defaultExpanded>
              <SideNavMenuItem href="#">Open</SideNavMenuItem>
              <SideNavMenuItem href="#">Resolved</SideNavMenuItem>
            </SideNavMenu>
            <SideNavDivider />
            <SideNavLink href="#">Settings</SideNavLink>
          </SideNavItems>
        </SideNav>
      </Header>
      <Content style={{ marginLeft: 256, paddingTop: 64 }}>
        <h2>Overview</h2>
        <p style={{ marginTop: 8 }}>Content area.</p>
      </Content>
    </div>
  ),
};
