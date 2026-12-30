import { APP_ID } from '../app/config';
import { isHabitData, type HabitData } from './habits';
import { isSettings } from './settings';
import { exportAll } from './storage';

export const backupText = (storage: Storage = globalThis.localStorage) => exportAll(storage);

const HABITS = `${APP_ID}:habits`;
const SETTINGS = `${APP_ID}:settings`;

export type Backup = { entries: [string, string][]; habits?: HabitData };

/** Check a "Save a copy" file completely before anything is written. null means it is not usable. */
export function parseBackup(text: string): Backup | null {
  try {
    const data = JSON.parse(text);
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return null;
    const entries = Object.entries(data) as [string, string][];
    if (!entries.length) return null;
    let habits: HabitData | undefined;
    for (const [key, raw] of entries) {
      if ((key !== HABITS && key !== SETTINGS) || typeof raw !== 'string') return null;
      const value = JSON.parse(raw);
      if (value?.v !== 1) return null;
      if (key === HABITS) {
        if (!isHabitData(value)) return null;
        habits = value;
      } else if (!isSettings(value)) return null;
    }
    return { entries, habits };
  } catch {
    return null;
  }
}

/** Write a checked backup. If any write fails, the previous data is put back. */
export function restore(backup: Backup, storage: Storage = globalThis.localStorage): boolean {
  let before: [string, string | null][] = [];
  try {
    before = backup.entries.map(([key]) => [key, storage.getItem(key)]);
    for (const [key, value] of backup.entries) storage.setItem(key, value);
    return true;
  } catch {
    for (const [key, value] of before) {
      try {
        if (value === null) storage.removeItem(key);
        else storage.setItem(key, value);
      } catch {
        /* nothing more we can do */
      }
    }
    return false;
  }
}
