import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Playwright Configuration for TestMu AI SDET-1 Hackathon
 *
 * This config sets up:
 * - Chromium as the primary browser
 * - HTML reporter for visual test results
 * - Screenshot on failure (used by Failure Explainer)
 * - Environment-based URLs
 */
export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 1,
    workers: process.env.CI ? 1 : undefined,
    reporter: [
        ['html', { open: 'never' }],
        ['list'],
    ],
    timeout: 30_000,
    expect: {
        timeout: 5_000,
    },

    use: {
        baseURL: process.env.BASE_URL || 'https://the-internet.herokuapp.com',
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        actionTimeout: 10_000,
        navigationTimeout: 30_000,
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
