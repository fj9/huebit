// Versioned, shape-checked localStorage. Storage is passed in so tests can fake it.
import { APP_ID } from '../app/config';

export function load<T>(
  name: string,
  version: number,
  fallback: T,
  isValid: (x: unknown) => x is T,
  storage: Pick<Storage, 'getItem'> = globalThis.localStorage,
): T {
  try {
    const raw = storage.getItem(`${APP_ID}:${name}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (parsed?.v !== version || !isValid(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function save<T extends { v: number }>(
  name: string,
  value: T,
  storage: Pick<Storage, 'setItem'> = globalThis.localStorage,
): boolean {
  try {
    storage.setItem(`${APP_ID}:${name}`, JSON.stringify(value));
    return true;
  } catch {
    return false; // private mode or full
  }
}

/** All of this app's data as JSON text, for "Save a copy". */
export function exportAll(storage: Storage = globalThis.localStorage): string {
  const out: Record<string, string | null> = {};
  try {
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k?.startsWith(`${APP_ID}:`)) out[k] = storage.getItem(k);
    }
  } catch {
    /* ignore */
  }
  return JSON.stringify(out, null, 2);
}

/** Restore from "Save a copy" text. Only keys with this app's prefix are written. */
export function importAll(text: string, storage: Storage = globalThis.localStorage): number {
  try {
    const data = JSON.parse(text) as Record<string, unknown>;
    let n = 0;
    for (const [k, v] of Object.entries(data)) {
      if (k.startsWith(`${APP_ID}:`) && typeof v === 'string') {
        storage.setItem(k, v);
        n++;
      }
    }
    return n;
  } catch {
    return 0;
  }
}
