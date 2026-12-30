import { levelColor, textOn } from '../domain/color';
import type { Habit } from '../domain/habits';
import { longDate } from './Pixel';
import { useThemed } from './theme';

type Props = { habit: Habit; day: string; onPick: (levelId: string | null) => void; onClose: () => void };

export function LevelPicker({ habit, day, onPick, onClose }: Props) {
  const base = useThemed()(habit.color);
  return (
    <div class="sheet" role="dialog" aria-label={`${habit.name}, ${longDate(day)}`} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <p><strong>{habit.name}</strong>, {longDate(day)}</p>
      <div class="row">
        {habit.levels!.map((l) => {
          const color = levelColor(base, habit, l.id);
          return (
            <button key={l.id} type="button" aria-pressed={habit.values?.[day] === l.id} style={{ background: color, color: textOn(color) }} onClick={() => onPick(l.id)}>
              {l.label}
            </button>
          );
        })}
      </div>
      <div class="row">
        <button type="button" onClick={() => onPick(null)}>Clear</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
