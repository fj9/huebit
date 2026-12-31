// A period is a view plus an anchor day somewhere inside it.
import { dayKey, monthGrid } from './dates';

export type View = 'month' | 'year';
export const VIEWS: { id: View; label: string }[] = [
  { id: 'month', label: 'Month' },
  { id: 'year', label: 'Year' },
];

export const parts = (day: string) => {
  const [y, m, d] = day.split('-').map(Number);
  return { year: y, month: m - 1, date: d };
};

export function bounds(view: View, anchor: string): { first: string; last: string } {
  const { year, month } = parts(anchor);
  if (view === 'year') return { first: dayKey(year, 0, 1), last: dayKey(year, 11, 31) };
  const { days } = monthGrid({ year, month });
  return { first: days[0], last: days[days.length - 1] };
}

/** The anchor n periods away: today if that period contains it, otherwise the period's first day. */
export function shift(view: View, anchor: string, n: number, today: string): string {
  const { year, month } = parts(anchor);
  const d = view === 'year' ? new Date(year + n, 0, 1) : new Date(year, month + n, 1);
  const next = dayKey(d.getFullYear(), d.getMonth(), d.getDate());
  const { first, last } = bounds(view, next);
  return first <= today && today <= last ? today : first;
}

const monthName = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

export function periodTitle(view: View, anchor: string): string {
  const { year, month } = parts(anchor);
  return view === 'year' ? String(year) : monthName.format(new Date(year, month, 1));
}
