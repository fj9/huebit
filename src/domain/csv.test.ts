import { describe, expect, it } from 'vitest';
import { toCsv } from './csv';
import { addHabit, setValue, toggleDay } from './habits';

describe('csv', () => {
  it('writes one row per logged day, by date, quoting commas and quotes', () => {
    let d = addHabit({ v: 1, habits: [] }, 'Read, "a lot"', '#f472b6', 'a');
    d = addHabit(d, 'Mood', '#60a5fa', 'm', true);
    d = toggleDay(d, 'a', '2026-12-02', '2026-12-30');
    d = setValue(d, 'm', '2026-12-01', 'l3', '2026-12-30');
    expect(toCsv(d)).toBe('date,habit,value\r\n2026-12-01,Mood,High\r\n2026-12-02,"Read, ""a lot""",yes\r\n');
  });
});
