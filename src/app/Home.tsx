import { useEffect, useState } from 'preact/hooks';
import { today as todayKey } from '../domain/dates';
import { addHabit, deleteHabit, loadHabits, renameHabit, saveHabits, setLevels, setValue, toggleDay, type HabitData } from '../domain/habits';
import { LevelPicker } from './LevelPicker';
import { ManageHabit } from './ManageHabit';
import { HabitPeriod } from './HabitPeriod';
import { NewHabit } from './NewHabit';
import { PeriodNav, type Period } from './PeriodNav';

export function Home() {
  const [data, setData] = useState(loadHabits);
  const [selected, setSelected] = useState<string>();
  const [adding, setAdding] = useState(false);
  const [managing, setManaging] = useState(false);
  const [picking, setPicking] = useState<string>();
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

  function logDay(day: string) {
    if (habit.levels) setPicking(day);
    else update(toggleDay(data, habit.id, day, todayKey()));
  }

  return (
    <>
      {failed && <p role="alert">This could not be saved. Your browser may be in private mode, or out of space.</p>}
      {habit && (
        <>
          <div class="habit-list">
            {data.habits.map((h) => (
              <button key={h.id} type="button" aria-pressed={h.id === habit.id} onClick={() => {
                setSelected(h.id);
                setPicking(undefined);
              }}>
                <span class="dot" style={{ background: h.color }} />
                {h.name}
              </button>
            ))}
            <button type="button" aria-expanded={adding} onClick={() => setAdding(!adding)}>{adding ? 'Cancel' : '+ New habit'}</button>
            <button type="button" aria-expanded={managing} onClick={() => setManaging(!managing)}>{managing ? 'Done' : 'Edit habit'}</button>
          </div>
        </>
      )}
      {habit && managing && (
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
      {habit && (
        <section aria-label={habit.name}>
          <PeriodNav period={period} today={today} onChange={setPeriod} />
          <HabitPeriod habit={habit} period={period} today={today} onDay={logDay} onChange={setPeriod} />
        </section>
      )}
      {habit?.levels && picking && (
        <LevelPicker
          habit={habit}
          day={picking}
          onClose={() => setPicking(undefined)}
          onPick={(level) => {
            update(setValue(data, habit.id, picking, level, todayKey()));
            setPicking(undefined);
          }}
        />
      )}
    </>
  );
}
