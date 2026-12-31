import { fireEvent, render, screen } from '@testing-library/preact';
import { describe, expect, it, vi } from 'vitest';

vi.mock('virtual:pwa-register/preact', () => ({
  useRegisterSW: () => ({ needRefresh: [false, () => {}], updateServiceWorker: () => {} }),
}));

import { App } from './App';

describe('App', () => {
  it('shows the footer with the tip link and About button', () => {
    render(<App />);
    expect(screen.getByText('Made by fj9')).toBeTruthy();
    expect(screen.getByText('Tip me on Ko-fi').getAttribute('rel')).toBe('noopener noreferrer');
    expect(screen.getAllByText('About').length).toBeGreaterThan(0);
  });

  it('opens Settings from the menu and applies a choice', async () => {
    render(<App />);
    fireEvent.click(screen.getByText('Menu'));
    fireEvent.click(await screen.findByRole('button', { name: 'Settings' }));
    fireEvent.click(await screen.findByLabelText('Dark'));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('huebit:settings')).toContain('dark');
    fireEvent.click(screen.getByLabelText('Jewel'));
    expect(localStorage.getItem('huebit:settings')).toContain('jewel');
  });

  it('restores a copy only after confirming, and refuses a bad file', async () => {
    localStorage.clear();
    location.hash = '#/settings';
    render(<App />);
    const input = screen.getByLabelText('Restore from a copy');
    const pick = (text: string) => fireEvent.change(input, { target: { files: [{ text: async () => text }] } });
    pick('nonsense');
    expect(await screen.findByText(/Nothing was changed/)).toBeTruthy();
    pick(JSON.stringify({ 'huebit:habits': JSON.stringify({ v: 1, habits: [{ id: 'a', name: 'Restored', color: '#f472b6', days: [] }] }) }));
    const yes = await screen.findByText('Replace my data');
    expect(localStorage.getItem('huebit:habits')).toBeNull();
    fireEvent.click(yes);
    expect(await screen.findByText('Restored', { selector: '.habit-list button' })).toBeTruthy();
    location.hash = '';
  });

  it('has Help from the menu, and a finished About page', async () => {
    location.hash = '';
    render(<App />);
    fireEvent.click(screen.getByText('Menu'));
    fireEvent.click(await screen.findByRole('button', { name: 'Help' }));
    expect(await screen.findByText(/Clearing browser data/, { selector: 'strong' })).toBeTruthy();
    fireEvent.click(screen.getAllByRole('button', { name: 'About' })[0]);
    expect((await screen.findByText('About Huebit')).closest('.about')!.textContent).not.toMatch(/\[|\]/);
    location.hash = '';
  });
});
