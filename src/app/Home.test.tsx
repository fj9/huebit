import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Home } from './Home';

const button = (name: string) => screen.getByRole('button', { name }) as HTMLButtonElement;

describe('Home', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 15, 12));
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('creates a habit, logs a past day and keeps it after a reload', async () => {
    render(<Home />);
    fireEvent.input(screen.getByLabelText('Habit name'), { target: { value: 'Read' } });
    fireEvent.click(await screen.findByText('Add habit'));
    fireEvent.click(await screen.findByRole('button', { name: '14 December 2026' }));
    expect(button('16 December 2026').disabled).toBe(true);
    cleanup();
    render(<Home />);
    expect(button('14 December 2026').getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(button('Previous month'));
    expect(await screen.findByText('November 2026')).toBeTruthy();
  });
});
