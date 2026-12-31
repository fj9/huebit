import { cleanup, fireEvent, render, screen, within } from '@testing-library/preact';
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

  it('logs a level on a graded habit', async () => {
    render(<Home />);
    fireEvent.input(screen.getByLabelText('Habit name'), { target: { value: 'Mood' } });
    fireEvent.click(screen.getByLabelText('Graded scale'));
    fireEvent.click(await screen.findByText('Add habit'));
    fireEvent.click(await screen.findByRole('button', { name: '14 December 2026' }));
    fireEvent.click(await screen.findByRole('button', { name: 'High' }));
    expect(await screen.findByRole('button', { name: '14 December 2026, High' })).toBeTruthy();
  });

  it('shows the year and opens a month from it', async () => {
    localStorage.setItem('huebit:habits', JSON.stringify({ v: 1, habits: [{ id: 'a', name: 'Read', color: '#f472b6', days: ['2026-03-02'] }] }));
    render(<Home />);
    fireEvent.click(button('Year'));
    fireEvent.click(await screen.findByRole('button', { name: 'Open March 2026, 1 day logged' }));
    expect((await screen.findByRole('button', { name: '2 March 2026' })).getAttribute('aria-pressed')).toBe('true');
  });

  it('logs a day from the circular month', async () => {
    localStorage.setItem('huebit:habits', JSON.stringify({ v: 1, habits: [{ id: 'a', name: 'Read', color: '#f472b6', days: [] }] }));
    render(<Home />);
    fireEvent.click(button('Circle'));
    await screen.findByRole('group', { name: 'Circular month' });
    fireEvent.click(screen.getByRole('button', { name: '3 December 2026' }));
    await vi.waitFor(() => expect(localStorage.getItem('huebit:habits')).toContain('2026-12-03'));
    fireEvent.click(screen.getByRole('button', { name: '20 December 2026' }));
    expect(localStorage.getItem('huebit:habits')).not.toContain('2026-12-20');
  });

  it('compares chosen habits and logs from their grids', async () => {
    localStorage.setItem('huebit:habits', JSON.stringify({ v: 1, habits: [
      { id: 'a', name: 'Read', color: '#f472b6', days: [] },
      { id: 'b', name: 'Run', color: '#4ade80', days: [] },
    ] }));
    render(<Home />);
    fireEvent.click(button('Compare'));
    const run = await screen.findByRole('region', { name: 'Run' });
    fireEvent.click(within(run).getByRole('button', { name: '3 December 2026' }));
    await vi.waitFor(() => expect(within(run).getByRole('button', { name: '3 December 2026' }).getAttribute('aria-pressed')).toBe('true'));
    expect(within(screen.getByRole('region', { name: 'Read' })).getByRole('button', { name: '3 December 2026' }).getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(screen.getByRole('checkbox', { name: 'Read' }));
    await vi.waitFor(() => expect(screen.queryByRole('region', { name: 'Read' })).toBeNull());
  });

  it('renames a habit, keeping its days, and deletes only after confirming', async () => {
    localStorage.setItem('huebit:habits', JSON.stringify({ v: 1, habits: [{ id: 'a', name: 'Raed', color: '#f472b6', days: ['2026-12-01'] }] }));
    render(<Home />);
    fireEvent.click(button('Edit habit'));
    fireEvent.input(await screen.findByLabelText('Rename habit'), { target: { value: 'Read' } });
    fireEvent.click(await screen.findByText('Save name'));
    expect(await screen.findByRole('button', { name: 'Read' })).toBeTruthy();
    expect(button('1 December 2026').getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(button('Edit habit'));
    fireEvent.click(await screen.findByText('Delete habit'));
    expect(localStorage.getItem('huebit:habits')).toContain('Read');
    fireEvent.click(await screen.findByText('Delete for good'));
    expect(await screen.findByLabelText('Habit name')).toBeTruthy();
    expect(localStorage.getItem('huebit:habits')).not.toContain('Read');
  });
});
