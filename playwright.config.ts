import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './smoke-tests',
  workers: 1,
  use: {
    baseURL: 'http://funda.nl/',
    headless: false,
    trace: 'on-first-retry',
  },
});

