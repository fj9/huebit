import { describe, expect, it } from 'vitest';
import { applySettings, loadSettings, saveSettings } from './settings';

describe('settings', () => {
  it('survives a reload and rejects bad values', () => {
    const m = new Map<string, string>();
    const s = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
    saveSettings({ v: 1, theme: 'dark', textSize: 'large' }, s);
    expect(loadSettings(s).theme).toBe('dark');
    m.set('huebit:settings', JSON.stringify({ v: 1, theme: 'neon', textSize: '' }));
    expect(loadSettings(s).theme).toBe('');
  });
  it('sets and removes the page attributes', () => {
    const root = document.createElement('html');
    applySettings({ v: 1, theme: 'light', textSize: 'larger' }, root);
    expect([root.dataset.theme, root.dataset.text]).toEqual(['light', 'larger']);
    applySettings({ v: 1, theme: '', textSize: '' }, root);
    expect(root.hasAttribute('data-theme')).toBe(false);
  });
});
