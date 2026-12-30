import { monthGrid, type Month } from '../domain/dates';
import type { Habit } from '../domain/habits';
import { Pixel } from './Pixel';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type Props = { shown: Month; habit: Habit; today: string; onDay: (day: string) => void };

export function MonthGrid({ shown, habit, today, onDay }: Props) {
  const { blanks, days } = monthGrid(shown);
  return (
    <div class="month-grid">
      {WEEKDAYS.map((d) => <span key={d} class="weekday" aria-hidden="true">{d}</span>)}
      {Array.from({ length: blanks }, (_, i) => <span key={`blank${i}`} />)}
      {days.map((day) => <Pixel key={day} habit={habit} day={day} today={today} onDay={onDay} />)}
    </div>
  );
}
