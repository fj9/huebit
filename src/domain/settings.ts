import { PALETTES, type PaletteId } from './palettes';
import { load, save } from './storage';

// index.html reads the same record before first paint: keep the field names in step.
export type Settings = { v: 1; theme: '' | 'light' | 'dark'; textSize: '' | 'large' | 'larger'; palette?: PaletteId | 'custom'; custom?: string[] };

export const defaultSettings: Settings = { v: 1, theme: '', textSize: '' };

const isHex = (c: unknown) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);

export const isSettings = (x: any): x is Settings =>
  ['', 'light', 'dark'].includes(x?.theme) && ['', 'large', 'larger'].includes(x?.textSize) &&
  (x.palette === undefined || x.palette === 'custom' || PALETTES.some((p) => p.id === x.palette)) &&
  (x.custom === undefined || (Array.isArray(x.custom) && x.custom.length === PALETTES[0].colors.length && x.custom.every(isHex)));

export const paletteColors = (s: Settings): string[] =>
  (s.palette === 'custom' && s.custom) || (PALETTES.find((p) => p.id === s.palette) ?? PALETTES[0]).colors;

export const loadSettings = (storage?: Pick<Storage, 'getItem'>): Settings => load('settings', 1, defaultSettings, isSettings, storage);

export const saveSettings = (s: Settings, storage?: Pick<Storage, 'setItem'>): boolean => save('settings', s, storage);

export function applySettings({ theme, textSize }: Settings, root: HTMLElement = document.documentElement) {
  if (theme) root.dataset.theme = theme;
  else delete root.dataset.theme;
  if (textSize) root.dataset.text = textSize;
  else delete root.dataset.text;
}
