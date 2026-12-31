import type { Habit } from '../domain/habits';
import { parts, periodTitle, quarterMonths, weekDays } from '../domain/period';
import { MonthCircle, YearCircle } from './Circle';
import { MonthGrid } from './MonthGrid';
import type { Period } from './PeriodNav';
import { Pixel } from './Pixel';
import { YearGrid } from './YearGrid';

type Props = { habit: Habit; period: Period; today: string; onDay: (day: string) => void; onChange: (period: Period) => void };

/** One habit's pixels for the chosen period. */
export function HabitPeriod({ habit, period, today, onDay, onChange }: Props) {
  const { year, month } = parts(period.anchor);
  if (period.view === 'year') {
    const Year = period.circle ? YearCircle : YearGrid;
    return <Year year={year} habit={habit} today={today} onMonth={(anchor) => onChange({ ...period, view: 'month', anchor })} />;
  }
  if (period.view === 'week') {
    return (
      <div class="month-grid">
        {weekDays(period.anchor).map((day, i) => (
          <div key={day} class="week-day">
            <span class="weekday" aria-hidden="true">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
            <Pixel habit={habit} day={day} today={today} onDay={onDay} />
          </div>
        ))}
      </div>
    );
  }
  if (period.view === 'quarter') {
    return (
      <>
        {quarterMonths(period.anchor).map((m) => (
          <div key={m.month}>
            <h3 class="quarter-month">{periodTitle('month', `${m.year}-${String(m.month + 1).padStart(2, '0')}-01`)}</h3>
            <MonthGrid shown={m} habit={habit} today={today} onDay={onDay} />
          </div>
        ))}
      </>
    );
  }
  const Month = period.circle ? MonthCircle : MonthGrid;
  return <Month shown={{ year, month }} habit={habit} today={today} onDay={onDay} />;
}
