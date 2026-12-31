import { useState } from 'preact/hooks';
import { backupText, parseBackup, restore, type Backup } from '../domain/backup';
import { toCsv } from '../domain/csv';
import { today } from '../domain/dates';
import { loadHabits } from '../domain/habits';
import { saveFile } from './saveFile';

const count = (n: number) => `${n} ${n === 1 ? 'habit' : 'habits'}`;

export function DataSettings({ onRestored }: { onRestored: () => void }) {
  const [pending, setPending] = useState<Backup>();
  const [message, setMessage] = useState('');

  async function choose(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = ''; // so the same file can be chosen again
    if (!file) return;
    const backup = parseBackup(await file.text().catch(() => ''));
    setPending(backup ?? undefined);
    setMessage(backup ? '' : 'That file is not a Huebit copy, or it is damaged. Nothing was changed.');
  }

  function confirm() {
    const ok = restore(pending!);
    setPending(undefined);
    setMessage(ok ? 'Restored.' : 'This could not be saved, so nothing was changed.');
    if (ok) onRestored();
  }

  return (
    <fieldset class="data">
      <legend>Your data</legend>
      <p>Everything is stored on this device only. Clearing browser data deletes it, so save a copy now and then.</p>
      <button type="button" onClick={() => saveFile(`huebit-copy-${today()}.json`, backupText(), 'application/json')}>Save a copy</button>
      {/* The BOM makes spreadsheets read accented names correctly. */}
      <button type="button" onClick={() => saveFile(`huebit-${today()}.csv`, `\uFEFF${toCsv(loadHabits())}`, 'text/csv')}>Export CSV</button>
      <label>
        Restore from a copy
        <input type="file" accept=".json,application/json" onChange={(e) => choose(e.currentTarget)} />
      </label>
      {pending && (
        <div role="alertdialog" aria-label="Confirm restore">
          <p>
            {pending.habits
              ? `This will replace your ${count(loadHabits().habits.length)} and all their logged days with the ${count(pending.habits.habits.length)} in the file.`
              : 'This will replace your settings with the ones in the file. Your habits are kept.'}
            {pending.habits && pending.entries.length > 1 ? ' Your settings will be replaced too.' : ''}
          </p>
          <button type="button" class="danger" onClick={confirm}>Replace my data</button>
          <button type="button" onClick={() => setPending(undefined)}>Cancel</button>
        </div>
      )}
      {message && <p role="status">{message}</p>}
    </fieldset>
  );
}
