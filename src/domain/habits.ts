import { load, save } from './storage';

export type Habit = { id: string; name: string; color: string; days: string[] };
export type HabitData = { v: 1; habits: Habit[] };

// All light enough for dark text on top.
export const COLORS = [
  { name: 'Pink', value: '#f472b6' },
  { name: 'Orange', value: '#fb923c' },
  { name: 'Yellow', value: '#facc15' },
  { name: 'Green', value: '#4ade80' },
  { name: 'Teal', value: '#2dd4bf' },
  { name: 'Blue', value: '#60a5fa' },
  { name: 'Purple', value: '#a78bfa' },
];

const isHabit = (x: any): x is Habit =>
  typeof x?.id === 'string' &&
  typeof x.name === 'string' &&
  typeof x.color === 'string' &&
  Array.isArray(x.days) &&
  x.days.every((d: unknown) => typeof d === 'string');

const isHabitData = (x: any): x is HabitData => Array.isArray(x?.habits) && x.habits.every(isHabit);

export const loadHabits = (storage?: Pick<Storage, 'getItem'>): HabitData =>
  load('habits', 1, { v: 1, habits: [] }, isHabitData, storage);

export const saveHabits = (data: HabitData, storage?: Pick<Storage, 'setItem'>): boolean => save('habits', data, storage);

export function addHabit(data: HabitData, name: string, color: string, id = Date.now().toString(36)): HabitData {
  const trimmed = name.trim();
  if (!trimmed) return data;
  return { ...data, habits: [...data.habits, { id, name: trimmed, color, days: [] }] };
}

export function renameHabit(data: HabitData, id: string, name: string): HabitData {
  const trimmed = name.trim();
  if (!trimmed) return data;
  return { ...data, habits: data.habits.map((h) => (h.id === id ? { ...h, name: trimmed } : h)) };
}

export const deleteHabit = (data: HabitData, id: string): HabitData => ({ ...data, habits: data.habits.filter((h) => h.id !== id) });

/** Mark or unmark a day. Future days are left alone. */
export function toggleDay(data: HabitData, id: string, day: string, today: string): HabitData {
  if (day > today) return data;
  return {
    ...data,
    habits: data.habits.map((h) =>
      h.id !== id ? h : { ...h, days: h.days.includes(day) ? h.days.filter((d) => d !== day) : [...h.days, day].sort() },
    ),
  };
}
