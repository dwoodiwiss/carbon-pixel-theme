// Phone-friendly contact sheet for the hand-drawn "Devices, cloud and dev" pixel icons:
// every icon at every level (Off shows Carbon's own drawing for comparison),
// rendered with the real Carbon + pixel stylesheets.
// Build: npx vite build -c vite.sheets-devices.config.ts (see gallery/sheets/README.md).
import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '@carbon/react';
import {
  Api,
  Application,
  BatteryCharging,
  BatteryEmpty,
  BatteryFull,
  BatteryHalf,
  BatteryLow,
  Bluetooth,
  Branch,
  Chip,
  CloudApp,
  CloudDownload,
  CloudMonitoring,
  CloudOffline,
  CloudServices,
  CloudUpload,
  Code,
  Commit,
  ContainerSoftware,
  DataCenter,
  Debug,
  Deploy,
  Devices,
  Encryption,
  FingerprintRecognition,
  Firewall,
  Fork,
  Headphones,
  Key,
  Keyboard,
  Kubernetes,
  Laptop,
  Merge,
  Microservices_1,
  Mobile,
  Network_1,
  Network_2,
  ObjectStorage,
  Package,
  Password,
  Plug,
  Power,
  PullRequest,
  Router,
  RouterWifi,
  Screen,
  Security,
  ServerDns,
  ServerProxy,
  Tablet,
  Terminal,
  Usb,
  VirtualMachine,
  Watch,
  Wifi,
  WifiOff,
} from '@carbon/icons-react';
import '../../stories/support/styles';
import './sheet.css';
import { PixelIcon } from '../../src/js/icons';
import { DEVICES_CLOUD_DEV_ICONS } from '../../src/js/icon-sets/devices-cloud-dev';
import { PIXEL_LEVELS, PIXEL_LEVEL_LABELS, type PixelLevel } from '../../src/js/levels';

const names = Object.keys(DEVICES_CLOUD_DEV_ICONS).sort();
const pascal = (k: string) => k.split('-').map((w) => (/^\d/.test(w) ? `_${w}` : w[0].toUpperCase() + w.slice(1))).join('');
const icons = { Api, Application, BatteryCharging, BatteryEmpty, BatteryFull, BatteryHalf, BatteryLow, Bluetooth, Branch, Chip, CloudApp, CloudDownload, CloudMonitoring, CloudOffline, CloudServices, CloudUpload, Code, Commit, ContainerSoftware, DataCenter, Debug, Deploy, Devices, Encryption, FingerprintRecognition, Firewall, Fork, Headphones, Key, Keyboard, Kubernetes, Laptop, Merge, Microservices_1, Mobile, Network_1, Network_2, ObjectStorage, Package, Password, Plug, Power, PullRequest, Router, RouterWifi, Screen, Security, ServerDns, ServerProxy, Tablet, Terminal, Usb, VirtualMachine, Watch, Wifi, WifiOff } as unknown as Record<string, React.ComponentType<{ size?: number }>>;

const NOTES: Record<PixelLevel, string> = {
  off: "Carbon's own drawings, for comparison.",
  block: '2px grid. The default level.',
  dither: 'Same drawings, Dither tokens and type.',
  bitmap: '4px grid, Carbon colours.',
  'bitmap-1bit': 'Two inks plus Carbon blue.',
};

function Tile({ name, level }: { name: string; level: PixelLevel }) {
  const Stock = icons[pascal(name)];
  const Icon = level === 'off' ? () => (Stock ? <Stock size={32} /> : null) : () => <PixelIcon name={name} size={32} />;
  const Small = level === 'off' ? () => (Stock ? <Stock size={16} /> : null) : () => <PixelIcon name={name} size={16} />;
  return (
    <li className="cs-tile">
      <span className="cs-big"><Icon /></span>
      <Button kind="ghost" size="sm" hasIconOnly iconDescription={pascal(name)} renderIcon={Small} tooltipPosition="bottom" />
      <span className="cs-name">{name}</span>
    </li>
  );
}

function Sheet() {
  const dark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;
  const [theme, setTheme] = useState<'white' | 'g100'>(dark ? 'g100' : 'white');
  useEffect(() => {
    document.body.className = `cds--${theme}`;
  }, [theme]);
  return (
    <>
      <header className="cs-head">
        <div>
          <h1 className="cs-title">Devices, cloud and dev</h1>
          <p className="cs-sub">{names.length} hand-drawn pixel icons on the 8×8 grid, at every level</p>
        </div>
        <div className="cs-theme" role="group" aria-label="Carbon theme">
          {(['white', 'g100'] as const).map((t) => (
            <Button key={t} size="sm" kind={theme === t ? 'primary' : 'tertiary'} onClick={() => setTheme(t)}>
              {t === 'white' ? 'White' : 'G100'}
            </Button>
          ))}
        </div>
      </header>
      <nav className="cs-nav" aria-label="Levels">
        {PIXEL_LEVELS.map((l) => (
          <a key={l} href={`#${l}`}>{PIXEL_LEVEL_LABELS[l]}</a>
        ))}
      </nav>
      <main>
        {PIXEL_LEVELS.map((l) => (
          <section key={l} id={l} className="cs-level" data-pixel-level={l}>
            <h2 className="cs-h2">{PIXEL_LEVEL_LABELS[l]}</h2>
            <p className="cs-note">{NOTES[l]}</p>
            <ul className="cs-grid">
              {names.map((n) => <Tile key={n} name={n} level={l} />)}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Sheet /></StrictMode>);
