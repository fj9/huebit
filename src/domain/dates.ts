// Days are local calendar dates as 'YYYY-MM-DD', so they sort and compare as text.
export type Month = { year: number; month: number }; // month is 0-11

const pad = (n: number) => String(n).padStart(2, '0');

export const dayKey = (year: number, month: number, day: number) => `${year}-${pad(month + 1)}-${pad(day)}`;

export const today = (now = new Date()) => dayKey(now.getFullYear(), now.getMonth(), now.getDate());

export const monthOf = (now = new Date()): Month => ({ year: now.getFullYear(), month: now.getMonth() });

export function addMonths({ year, month }: Month, n: number): Month {
  return monthOf(new Date(year, month + n, 1));
}

/** The month's days, and the number of blank cells before the 1st (weeks start on Monday). */
export function monthGrid({ year, month }: Month): { blanks: number; days: string[] } {
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  return { blanks, days: Array.from({ length: count }, (_, i) => dayKey(year, month, i + 1)) };
}
