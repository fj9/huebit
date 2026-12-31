import { Fragment } from 'preact';
import { daySlot, point, ringSlice } from '../domain/arc';
import { paint } from '../domain/color';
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
  const letters = Array.from(habit.name);
  // Only so much fits in the gap; every segment still reads out the full name.
  const ringLabel = letters.length > 11 ? `${letters.slice(0, 10).join('')}…` : habit.name;
  return (
    <svg class="circle" viewBox="-150 -150 300 300" role="group" aria-label="Circular month">
      <text class="ring-label" x={0} y={-96} aria-hidden="true">{ringLabel}</text>
      {days.map((day, i) => {
        const painted = paint(habit, day, base);
        const [a, b] = daySlot(i);
        const [x, y] = point(141, (a + b) / 2);
        const state = painted ? painted.label ?? 'done' : day > today ? 'future' : 'not logged';
        const label = `${longDate(day)}, ${habit.name}, ${state}`;
        return (
          <Fragment key={day}>
            <g class={`wedge${day === today ? ' today' : ''}`} aria-pressed={!!painted} aria-current={day === today ? 'date' : undefined} {...asButton(label, day > today, () => onDay(day))}>
              <path d={ringSlice(62, 130, a, b)} style={painted && { fill: painted.color }} />
            </g>
            {/* Outside the button, so a future day's number is not faded with its segment. */}
            <text class="date" x={x} y={y} aria-hidden="true">{i + 1}</text>
          </Fragment>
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
