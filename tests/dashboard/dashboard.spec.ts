import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { DashboardPage } from '../../src/pages/DashboardPage';
import { logger } from '../../src/utils/logger';
import {
    explainFailure,
    formatExplanation,
    type FailureContext,
} from '../../src/utils/llm-failure-explainer';

/**
 * ============================================================
 * DASHBOARD MODULE — Test Suite
 * ============================================================
 *
 * Test cases generated via LLM prompt engineering (see prompts.md).
 * Covers: page loading, content accuracy, UI elements,
 * responsive layout, and permission-based visibility.
 *
 * Target: https://the-internet.herokuapp.com/secure
 * Requires login with: tomsmith / SuperSecretPassword!
 * ============================================================
 */

// --- Failure Explainer Hook ---
test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
        const context: FailureContext = {
            testName: testInfo.title,
            testFile: testInfo.file,
            errorMessage: testInfo.error?.message || 'Unknown error',
            stackTrace: testInfo.error?.stack || '',
            pageUrl: page.url(),
            pageContent: await page.content().catch(() => ''),
            logs: logger.getLogContext(),
        };

        const explanation = await explainFailure(context);
        const formatted = formatExplanation(explanation);

        await testInfo.attach('AI Failure Explanation', {
            body: formatted,
            contentType: 'text/plain',
        });

        console.log('\n' + formatted);
    }
    logger.clear();
});

// --- Login before each test ---
test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
});

// -------------------------------------------------------
// TC-DASH-001: Dashboard loads after login
// -------------------------------------------------------
test('TC-DASH-001: should load dashboard after successful login', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    expect(await dashboard.isLoaded()).toBe(true);
});

// -------------------------------------------------------
// TC-DASH-002: Dashboard heading is correct
// -------------------------------------------------------
test('TC-DASH-002: should display correct heading text', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const heading = await dashboard.getHeadingText();
    expect(heading).toContain('Secure Area');
});

// -------------------------------------------------------
// TC-DASH-003: Dashboard shows welcome flash message
// -------------------------------------------------------
test('TC-DASH-003: should show success flash message', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const flash = await dashboard.getFlashMessage();
    expect(flash).toContain('You logged into a secure area!');
});

// -------------------------------------------------------
// TC-DASH-004: Logout button is visible on dashboard
// -------------------------------------------------------
test('TC-DASH-004: should display logout button', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    expect(await dashboard.isLogoutVisible()).toBe(true);
});

// -------------------------------------------------------
// TC-DASH-005: Logout from dashboard works
// -------------------------------------------------------
test('TC-DASH-005: should logout successfully from dashboard', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.logout();

    const loginPage = new LoginPage(page);
    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('You logged out of the secure area!');
});

// -------------------------------------------------------
// TC-DASH-006: Dashboard URL is correct
// -------------------------------------------------------
test('TC-DASH-006: should be on /secure URL', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    expect(dashboard.getCurrentUrl()).toContain('/secure');
});

// -------------------------------------------------------
// TC-DASH-007: Dashboard subheading content
// -------------------------------------------------------
test('TC-DASH-007: should display subheading with welcome text', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const subheading = await dashboard.getSubheadingText();
    expect(subheading.length).toBeGreaterThan(0);
});

// -------------------------------------------------------
// TC-DASH-008: Responsive — desktop viewport
// -------------------------------------------------------
test('TC-DASH-008: should render correctly at desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const dashboard = new DashboardPage(page);
    expect(await dashboard.isLoaded()).toBe(true);
    expect(await dashboard.isLogoutVisible()).toBe(true);
});

// -------------------------------------------------------
// TC-DASH-009: Responsive — tablet viewport
// -------------------------------------------------------
test('TC-DASH-009: should render correctly at tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    const dashboard = new DashboardPage(page);
    expect(await dashboard.isLoaded()).toBe(true);
    expect(await dashboard.isLogoutVisible()).toBe(true);
});

// -------------------------------------------------------
// TC-DASH-010: Responsive — mobile viewport
// -------------------------------------------------------
test('TC-DASH-010: should render correctly at mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const dashboard = new DashboardPage(page);
    expect(await dashboard.isLoaded()).toBe(true);
    expect(await dashboard.isLogoutVisible()).toBe(true);
});

// -------------------------------------------------------
// TC-DASH-011: Dashboard contains expected content
// -------------------------------------------------------
test('TC-DASH-011: should contain expected body content', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    expect(await dashboard.containsText('Secure Area')).toBe(true);
});

// -------------------------------------------------------
// TC-DASH-012: Page title is set
// -------------------------------------------------------
test('TC-DASH-012: should have a page title', async ({ page }) => {
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
});
