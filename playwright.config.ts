import { defineConfig, devices } from '@playwright/test';

// Tests run against the built site (`npm run build:preview` first, or let webServer do it).
export default defineConfig({
  testDir: 'tests',
  timeout: 30_000,
  fullyParallel: true,
  retries: 1,
  workers: 3,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4330', trace: 'retain-on-failure' },
  webServer: {
    command: 'npx astro preview --port 4330',
    url: 'http://localhost:4330',
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: 'chromium-mobile-360', use: { ...devices['Pixel 5'], viewport: { width: 360, height: 780 } } },
    { name: 'chromium-mobile-390', use: { ...devices['Pixel 5'], viewport: { width: 390, height: 844 } } },
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'firefox-tablet', use: { ...devices['Desktop Firefox'], viewport: { width: 768, height: 1024 } } },
    { name: 'webkit-1024', use: { ...devices['Desktop Safari'], viewport: { width: 1024, height: 768 } } },
  ],
});
