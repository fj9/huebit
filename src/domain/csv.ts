import { loggedDays, type HabitData } from './habits';

const cell = (s: string) => (/[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);

/** One row per habit per logged day, oldest first. The value is "yes" or the level's name. */
export function toCsv({ habits }: HabitData): string {
  const rows = habits
    .flatMap((h) =>
      loggedDays(h).map((day) => [day, h.name, h.levels ? (h.levels.find((l) => l.id === h.values![day])?.label ?? '') : 'yes']),
    )
    .sort((a, b) => a[0].localeCompare(b[0]));
  return [['date', 'habit', 'value'], ...rows].map((r) => r.map(cell).join(',') + '\r\n').join('');
}
