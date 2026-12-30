import { render } from 'preact';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import './styles/tokens.css';
import './styles/global.css';
import { App } from './app/App';

render(<App />, document.getElementById('app')!);
