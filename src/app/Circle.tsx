import { point, ringSlice } from '../domain/arc';
import { paint, textOn } from '../domain/color';
import { monthGrid, type Month } from '../domain/dates';
import { loggedDays, type Habit } from '../domain/habits';
import { periodTitle } from '../domain/period';
import { longDate } from './Pixel';
import { useThemed } from './theme';

// Lets an SVG shape act as a button, for touch and keyboard.
const asButton = (label: string, disabled: boolean, act: () => void) => ({
  role: 'button' as const,
  tabIndex: disabled ? -1 : 0,
  'aria-label': label,
  'aria-disabled': disabled,
  onClick: () => !disabled && act(),
  onKeyDown: (e: KeyboardEvent) => {
    if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      act();
    }
  },
});

type MonthProps = { shown: Month; habit: Habit; today: string; onDay: (day: string) => void };

export function MonthCircle({ shown, habit, today, onDay }: MonthProps) {
  const { days } = monthGrid(shown);
  const base = useThemed()(habit.color);
  return (
    <svg class="circle" viewBox="-150 -150 300 300" role="group" aria-label="Circular month">
      {days.map((day, i) => {
        const painted = paint(habit, day, base);
        const [x, y] = point(128, (i + 0.5) / days.length);
        const label = painted?.label ? `${longDate(day)}, ${painted.label}` : longDate(day);
        return (
          <g key={day} class={`wedge${day === today ? ' today' : ''}`} aria-pressed={!!painted} {...asButton(label, day > today, () => onDay(day))}>
            <path d={ringSlice(62, 148, i / days.length, (i + 1) / days.length)} style={painted && { fill: painted.color }} />
            <text x={x} y={y} style={painted && { fill: textOn(painted.color) }}>{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

type YearProps = { year: number; habit: Habit; today: string; onMonth: (firstDay: string) => void };

/** Twelve slices, one per month, with day 1 at the centre. Tap a slice to open the month. */
export function YearCircle({ year, habit, today, onMonth }: YearProps) {
  const logged = loggedDays(habit);
  const base = useThemed()(habit.color);
  const inner = 40;
  const ring = (148 - inner) / 31;
  return (
    <svg class="circle" viewBox="-150 -150 300 300" role="group" aria-label="Circular year">
      {Array.from({ length: 12 }, (_, month) => {
        const { days } = monthGrid({ year, month });
        const name = periodTitle('month', days[0]);
        const count = logged.filter((d) => d.startsWith(days[0].slice(0, 8))).length;
        const [x, y] = point(inner - 9, (month + 0.5) / 12);
        const label = `Open ${name}, ${count} ${count === 1 ? 'day' : 'days'} logged`;
        return (
          <g key={month} class="sector" {...asButton(label, days[0] > today, () => onMonth(days[0]))}>
            <text x={x} y={y}>{name[0]}</text>
            {days.map((day, i) => {
              const painted = paint(habit, day, base);
              return (
                <path
                  key={day}
                  class={day === today ? 'today' : undefined}
                  d={ringSlice(inner + i * ring, inner + (i + 1) * ring, month / 12 + 0.002, (month + 1) / 12 - 0.002)}
                  style={painted && { fill: painted.color }}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
