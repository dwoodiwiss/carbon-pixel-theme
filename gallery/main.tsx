// Phone-friendly preview of every "visual" story, rendered with the real
// @carbon/react. The floating switcher (the one apps get) changes the level
// and theme for the whole page.
import { StrictMode, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { composeStories } from '@storybook/react';
import '../stories/support/styles';
import './gallery.css';
import { PixelSwitcher } from '../src/js/react';

type StoryModule = Record<string, unknown> & { default: { title: string; tags?: string[] } };
const modules = import.meta.glob<StoryModule>('../stories/**/*.stories.tsx', { eager: true });

interface Entry { title: string; slug: string; stories: { name: string; Story: ComponentType }[] }

const entries: Entry[] = Object.values(modules)
  .map((mod) => {
    const composed = composeStories(mod as never) as Record<string, ComponentType & { storyName?: string; tags?: string[] }>;
    const stories = Object.entries(composed)
      .filter(([, S]) => S.tags?.includes('visual') || S.tags?.includes('gallery'))
      .map(([key, S]) => ({ name: key.replace(/([a-z])([A-Z])/g, '$1 $2'), Story: S }));
    const title = mod.default.title.split('/').pop()!;
    return { title, slug: title.toLowerCase().replace(/\W+/g, '-'), stories };
  })
  .filter((e) => e.stories.length)
  .sort((a, b) => a.title.localeCompare(b.title));

function Gallery() {
  return (
    <>
      <header className="gx-head">
        <span className="gx-logo" aria-hidden="true" />
        <span className="gx-name">Carbon Pixel</span>
        <span className="gx-sub">Preview · {entries.length} components</span>
      </header>
      <main className="gx-main">
        <p className="gx-lede">
          Every component here is the real <code>@carbon/react</code>, styled by the pixel theme. Use the switcher in the
          bottom-right corner to change the pixel level, turn it off, or change the Carbon theme.
        </p>
        <nav className="gx-index" aria-label="Components">
          {entries.map((e) => (
            <a key={e.slug} href={`#${e.slug}`}>{e.title}</a>
          ))}
        </nav>
        {entries.map((e) => (
          <section key={e.slug} id={e.slug} className="gx-component">
            <h2 className="gx-title">{e.title}</h2>
            {e.stories.map(({ name, Story }) => (
              <div key={name} className="gx-story">
                <h3 className="gx-story-name">{name}</h3>
                <div className="gx-canvas">
                  <Story />
                </div>
              </div>
            ))}
          </section>
        ))}
      </main>
      <PixelSwitcher />
    </>
  );
}

// Open modals and menus move focus as they mount, which scrolls the page. Put the reader back.
// Overlays keep mounting for a moment, so do it a few times until the reader scrolls.
const startHash = location.hash;
let readerScrolled = false;
for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, () => (readerScrolled = true), { once: true, passive: true });
for (const ms of [300, 900, 1800, 3000]) {
  setTimeout(() => {
    if (readerScrolled) return;
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    if (startHash) document.getElementById(startHash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, ms);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
