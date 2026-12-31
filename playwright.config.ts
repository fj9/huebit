import { defineConfig, devices } from '@playwright/test';

// Browser checks: build the app, serve it, open it in a real browser at phone size.
// Screenshots land in e2e-screenshots/ (not committed; CI uploads them).
export default defineConfig({
  testDir: 'e2e',
  outputDir: 'e2e-results',
  reporter: [['list']],
  fullyParallel: true,
  use: {
    baseURL: 'http://localhost:4173',
    ...devices['iPhone 13'],
    defaultBrowserType: 'chromium', // phone-sized screen and touch, in Chromium (the only browser CI installs)
    // Optional: use an already-installed Chromium instead of the one Playwright downloads.
    launchOptions: {
      ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
      // Only for sandboxed containers that run as root.
      ...(process.env.CHROMIUM_NO_SANDBOX ? { args: ['--no-sandbox'] } : {}),
    },
  },
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
