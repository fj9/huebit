import { describe, expect, it } from 'vitest';
import { paint, shade, textOn } from './color';
import { addHabit, loadHabits, loggedDays, saveHabits, setLevels, setValue, type HabitData } from './habits';

const data: HabitData = addHabit({ v: 1, habits: [] }, 'Mood', '#60a5fa', 'm', true);
const today = '2026-12-30';

describe('graded habits', () => {
  it('starts with default levels', () => {
    expect(data.habits[0].levels?.map((l) => l.label)).toEqual(['Low', 'Medium', 'High', 'Very high']);
  });
  it('sets, changes and clears past days but not future ones', () => {
    let d = setValue(data, 'm', '2026-12-01', 'l1', today);
    d = setValue(d, 'm', '2026-12-01', 'l4', today);
    expect(paint(d.habits[0], '2026-12-01')).toEqual({ color: '#60a5fa', label: 'Very high' });
    expect(loggedDays(setValue(d, 'm', '2026-12-01', null, today).habits[0])).toEqual([]);
    expect(setValue(data, 'm', '2026-12-31', 'l1', today)).toBe(data);
  });
  it('clears days at a removed level and refuses bad scales', () => {
    const d = setValue(setValue(data, 'm', '2026-12-01', 'l1', today), 'm', '2026-12-02', 'l2', today);
    const next = setLevels(d, 'm', d.habits[0].levels!.slice(1));
    expect(loggedDays(next.habits[0])).toEqual(['2026-12-02']);
    expect(setLevels(d, 'm', [{ id: 'l1', label: 'x' }])).toBe(d);
    expect(setLevels(d, 'm', [{ id: 'l1', label: ' ' }, { id: 'l2', label: 'y' }])).toBe(d);
  });
  it('survives a reload', () => {
    const m = new Map<string, string>();
    const s = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
    const d = setValue(data, 'm', '2026-12-01', 'l2', today);
    saveHabits(d, s);
    expect(loadHabits(s)).toEqual(d);
  });
  it('shades from pale to full, with readable text', () => {
    expect(shade('#000000', 3, 4)).toBe('#000000');
    expect(shade('#000000', 0, 4)).toBe('#b3b3b3');
    expect(textOn('#000000')).toBe('#ffffff');
    expect(textOn('#facc15')).toBe('#111111');
  });
});
