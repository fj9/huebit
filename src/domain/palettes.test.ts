import { describe, expect, it } from 'vitest';
import { shade } from './color';
import { COLORS } from './habits';
import { PALETTES, themed } from './palettes';

describe('palettes', () => {
  it('has a distinct colour for every slot and distinct shades for levels', () => {
    for (const p of PALETTES) {
      expect(new Set(p.colors).size).toBe(COLORS.length);
      for (const c of p.colors) expect(new Set([0, 1, 2, 3, 4, 5].map((i) => shade(c, i, 6))).size).toBe(6);
    }
  });
  it('swaps by position and leaves other colours alone', () => {
    expect(themed(COLORS[1].value, PALETTES[3].colors)).toBe(PALETTES[3].colors[1]);
    expect(themed('#000000', PALETTES[1].colors)).toBe('#000000');
  });
});
