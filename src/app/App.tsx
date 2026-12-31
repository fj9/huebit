import { useEffect, useState } from 'preact/hooks';
import { applySettings, loadSettings, paletteColors, saveSettings, type Settings } from '../domain/settings';
import { About } from './About';
import { Footer } from './Footer';
import { Help } from './Help';
import { Home } from './Home';
import { SettingsPage } from './SettingsPage';
import { PaletteContext } from './theme';
import { UpdatePrompt } from './UpdatePrompt';
import { APP_NAME, TAGLINE } from './config';

const PAGES = [
  { id: 'settings', label: 'Settings' },
  { id: 'help', label: 'Help' },
  { id: 'about', label: 'About' },
] as const;
type Page = 'home' | (typeof PAGES)[number]['id'];

const pageFromHash = (): Page => PAGES.find((p) => location.hash === `#/${p.id}`)?.id ?? 'home';

export function App() {
  const [page, setPage] = useState(pageFromHash);
  const [menu, setMenu] = useState(false);
  const [settings, setSettings] = useState(loadSettings);
  const [restores, setRestores] = useState(0); // bumping this makes Home reload from storage

  function restored() {
    const next = loadSettings();
    setSettings(next);
    applySettings(next);
    setRestores(restores + 1);
  }

  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  function go(next: Page) {
    location.hash = next === 'home' ? '#/' : `#/${next}`;
    setPage(next);
    setMenu(false);
    window.scrollTo?.(0, 0);
  }

  function change(next: Settings) {
    setSettings(next);
    applySettings(next);
    saveSettings(next);
  }

  return (
    <PaletteContext.Provider value={paletteColors(settings)}>
    <div class="shell">
      <header class="app-header">
        <img class="logo" src="favicon.svg" alt="" width="44" height="44" />
        <div class="title">
          <h1>{APP_NAME}</h1>
          <p>{TAGLINE}</p>
        </div>
        <button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        {menu && (
          <nav class="menu">
            <button type="button" aria-current={page === 'home'} onClick={() => go('home')}>Home</button>
            {PAGES.map((p) => (
              <button key={p.id} type="button" aria-current={page === p.id} onClick={() => go(p.id)}>{p.label}</button>
            ))}
          </nav>
        )}
      </header>
      <main>
        {/* Home stays mounted so the chosen habit and period are kept. */}
        <div hidden={page !== 'home'}><Home key={restores} /></div>
        {page !== 'home' && <button type="button" onClick={() => go('home')}>‹ Back to habits</button>}
        {page === 'settings' && <SettingsPage settings={settings} onChange={change} onRestored={restored} />}
        {page === 'help' && <Help />}
        {page === 'about' && <About />}
      </main>
      <Footer onAbout={() => go('about')} />
      <UpdatePrompt />
    </div>
    </PaletteContext.Provider>
  );
}
