import type { Habit } from '../domain/habits';
import { parts } from '../domain/period';
import { MonthGrid } from './MonthGrid';
import type { Period } from './PeriodNav';
import { YearGrid } from './YearGrid';

type Props = { habit: Habit; period: Period; today: string; onDay: (day: string) => void; onChange: (period: Period) => void };

/** One habit's pixels for the chosen period. */
export function HabitPeriod({ habit, period, today, onDay, onChange }: Props) {
  const { year, month } = parts(period.anchor);
  if (period.view === 'year') {
    return <YearGrid year={year} habit={habit} today={today} onMonth={(anchor) => onChange({ view: 'month', anchor })} />;
  }
  return <MonthGrid shown={{ year, month }} habit={habit} today={today} onDay={onDay} />;
}
