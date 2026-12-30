import { paint } from '../domain/color';
import { monthGrid } from '../domain/dates';
import { loggedDays, type Habit } from '../domain/habits';
import { periodTitle } from '../domain/period';
import { useThemed } from './theme';

type Props = { year: number; habit: Habit; today: string; onMonth: (firstDay: string) => void };

// The journal template: months across, days 1-31 down. The pixels are too small to tap
// one by one, so each month's column is a single button that opens that month.
export function YearGrid({ year, habit, today, onMonth }: Props) {
  const logged = loggedDays(habit);
  const base = useThemed()(habit.color);
  return (
    <div class="year-grid">
      <div class="year-days" aria-hidden="true">
        <span />
        {Array.from({ length: 31 }, (_, i) => <span key={i}>{i + 1}</span>)}
      </div>
      {Array.from({ length: 12 }, (_, month) => {
        const { days } = monthGrid({ year, month });
        const count = logged.filter((d) => d.startsWith(days[0].slice(0, 8))).length;
        const name = periodTitle('month', days[0]);
        return (
          <button
            key={month}
            type="button"
            class="year-month"
            aria-label={`Open ${name}, ${count} ${count === 1 ? 'day' : 'days'} logged`}
            disabled={days[0] > today}
            onClick={() => onMonth(days[0])}
          >
            <span aria-hidden="true">{name[0]}</span>
            {days.map((day) => {
              const painted = paint(habit, day, base);
              return <i key={day} data-day={day} class={day === today ? 'today' : undefined} style={painted && { background: painted.color }} />;
            })}
          </button>
        );
      })}
    </div>
  );
}
