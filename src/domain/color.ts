import type { Habit } from './habits';

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (c: number[]) => `#${c.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;

/** Mix a colour with white. amount 1 is the colour itself. */
export const tint = (hex: string, amount: number) => toHex(channels(hex).map((c) => 255 - (255 - c) * amount));

/** Black or white text, whichever reads better on the colour. */
export function textOn(hex: string): string {
  const [r, g, b] = channels(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#111111' : '#ffffff';
}

/** The shade for step i of n: palest first, the colour itself last. */
export const shade = (hex: string, i: number, n: number) => tint(hex, 0.3 + (0.7 * i) / Math.max(1, n - 1));

export const levelColor = (base: string, habit: Habit, levelId: string): string => {
  const levels = habit.levels ?? [];
  const i = levels.findIndex((l) => l.id === levelId);
  return levels[i]?.color ?? shade(base, i, levels.length);
};

/** How a day looks, or undefined if nothing is logged. base is the habit's colour as shown. */
export function paint(habit: Habit, day: string, base = habit.color): { color: string; label?: string } | undefined {
  if (!habit.levels) return habit.days.includes(day) ? { color: base } : undefined;
  const level = habit.levels.find((l) => l.id === habit.values?.[day]);
  return level ? { color: levelColor(base, habit, level.id), label: level.label } : undefined;
}
