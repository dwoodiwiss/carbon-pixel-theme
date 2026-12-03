import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tile, ClickableTile, SelectableTile, ExpandableTile, TileAboveTheFoldContent, TileBelowTheFoldContent, RadioTile, TileGroup, Grid, Column, Layer } from '@carbon/react';

const meta: Meta = { title: 'Components/Tile' };
export default meta;
type Story = StoryObj;

export const Kinds: Story = {
  tags: ['visual'],
  render: () => (
    <Grid narrow style={{ paddingInline: 0, maxWidth: 880 }}>
      <Column sm={4} md={4} lg={5}>
        <Tile>
          <p className="cds--label">Requests / min</p>
          <h3 style={{ margin: '4px 0 16px' }}>18,240</h3>
          <p>6.2% vs. last week</p>
        </Tile>
      </Column>
      <Column sm={4} md={4} lg={5}>
        <ClickableTile href="#">
          <p className="cds--label">Region</p>
          <h3 style={{ margin: '4px 0 16px' }}>us-south</h3>
          <p>3 zones · 62% capacity</p>
        </ClickableTile>
      </Column>
      <Column sm={4} md={4} lg={5}>
        <SelectableTile id="st-1" selected>
          <p className="cds--label">Plan</p>
          <h3 style={{ margin: '4px 0 16px' }}>Standard</h3>
          <p>Selected</p>
        </SelectableTile>
      </Column>
      <Column sm={4} md={8} lg={15} style={{ marginTop: 24 }}>
        <ExpandableTile id="et-1" tileCollapsedIconText="Expand" tileExpandedIconText="Collapse" expanded>
          <TileAboveTheFoldContent><div style={{ height: 64 }}>Release notes for v2.15.0</div></TileAboveTheFoldContent>
          <TileBelowTheFoldContent><div style={{ height: 64 }}>Adds canary releases and fixes eu-de latency.</div></TileBelowTheFoldContent>
        </ExpandableTile>
      </Column>
    </Grid>
  ),
};

export const RadioTiles: Story = {
  tags: ['visual'],
  render: () => (
    <TileGroup legend="Instance size" name="ts" defaultSelected="m" style={{ maxWidth: 360 }}>
      <RadioTile id="rt-1" value="s">Small · 2 vCPU</RadioTile>
      <RadioTile id="rt-2" value="m">Medium · 4 vCPU</RadioTile>
      <RadioTile id="rt-3" value="l" disabled>Large · 8 vCPU</RadioTile>
    </TileGroup>
  ),
};

export const OnLayer: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ maxWidth: 480 }}>
      <Tile>
        <p>Layer 1 tile</p>
        <Layer>
          <Tile style={{ marginTop: 16 }}>
            <p>Layer 2 tile inside</p>
          </Tile>
        </Layer>
      </Tile>
    </div>
  ),
};
