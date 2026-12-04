import type { Meta, StoryObj } from '@storybook/react-vite';
import { PixelIcon } from '../src/js/icons';
import { PIXEL_ICON_DATA } from '../src/js/icon-data';
import { HAND_DRAWN_SETS } from '../src/js/icon-sets/registry';
import { AUTO_ICON_DATA } from '../src/js/icon-data-auto';
import '../src/js/icons-all';

const meta: Meta = { title: 'Components/Pixel icons' };
export default meta;
type Story = StoryObj;

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, maxWidth: 880 } as const;
const Cell = ({ name }: { name: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }} title={name}>
    <PixelIcon name={name} size={16} />
    <PixelIcon name={name} size={32} />
    <span className="cds--label" style={{ margin: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
  </div>
);
const inSets = new Set(HAND_DRAWN_SETS.flatMap((s) => Object.keys(s.icons)));
const core = Object.keys(PIXEL_ICON_DATA).filter((n) => !inSets.has(n));

/** Every hand-drawn icon (8×8), grouped by batch. */
export const HandDrawn: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      {[{ id: 'core', title: 'Core', names: core }, ...HAND_DRAWN_SETS.map((s) => ({ id: s.id, title: s.title, names: Object.keys(s.icons) }))].map((s) => (
        <section key={s.id}>
          <h3 style={{ marginBottom: 12 }}>{s.title} ({s.names.length})</h3>
          <div style={grid}>{[...s.names].sort().map((n) => <Cell key={n} name={n} />)}</div>
        </section>
      ))}
    </div>
  ),
};

/**
 * Every Carbon icon. Hand-drawn ones show their 8×8 drawing; the rest are
 * Carbon's own drawing reduced to 16×16 automatically.
 */
export const AllCarbonIcons: Story = {
  name: 'All Carbon icons',
  tags: ['gallery'],
  render: () => {
    const names = Object.keys(AUTO_ICON_DATA).sort();
    return (
      <div>
        <p style={{ marginBottom: 16 }}>
          {names.length} icons · {names.filter((n) => n in PIXEL_ICON_DATA).length} hand-drawn
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 32px)', gap: 8 }}>
          {names.map((n) => (
            <span key={n} title={n} style={{ outline: n in PIXEL_ICON_DATA ? '1px dotted var(--cds-border-subtle-01)' : undefined }}>
              <PixelIcon name={n} size={32} />
            </span>
          ))}
        </div>
      </div>
    );
  },
};

/** A sample of automatic conversions next to Carbon's originals, for review. */
export const AutomaticSample: Story = {
  tags: ['visual'],
  render: () => {
    const names = Object.keys(AUTO_ICON_DATA).filter((n) => !(n in PIXEL_ICON_DATA)).sort();
    const step = Math.floor(names.length / 120);
    return <div style={grid}>{names.filter((_, i) => i % step === 0).slice(0, 120).map((n) => <Cell key={n} name={n} />)}</div>;
  },
};
