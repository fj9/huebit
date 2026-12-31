import { useState } from 'preact/hooks';
import { COLORS } from '../domain/habits';
import { useThemed } from './theme';

export function NewHabit({ onAdd }: { onAdd: (name: string, color: string, graded: boolean) => void }) {
  const themed = useThemed();
  const [name, setName] = useState('');
  const [color, setColor] = useState(COLORS[0].value);
  const [graded, setGraded] = useState(false);
  return (
    <form
      class="new-habit"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd(name, color, graded);
        setName('');
      }}
    >
      <label>
        Habit name
        <input type="text" value={name} maxLength={40} onInput={(e) => setName(e.currentTarget.value)} />
      </label>
      <fieldset>
        <legend>Colour</legend>
        {COLORS.map((c) => (
          <label key={c.value} class="swatch" style={{ background: themed(c.value) }}>
            <input type="radio" name="color" aria-label={c.name} checked={color === c.value} onChange={() => setColor(c.value)} />
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Type</legend>
        <label class="choice">
          <input type="radio" name="type" checked={!graded} onChange={() => setGraded(false)} /> Yes or no
        </label>
        <label class="choice">
          <input type="radio" name="type" checked={graded} onChange={() => setGraded(true)} /> Graded scale
        </label>
      </fieldset>
      <button type="submit" disabled={!name.trim()}>Add habit</button>
    </form>
  );
}
