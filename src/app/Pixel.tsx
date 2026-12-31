import { paint, textOn } from '../domain/color';
import type { Habit } from '../domain/habits';
import { useThemed } from './theme';

const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
export const longDate = (day: string) => full.format(new Date(`${day}T00:00`));

type Props = { habit: Habit; day: string; today: string; onDay: (day: string) => void };

/** One day, as a button. */
export function Pixel({ habit, day, today, onDay }: Props) {
  const themed = useThemed();
  const painted = paint(habit, day, themed(habit.color));
  return (
    <button
      type="button"
      class={`pixel${painted ? ' done' : ''}${day === today ? ' today' : ''}`}
      style={painted ? { background: painted.color, color: textOn(painted.color) } : undefined}
      aria-label={painted?.label ? `${longDate(day)}, ${painted.label}` : longDate(day)}
      aria-pressed={!!painted}
      disabled={day > today}
      onClick={() => onDay(day)}
    >
      {Number(day.slice(8))}
    </button>
  );
}
