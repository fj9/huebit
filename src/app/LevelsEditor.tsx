import { useState } from 'preact/hooks';
import { shade } from '../domain/color';
import { MAX_LEVELS, type Habit, type Level } from '../domain/habits';
import { useThemed } from './theme';

export function LevelsEditor({ habit, onSave }: { habit: Habit; onSave: (levels: Level[]) => void }) {
  const base = useThemed()(habit.color);
  const [levels, setLevels] = useState(habit.levels!);
  const edit = (id: string, patch: Partial<Level>) => setLevels(levels.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  const lost = Object.values(habit.values ?? {}).filter((v) => !levels.some((l) => l.id === v)).length;
  const valid = levels.every((l) => l.label.trim());
  return (
    <form
      class="levels"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) onSave(levels);
      }}
    >
      <h3>Levels, lowest first</h3>
      {levels.map((l, i) => (
        <div class="row" key={l.id}>
          <input type="text" aria-label={`Level ${i + 1} name`} value={l.label} maxLength={20} onInput={(e) => edit(l.id, { label: e.currentTarget.value })} />
          <input type="color" aria-label={`Level ${i + 1} colour`} value={l.color ?? shade(base, i, levels.length)} onInput={(e) => edit(l.id, { color: e.currentTarget.value })} />
          <button type="button" aria-label={`Remove level ${i + 1}`} disabled={levels.length <= 2} onClick={() => setLevels(levels.filter((x) => x.id !== l.id))}>×</button>
        </div>
      ))}
      <button type="button" disabled={levels.length >= MAX_LEVELS} onClick={() => setLevels([...levels, { id: Date.now().toString(36), label: '' }])}>Add level</button>
      {lost > 0 && <p role="alert">Saving will clear {lost} logged {lost === 1 ? 'day' : 'days'} at removed levels.</p>}
      <button type="submit" disabled={!valid}>Save levels</button>
    </form>
  );
}
