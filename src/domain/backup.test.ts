import { beforeEach, describe, expect, it } from 'vitest';
import { backupText, parseBackup, restore } from './backup';
import { addHabit, loadHabits, saveHabits } from './habits';
import { loadSettings, saveSettings } from './settings';

const data = addHabit({ v: 1, habits: [] }, 'Read', '#f472b6', 'a');

describe('backup', () => {
  beforeEach(() => localStorage.clear());

  it('brings back habits and settings', () => {
    saveHabits(data);
    saveSettings({ v: 1, theme: 'dark', textSize: '' });
    const text = backupText();
    localStorage.clear();
    expect(restore(parseBackup(text)!)).toBe(true);
    expect(loadHabits()).toEqual(data);
    expect(loadSettings().theme).toBe('dark');
  });

  it('rejects wrong or damaged files', () => {
    const bad = [
      '', 'nope', '[]', '{}', '{"other:x":"1"}',
      JSON.stringify({ 'huebit:habits': '{"v":1,"habits":[{}]}' }),
      JSON.stringify({ 'huebit:habits': '{"v":2,"habits":[]}' }),
      JSON.stringify({ 'huebit:habits': 5 }),
      JSON.stringify({ 'huebit:habits': JSON.stringify(data), 'huebit:settings': '{bad' }),
    ];
    for (const text of bad) expect(parseBackup(text), text).toBeNull();
  });

  it('puts the old data back if a write fails', () => {
    const m = new Map([['huebit:habits', 'old']]);
    let writes = 0;
    const s = {
      getItem: (k: string) => m.get(k) ?? null,
      removeItem: (k: string) => void m.delete(k),
      setItem: (k: string, v: string) => {
        if (++writes === 2) throw new Error('full');
        m.set(k, v);
      },
    } as unknown as Storage;
    expect(restore({ entries: [['huebit:habits', 'new'], ['huebit:settings', 'x']] }, s)).toBe(false);
    expect([...m]).toEqual([['huebit:habits', 'old']]);
  });
});
