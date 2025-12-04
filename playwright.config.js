require('dotenv').config();
// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

  
  // 1. Global Timeout: Give the whole test 60 seconds to run
  timeout: 60 * 1000,

  // 2. Assertion Timeout: Wait 30 seconds for URL redirects
  expect: {
    timeout: 30 * 1000,
  },

  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    
    // 3. Run Visibly (Headed) by default so you can debug
    headless: false,
    
    // 4. Action Timeout: Wait 15 seconds for clicks/fills before failing
    actionTimeout: 15 * 1000,
    
    // Set a standard viewport
    viewport: { width: 1280, height: 720 },
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'Google Chrome', 
      use: { 
        ...devices['Desktop Chrome'], 
        channel: 'chrome' 
      },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});