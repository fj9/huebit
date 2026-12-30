import { useState } from 'preact/hooks';
import { About } from './About';
import { Footer } from './Footer';
import { UpdatePrompt } from './UpdatePrompt';
import { APP_NAME, TAGLINE } from './config';

type Tab = 'home' | 'about';

export function App() {
  const [tab, setTab] = useState<Tab>('home');
  return (
    <div class="shell">
      <header class="app-header">
        <h1>{APP_NAME}</h1>
        <p>{TAGLINE}</p>
        <nav>
          <button type="button" onClick={() => setTab('home')} aria-current={tab === 'home'}>Home</button>
          <button type="button" onClick={() => setTab('about')} aria-current={tab === 'about'}>About</button>
        </nav>
      </header>
      <main>{tab === 'home' ? <p>Replace this with the app's main section.</p> : <About />}</main>
      <Footer onAbout={() => setTab('about')} />
      <UpdatePrompt />
    </div>
  );
}
