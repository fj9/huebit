import { useEffect, useState } from 'preact/hooks';
import { today as todayKey } from '../domain/dates';
import { addHabit, deleteHabit, loadHabits, renameHabit, saveHabits, setLevels, setValue, toggleDay, type Habit, type HabitData } from '../domain/habits';
import { LevelPicker } from './LevelPicker';
import { ManageHabit } from './ManageHabit';
import { HabitPeriod } from './HabitPeriod';
import { NewHabit } from './NewHabit';
import { PeriodNav, type Period } from './PeriodNav';
import { useThemed } from './theme';

export function Home() {
  const themed = useThemed();
  const [data, setData] = useState(loadHabits);
  const [selected, setSelected] = useState<string>();
  const [adding, setAdding] = useState(false);
  const [managing, setManaging] = useState(false);
  const [picking, setPicking] = useState<{ id: string; day: string }>();
  const [compare, setCompare] = useState(false);
  const [hidden, setHidden] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const [today, setToday] = useState(() => todayKey());
  const [period, setPeriod] = useState<Period>(() => ({ view: 'month', anchor: todayKey() }));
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

  const comparing = compare && data.habits.length > 1;
  const shown = comparing ? data.habits.filter((h) => !hidden.includes(h.id)) : habit ? [habit] : [];
  const picked = data.habits.find((h) => h.id === picking?.id);

  function logDay(target: Habit, day: string) {
    if (target.levels) setPicking({ id: target.id, day });
    else update(toggleDay(data, target.id, day, todayKey()));
  }

  return (
    <>
      {failed && <p role="alert">This could not be saved. Your browser may be in private mode, or out of space.</p>}
      {data.habits.length > 1 && (
        <div class="row views" role="group" aria-label="Habits shown">
          <button type="button" aria-pressed={!comparing} onClick={() => setCompare(false)}>One habit</button>
          <button
            type="button"
            aria-pressed={comparing}
            onClick={() => {
              setCompare(true);
              setAdding(false);
              setManaging(false);
              setPicking(undefined);
            }}
          >
            Compare
          </button>
        </div>
      )}
      {habit && !comparing && (
        <div class="habit-list">
          {data.habits.map((h) => (
            <button
              key={h.id}
              type="button"
              aria-pressed={h.id === habit.id}
              onClick={() => {
                setSelected(h.id);
                setPicking(undefined);
              }}
            >
              <span class="dot" style={{ background: themed(h.color) }} />
              {h.name}
            </button>
          ))}
          <button type="button" aria-expanded={adding} onClick={() => setAdding(!adding)}>{adding ? 'Cancel' : '+ New habit'}</button>
          <button type="button" aria-expanded={managing} onClick={() => setManaging(!managing)}>{managing ? 'Done' : 'Edit habit'}</button>
        </div>
      )}
      {comparing && (
        <fieldset class="row choose">
          <legend>Habits to show</legend>
          {data.habits.map((h) => (
            <label key={h.id} class="choice">
              <input
                type="checkbox"
                checked={!hidden.includes(h.id)}
                onChange={() => setHidden(hidden.includes(h.id) ? hidden.filter((x) => x !== h.id) : [...hidden, h.id])}
              />
              <span class="dot" style={{ background: themed(h.color) }} />
              {h.name}
            </label>
          ))}
        </fieldset>
      )}
      {habit && managing && !comparing && (
        <ManageHabit
          key={habit.id}
          habit={habit}
          onRename={(name) => {
            update(renameHabit(data, habit.id, name));
            setManaging(false);
          }}
          onLevels={(levels) => {
            update(setLevels(data, habit.id, levels));
            setManaging(false);
          }}
          onDelete={() => {
            update(deleteHabit(data, habit.id));
            setSelected(undefined);
            setManaging(false);
          }}
        />
      )}
      {(adding || !habit) && (
        <NewHabit
          onAdd={(name, color, graded) => {
            const next = addHabit(data, name, color, undefined, graded);
            update(next);
            setSelected(next.habits[next.habits.length - 1].id);
            setAdding(false);
          }}
        />
      )}
      {habit && <PeriodNav period={period} today={today} onChange={setPeriod} />}
      {shown.map((h) => (
        <section key={h.id} aria-label={h.name} class="habit-section">
          {comparing && <h3>{h.name}</h3>}
          <HabitPeriod habit={h} period={period} today={today} onDay={(day) => logDay(h, day)} onChange={setPeriod} />
        </section>
      ))}
      {picked?.levels && picking && (
        <LevelPicker
          habit={picked}
          day={picking.day}
          onClose={() => setPicking(undefined)}
          onPick={(level) => {
            update(setValue(data, picked.id, picking.day, level, todayKey()));
            setPicking(undefined);
          }}
        />
      )}
    </>
  );
}
