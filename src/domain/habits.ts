import { load, save } from './storage';

/** A step on a graded habit's scale. Without its own colour it is a shade of the habit's colour. */
export type Level = { id: string; label: string; color?: string };
export type Habit = {
  id: string;
  name: string;
  color: string;
  days: string[]; // logged days of a yes/no habit
  levels?: Level[]; // present on graded habits only
  values?: Record<string, string>; // graded: day -> level id
};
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

export const MAX_LEVELS = 6;
export const defaultLevels = (): Level[] =>
  ['Low', 'Medium', 'High', 'Very high'].map((label, i) => ({ id: `l${i + 1}`, label }));

const isLevel = (x: any): x is Level =>
  typeof x?.id === 'string' && typeof x.label === 'string' && (x.color === undefined || typeof x.color === 'string');

const isHabit = (x: any): x is Habit =>
  typeof x?.id === 'string' &&
  typeof x.name === 'string' &&
  typeof x.color === 'string' &&
  Array.isArray(x.days) &&
  x.days.every((d: unknown) => typeof d === 'string') &&
  (x.levels === undefined || (Array.isArray(x.levels) && x.levels.every(isLevel))) &&
  (x.values === undefined ||
    (typeof x.values === 'object' && x.values !== null && Object.values(x.values).every((v) => typeof v === 'string')));

export const isHabitData = (x: any): x is HabitData => Array.isArray(x?.habits) && x.habits.every(isHabit);

export const loadHabits = (storage?: Pick<Storage, 'getItem'>): HabitData =>
  load('habits', 1, { v: 1, habits: [] }, isHabitData, storage);

export const saveHabits = (data: HabitData, storage?: Pick<Storage, 'setItem'>): boolean => save('habits', data, storage);

export function addHabit(data: HabitData, name: string, color: string, id = Date.now().toString(36), graded = false): HabitData {
  const trimmed = name.trim();
  if (!trimmed) return data;
  const habit: Habit = { id, name: trimmed, color, days: [], ...(graded ? { levels: defaultLevels(), values: {} } : {}) };
  return { ...data, habits: [...data.habits, habit] };
}

const change = (data: HabitData, id: string, fn: (h: Habit) => Habit): HabitData => ({
  ...data,
  habits: data.habits.map((h) => (h.id === id ? fn(h) : h)),
});

export function renameHabit(data: HabitData, id: string, name: string): HabitData {
  const trimmed = name.trim();
  return trimmed ? change(data, id, (h) => ({ ...h, name: trimmed })) : data;
}

export const deleteHabit = (data: HabitData, id: string): HabitData => ({ ...data, habits: data.habits.filter((h) => h.id !== id) });

/** Mark or unmark a day. Future days are left alone. */
export function toggleDay(data: HabitData, id: string, day: string, today: string): HabitData {
  if (day > today) return data;
  return change(data, id, (h) => ({
    ...h,
    days: h.days.includes(day) ? h.days.filter((d) => d !== day) : [...h.days, day].sort(),
  }));
}

/** Set or (with null) clear a graded day. Future days are left alone. */
export function setValue(data: HabitData, id: string, day: string, levelId: string | null, today: string): HabitData {
  if (day > today) return data;
  return change(data, id, (h) => {
    const values = { ...h.values };
    if (levelId === null) delete values[day];
    else if (h.levels?.some((l) => l.id === levelId)) values[day] = levelId;
    return { ...h, values };
  });
}

/** Replace a graded habit's scale. Days logged at a removed level are cleared. */
export function setLevels(data: HabitData, id: string, levels: Level[]): HabitData {
  if (levels.length < 2 || levels.length > MAX_LEVELS || levels.some((l) => !l.label.trim())) return data;
  const kept = new Set(levels.map((l) => l.id));
  return change(data, id, (h) => ({
    ...h,
    levels: levels.map((l) => ({ ...l, label: l.label.trim() })),
    values: Object.fromEntries(Object.entries(h.values ?? {}).filter(([, v]) => kept.has(v))),
  }));
}

/** Logged days, oldest first, for either kind of habit. */
export const loggedDays = (h: Habit): string[] => (h.levels ? Object.keys(h.values ?? {}).sort() : h.days);
