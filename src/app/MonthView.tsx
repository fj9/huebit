import { useState } from 'preact/hooks';
import { addMonths, monthGrid, monthOf, type Month } from '../domain/dates';
import type { Habit } from '../domain/habits';
import { Pixel } from './Pixel';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const title = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });
export const monthTitle = ({ year, month }: Month) => title.format(new Date(year, month, 1));

type Props = { habit: Habit; today: string; onDay: (day: string) => void };

export function MonthGrid({ shown, habit, today, onDay }: Props & { shown: Month }) {
  const { blanks, days } = monthGrid(shown);
  return (
    <div class="month-grid">
      {WEEKDAYS.map((d) => <span key={d} class="weekday" aria-hidden="true">{d}</span>)}
      {Array.from({ length: blanks }, (_, i) => <span key={`blank${i}`} />)}
      {days.map((day) => <Pixel key={day} habit={habit} day={day} today={today} onDay={onDay} />)}
    </div>
  );
}

export function MonthView(props: Props) {
  const [shown, setShown] = useState(() => monthOf());
  const { days } = monthGrid(shown);
  return (
    <section aria-label={`${props.habit.name}, month view`}>
      <div class="month-nav">
        <button type="button" aria-label="Previous month" onClick={() => setShown(addMonths(shown, -1))}>‹</button>
        <h2 aria-live="polite">{monthTitle(shown)}</h2>
        <button type="button" aria-label="Next month" disabled={days[days.length - 1] >= props.today} onClick={() => setShown(addMonths(shown, 1))}>›</button>
      </div>
      <MonthGrid shown={shown} {...props} />
    </section>
  );
}
