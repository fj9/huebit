import { describe, expect, it } from 'vitest';
import { exportAll, importAll, load, save } from './storage';

function fake(): Storage {
  const m = new Map<string, string>();
  return {
    get length() { return m.size; },
    key: (i) => [...m.keys()][i] ?? null,
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
    removeItem: (k) => void m.delete(k),
    clear: () => m.clear(),
  };
}
const isThing = (x: unknown): x is { v: number; n: number } => typeof (x as any)?.n === 'number';

describe('storage', () => {
  it('round-trips a record', () => {
    const s = fake();
    save('thing', { v: 1, n: 5 }, s);
    expect(load('thing', 1, { v: 1, n: 0 }, isThing, s).n).toBe(5);
  });
  it('falls back on a wrong version, bad shape or bad JSON', () => {
    const s = fake();
    const fb = { v: 1, n: 0 };
    s.setItem('huebit:thing', JSON.stringify({ v: 2, n: 5 }));
    expect(load('thing', 1, fb, isThing, s)).toBe(fb);
    s.setItem('huebit:thing', JSON.stringify({ v: 1, n: 'x' }));
    expect(load('thing', 1, fb, isThing, s)).toBe(fb);
    s.setItem('huebit:thing', '{nope');
    expect(load('thing', 1, fb, isThing, s)).toBe(fb);
  });
  it('does not throw when storage fails', () => {
    const broken = { setItem() { throw new Error('private'); } };
    expect(save('thing', { v: 1 }, broken)).toBe(false);
  });
  it('exports and restores only this app\'s keys', () => {
    const a = fake();
    save('thing', { v: 1, n: 1 }, a);
    a.setItem('other:x', '1');
    const text = exportAll(a);
    expect(text).not.toContain('other:x');
    const b = fake();
    expect(importAll(text, b)).toBe(1);
    expect(b.getItem('huebit:thing')).not.toBeNull();
  });
});
