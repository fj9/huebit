import { useState } from 'preact/hooks';
import { addMonths, monthGrid, monthOf } from '../domain/dates';
import type { Habit } from '../domain/habits';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const title = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });
const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const asDate = (day: string) => new Date(`${day}T00:00`);

export function MonthView({ habit, today, onToggle }: { habit: Habit; today: string; onToggle: (day: string) => void }) {
  const [shown, setShown] = useState(() => monthOf());
  const { blanks, days } = monthGrid(shown);
  return (
    <section aria-label={`${habit.name}, month view`}>
      <div class="month-nav">
        <button type="button" aria-label="Previous month" onClick={() => setShown(addMonths(shown, -1))}>‹</button>
        <h2 aria-live="polite">{title.format(new Date(shown.year, shown.month, 1))}</h2>
        <button type="button" aria-label="Next month" disabled={days[days.length - 1] >= today} onClick={() => setShown(addMonths(shown, 1))}>›</button>
      </div>
      <div class="month-grid">
        {WEEKDAYS.map((d) => <span key={d} class="weekday" aria-hidden="true">{d}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`blank${i}`} />)}
        {days.map((day) => {
          const done = habit.days.includes(day);
          return (
            <button
              key={day}
              type="button"
              class={`pixel${done ? ' done' : ''}${day === today ? ' today' : ''}`}
              style={done ? { background: habit.color } : undefined}
              aria-label={full.format(asDate(day))}
              aria-pressed={done}
              disabled={day > today}
              onClick={() => onToggle(day)}
            >
              {Number(day.slice(8))}
            </button>
          );
        })}
      </div>
    </section>
  );
}
