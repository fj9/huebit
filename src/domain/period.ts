// A period is a view plus an anchor day somewhere inside it.
import { dayKey, monthGrid } from './dates';

export type View = 'week' | 'month' | 'quarter' | 'year';
export const VIEWS: { id: View; label: string }[] = [
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
  { id: 'quarter', label: 'Quarter' },
  { id: 'year', label: 'Year' },
];

export const parts = (day: string) => {
  const [y, m, d] = day.split('-').map(Number);
  return { year: y, month: m - 1, date: d };
};

const key = (d: Date) => dayKey(d.getFullYear(), d.getMonth(), d.getDate());

/** The seven days, Monday first, of the week containing a day. */
export function weekDays(anchor: string): string[] {
  const { year, month, date } = parts(anchor);
  const monday = date - ((new Date(year, month, date).getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => key(new Date(year, month, monday + i)));
}

/** The three months of the quarter containing a day. */
export function quarterMonths(anchor: string): { year: number; month: number }[] {
  const { year, month } = parts(anchor);
  const start = month - (month % 3);
  return [0, 1, 2].map((i) => ({ year, month: start + i }));
}

export function bounds(view: View, anchor: string): { first: string; last: string } {
  const { year, month } = parts(anchor);
  if (view === 'year') return { first: dayKey(year, 0, 1), last: dayKey(year, 11, 31) };
  if (view === 'week') {
    const days = weekDays(anchor);
    return { first: days[0], last: days[6] };
  }
  if (view === 'quarter') {
    const [first, , last] = quarterMonths(anchor);
    return { first: monthGrid(first).days[0], last: monthGrid(last).days.at(-1)! };
  }
  const { days } = monthGrid({ year, month });
  return { first: days[0], last: days[days.length - 1] };
}

/** The anchor n periods away: today if that period contains it, otherwise the period's first day. */
export function shift(view: View, anchor: string, n: number, today: string): string {
  const { year, month, date } = parts(anchor);
  const start = parts(bounds(view, anchor).first);
  const d =
    view === 'week' ? new Date(year, month, date + 7 * n)
    : view === 'year' ? new Date(year + n, 0, 1)
    : new Date(start.year, start.month + n * (view === 'quarter' ? 3 : 1), 1);
  const next = bounds(view, key(d)).first;
  const { first, last } = bounds(view, next);
  return first <= today && today <= last ? today : first;
}

const shortDay = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const monthName = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

export function periodTitle(view: View, anchor: string): string {
  const { year, month } = parts(anchor);
  if (view === 'week') {
    const days = weekDays(anchor).map((d) => new Date(`${d}T00:00`));
    return `${shortDay.format(days[0])} – ${shortDay.format(days[6])} ${days[6].getFullYear()}`;
  }
  if (view === 'quarter') return `Q${Math.floor(month / 3) + 1} ${year}`;
  return view === 'year' ? String(year) : monthName.format(new Date(year, month, 1));
}
