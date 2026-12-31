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
});
