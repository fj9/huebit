import { describe, expect, it } from 'vitest';
import { daySlot, point, ringSlice } from './arc';

describe('arc', () => {
  it('starts at 12 o clock and goes clockwise', () => {
    expect(point(10, 0)).toEqual([0, -10]);
    expect(point(10, 0.25)).toEqual([10, 0]);
  });
  it('fits 31 days around a gap at the top', () => {
    expect(daySlot(0)[0]).toBeCloseTo(20 / 360);
    expect(daySlot(30)[1]).toBeCloseTo(340 / 360);
    expect(daySlot(1)[0]).toBeCloseTo(daySlot(0)[1]);
  });
  it('draws a slice of a ring', () => {
    expect(ringSlice(5, 10, 0, 0.25)).toBe('M0,-10 A10,10 0 0 1 10,0 L5,0 A5,5 0 0 0 0,-5 Z');
  });
});
