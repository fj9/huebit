import { describe, expect, it } from 'vitest';
import { bounds, periodTitle, shift } from './period';

describe('periods', () => {
  it('finds the first and last day', () => {
    expect(bounds('month', '2028-02-10')).toEqual({ first: '2028-02-01', last: '2028-02-29' });
    expect(bounds('year', '2026-06-10')).toEqual({ first: '2026-01-01', last: '2026-12-31' });
  });
  it('moves between periods, landing on today where it can', () => {
    expect(shift('month', '2027-01-15', -1, '2026-12-30')).toBe('2026-12-30');
    expect(shift('month', '2026-12-30', -1, '2026-12-30')).toBe('2026-11-01');
    expect(shift('year', '2026-12-30', -1, '2026-12-30')).toBe('2025-01-01');
  });
  it('handles weeks across a year end, and quarters', () => {
    expect(bounds('week', '2027-01-02')).toEqual({ first: '2026-12-28', last: '2027-01-03' });
    expect(shift('week', '2026-12-30', -1, '2026-12-30')).toBe('2026-12-21');
    expect(bounds('quarter', '2026-05-09')).toEqual({ first: '2026-04-01', last: '2026-06-30' });
    expect(shift('quarter', '2026-02-10', -1, '2026-12-30')).toBe('2025-10-01');
    expect(periodTitle('quarter', '2026-05-09')).toBe('Q2 2026');
    expect(periodTitle('week', '2026-12-30')).toBe('28 Dec – 3 Jan 2027');
  });
  it('names them', () => {
    expect(periodTitle('month', '2026-11-05')).toBe('November 2026');
    expect(periodTitle('year', '2026-11-05')).toBe('2026');
  });
});
