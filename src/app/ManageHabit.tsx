import { useState } from 'preact/hooks';
import { loggedDays, type Habit, type Level } from '../domain/habits';
import { LevelsEditor } from './LevelsEditor';

type Props = { habit: Habit; onRename: (name: string) => void; onLevels: (levels: Level[]) => void; onDelete: () => void };

export function ManageHabit({ habit, onRename, onLevels, onDelete }: Props) {
  const [name, setName] = useState(habit.name);
  const [confirming, setConfirming] = useState(false);
  const count = loggedDays(habit).length;
  return (
    <div class="panel">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) onRename(name);
        }}
      >
        <label>
          Rename habit
          <input type="text" value={name} maxLength={40} onInput={(e) => setName(e.currentTarget.value)} />
        </label>
        <button type="submit" disabled={!name.trim()}>Save name</button>
      </form>
      {habit.levels && <LevelsEditor habit={habit} onSave={onLevels} />}
      {confirming ? (
        <div role="alertdialog" aria-label="Confirm delete">
          <p>Delete “{habit.name}”? Its {count} logged {count === 1 ? 'day' : 'days'} will be lost. This cannot be undone.</p>
          <button type="button" class="danger" onClick={onDelete}>Delete for good</button>
          <button type="button" onClick={() => setConfirming(false)}>Keep it</button>
        </div>
      ) : (
        <button type="button" class="danger" onClick={() => setConfirming(true)}>Delete habit</button>
      )}
    </div>
  );
}
