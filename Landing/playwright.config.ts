import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.FIC_BASE_URL ?? 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',
  forbidOnly: true,
  workers: 2,
  reporter: [['list'], ['json', { outputFile: '.technical/playwright.json' }]],
  use: {
    baseURL,
    channel: process.env.FIC_CHROME_CHANNEL || undefined,
    trace: 'retain-on-failure',
  },
  webServer: process.env.FIC_BASE_URL ? undefined : {
    command: 'node scripts/serve.mjs',
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
