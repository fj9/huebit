import { useState } from 'preact/hooks';
import { COLORS } from '../domain/habits';

export function NewHabit({ onAdd }: { onAdd: (name: string, color: string) => void }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(COLORS[0].value);
  return (
    <form
      class="new-habit"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd(name, color);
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
          <label key={c.value} class="swatch" style={{ background: c.value }}>
            <input type="radio" name="color" aria-label={c.name} checked={color === c.value} onChange={() => setColor(c.value)} />
          </label>
        ))}
      </fieldset>
      <button type="submit" disabled={!name.trim()}>Add habit</button>
    </form>
  );
}
