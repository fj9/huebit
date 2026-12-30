import { describe, expect, it } from 'vitest';
import { addMonths, monthGrid, today } from './dates';
import { addHabit, loadHabits, saveHabits, toggleDay, type HabitData } from './habits';

const empty: HabitData = { v: 1, habits: [] };
const one = addHabit(empty, '  Read ', '#f472b6', 'a');

describe('dates', () => {
  it('uses the local calendar date', () => {
    expect(today(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
  it('lays out a month from Monday, including leap years', () => {
    const feb = monthGrid({ year: 2028, month: 1 });
    expect(feb.blanks).toBe(1); // 1 Feb 2028 is a Tuesday
    expect(feb.days.length).toBe(29);
  });
  it('moves across year ends', () => {
    expect(addMonths({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(addMonths({ year: 2027, month: 0 }, -1)).toEqual({ year: 2026, month: 11 });
  });
});

describe('habits', () => {
  it('trims names and refuses empty ones', () => {
    expect(one.habits[0].name).toBe('Read');
    expect(addHabit(empty, '   ', '#f472b6')).toBe(empty);
  });
  it('marks and unmarks today and past days, but not future ones', () => {
    const marked = toggleDay(one, 'a', '2026-12-29', '2026-12-30');
    expect(marked.habits[0].days).toEqual(['2026-12-29']);
    expect(toggleDay(marked, 'a', '2026-12-29', '2026-12-30').habits[0].days).toEqual([]);
    expect(toggleDay(one, 'a', '2026-12-31', '2026-12-30')).toBe(one);
  });
  it('round-trips through storage under the app prefix, and ignores bad shapes', () => {
    const m = new Map<string, string>();
    const s = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
    saveHabits(one, s);
    expect([...m.keys()]).toEqual(['huebit:habits']);
    expect(loadHabits(s)).toEqual(one);
    m.set('huebit:habits', JSON.stringify({ v: 1, habits: [{ name: 'x' }] }));
    expect(loadHabits(s).habits).toEqual([]);
  });
});
