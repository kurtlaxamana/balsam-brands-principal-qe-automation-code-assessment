import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: parseInt(process.env.TIMEOUT) || 30000,
  expect: { timeout: 20000 },
  fullyParallel: true,
  use: {
    headless: process.env.HEADLESS === 'true',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: process.env.BASE_URL || 'https://www.balsamhill.com/',
  },
  reporter: [['html', { outputFolder: 'reports', open: 'never' }]],
  // Uncomment the projects array to enable cross-browser testing, otherwise, only the browser from the env config will be used
  // projects: [
  //   { name: 'Chromium', use: { ...devices['Desktop Chrome'] } },
  //   { name: 'Firefox', use: { ...devices['Desktop Firefox'] } },
  //   { name: 'WebKit', use: { ...devices['Desktop Safari'] } }
  // ]
});
