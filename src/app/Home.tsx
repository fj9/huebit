import { useEffect, useState } from 'preact/hooks';
import { today as todayKey } from '../domain/dates';
import { addHabit, loadHabits, saveHabits, toggleDay, type HabitData } from '../domain/habits';
import { MonthView } from './MonthView';
import { NewHabit } from './NewHabit';

export function Home() {
  const [data, setData] = useState(loadHabits);
  const [selected, setSelected] = useState<string>();
  const [adding, setAdding] = useState(false);
  const [failed, setFailed] = useState(false);
  const [today, setToday] = useState(() => todayKey());
  const habit = data.habits.find((h) => h.id === selected) ?? data.habits[0];

  // An installed app can stay open past midnight.
  useEffect(() => {
    const refresh = () => setToday(todayKey());
    document.addEventListener('visibilitychange', refresh);
    return () => document.removeEventListener('visibilitychange', refresh);
  }, []);

  function update(next: HabitData) {
    setData(next);
    setFailed(!saveHabits(next));
  }

  return (
    <>
      {failed && <p role="alert">This could not be saved. Your browser may be in private mode, or out of space.</p>}
      {habit && (
        <>
          <div class="habit-list">
            {data.habits.map((h) => (
              <button key={h.id} type="button" aria-pressed={h.id === habit.id} onClick={() => setSelected(h.id)}>
                <span class="dot" style={{ background: h.color }} />
                {h.name}
              </button>
            ))}
            <button type="button" aria-expanded={adding} onClick={() => setAdding(!adding)}>{adding ? 'Cancel' : '+ New habit'}</button>
          </div>
        </>
      )}
      {(adding || !habit) && (
        <NewHabit
          onAdd={(name, color) => {
            const next = addHabit(data, name, color);
            update(next);
            setSelected(next.habits[next.habits.length - 1].id);
            setAdding(false);
          }}
        />
      )}
      {habit && <MonthView habit={habit} today={today} onToggle={(day) => update(toggleDay(data, habit.id, day, todayKey()))} />}
    </>
  );
}
