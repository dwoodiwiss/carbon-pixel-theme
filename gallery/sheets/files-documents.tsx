// Phone-friendly contact sheet for the hand-drawn "Files and documents" pixel icons:
// Carbon's drawing next to each pixel level, in any Carbon theme.
// Build: npx vite build -c vite.sheets.config.ts (see gallery/sheets/README.md).
import { StrictMode, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Theme } from '@carbon/react';
import * as CarbonIcons from '@carbon/icons-react';
import '../../stories/support/styles';
import { FILES_DOCUMENTS } from '../../src/js/icon-sets/files-documents';
import * as Pixel from '../../src/js/icon-sets/files-documents-react';
import './files-documents.css';

const pascal = (n: string) => n.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('').replace(/(\d+)$/, '_$1');
const names = Object.keys(FILES_DOCUMENTS);
const LEVELS = [
  ['off', 'Carbon'],
  ['block', 'Block'],
  ['dither', 'Dither'],
  ['bitmap', 'Bitmap'],
  ['bitmap-1bit', '1-bit'],
] as const;
const THEMES = [['white', 'White'], ['g10', 'G10'], ['g90', 'G90'], ['g100', 'G100']] as const;
type Theme = (typeof THEMES)[number][0];

function icon(level: string, name: string): ComponentType<{ size?: number }> {
  const p = pascal(name);
  return ((level === 'off' ? (CarbonIcons as any)[p] : (Pixel as any)[p]) ?? (() => null)) as ComponentType<{ size?: number }>;
}

function App() {
  const [theme, setTheme] = useState<Theme>('white');
  const [level, setLevel] = useState<string>('block');
  return (
    <Theme theme={theme} className="sh">
      <header className="sh-head">
        <h1>Files and documents</h1>
        <p>{names.length} hand-drawn pixel icons on the 8×8 grid. Each is a drop-in for the Carbon icon of the same name.</p>
        <div className="sh-seg" role="group" aria-label="Carbon theme">
          {THEMES.map(([t, label]) => (
            <button key={t} aria-pressed={theme === t} onClick={() => setTheme(t)}>{label}</button>
          ))}
        </div>
      </header>

      <section>
        <h2>Side by side</h2>
        <p className="sh-note">Carbon's original first, then the pixel icon at each level, at 32px and inside a ghost icon button.</p>
        <div className="sh-cols" aria-hidden="true">
          {LEVELS.map(([l, label]) => <span key={l}>{label}</span>)}
        </div>
        {names.map((n) => (
          <div className="sh-row" key={n}>
            <div className="sh-name">{n}</div>
            <div className="sh-cells">
              {LEVELS.map(([l]) => {
                const I = icon(l, n);
                return (
                  <div key={l} className="sh-cell" data-pixel-level={l}>
                    <I size={32} />
                    <Button kind="ghost" size="sm" hasIconOnly iconDescription={n} renderIcon={I} tooltipPosition="bottom" />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section data-pixel-level={level}>
        <h2>Grid at one level</h2>
        <div className="sh-seg" role="group" aria-label="Pixel level">
          {LEVELS.map(([l, label]) => (
            <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)}>{label}</button>
          ))}
        </div>
        <div className="sh-grid">
          {names.map((n) => {
            const I = icon(level, n);
            return (
              <figure key={n}>
                <I size={48} />
                <figcaption>{n}</figcaption>
              </figure>
            );
          })}
        </div>
        <h3>In buttons</h3>
        <div className="sh-buttons">
          {['document-add', 'folder-add', 'cloud-upload', 'cloud-download', 'printer', 'save', 'export', 'attachment'].map((n) => (
            <Button key={n} kind={n === 'save' ? 'primary' : 'tertiary'} size="md" renderIcon={icon(level, n)}>
              {pascal(n).replace(/([a-z])([A-Z])/g, '$1 $2')}
            </Button>
          ))}
        </div>
      </section>
    </Theme>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
