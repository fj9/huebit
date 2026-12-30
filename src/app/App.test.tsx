import { render, screen } from '@testing-library/preact';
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
});
