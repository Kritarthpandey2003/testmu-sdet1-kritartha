import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { logger } from '../../src/utils/logger';
import {
    explainFailure,
    formatExplanation,
    type FailureContext,
} from '../../src/utils/llm-failure-explainer';

/**
 * ============================================================
 * LOGIN MODULE — Test Suite
 * ============================================================
 *
 * Test cases generated via LLM prompt engineering (see prompts.md).
 * Covers: valid login, invalid credentials, empty fields,
 * special characters, session handling, and UI validation.
 *
 * Target: https://the-internet.herokuapp.com/login
 * Valid credentials: tomsmith / SuperSecretPassword!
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

        // Attach to Playwright HTML report
        await testInfo.attach('AI Failure Explanation', {
            body: formatted,
            contentType: 'text/plain',
        });

        console.log('\n' + formatted);
    }
    logger.clear();
});

// -------------------------------------------------------
// TC-LOGIN-001: Valid login with correct credentials
// -------------------------------------------------------
test('TC-LOGIN-001: should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('You logged into a secure area!');
    expect(await loginPage.isLoggedIn()).toBe(true);
});

// -------------------------------------------------------
// TC-LOGIN-002: Invalid username
// -------------------------------------------------------
test('TC-LOGIN-002: should show error for invalid username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invaliduser', 'SuperSecretPassword!');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('Your username is invalid!');
});

// -------------------------------------------------------
// TC-LOGIN-003: Invalid password
// -------------------------------------------------------
test('TC-LOGIN-003: should show error for invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('tomsmith', 'wrongpassword');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('Your password is invalid!');
});

// -------------------------------------------------------
// TC-LOGIN-004: Empty username and password
// -------------------------------------------------------
test('TC-LOGIN-004: should show error for empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', '');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('Your username is invalid!');
});

// -------------------------------------------------------
// TC-LOGIN-005: Empty username, valid password
// -------------------------------------------------------
test('TC-LOGIN-005: should show error for empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', 'SuperSecretPassword!');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('Your username is invalid!');
});

// -------------------------------------------------------
// TC-LOGIN-006: Valid username, empty password
// -------------------------------------------------------
test('TC-LOGIN-006: should show error for empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('tomsmith', '');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('Your password is invalid!');
});

// -------------------------------------------------------
// TC-LOGIN-007: SQL injection attempt in username
// -------------------------------------------------------
test('TC-LOGIN-007: should handle SQL injection attempt gracefully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login("' OR 1=1 --", 'password');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('Your username is invalid!');
    // Should NOT log in
    expect(await loginPage.isLoggedIn()).toBe(false);
});

// -------------------------------------------------------
// TC-LOGIN-008: XSS attempt in username
// -------------------------------------------------------
test('TC-LOGIN-008: should handle XSS attempt in username gracefully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('<script>alert("xss")</script>', 'password');

    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('Your username is invalid!');
});

// -------------------------------------------------------
// TC-LOGIN-009: Login and then logout
// -------------------------------------------------------
test('TC-LOGIN-009: should logout successfully after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    // Verify logged in
    expect(await loginPage.isLoggedIn()).toBe(true);

    // Logout
    await loginPage.logout();
    const flash = await loginPage.getFlashMessage();
    expect(flash).toContain('You logged out of the secure area!');
});

// -------------------------------------------------------
// TC-LOGIN-010: Login form elements are visible
// -------------------------------------------------------
test('TC-LOGIN-010: should display all login form elements', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    expect(await loginPage.isLoginFormVisible()).toBe(true);
});

// -------------------------------------------------------
// TC-LOGIN-011: Verify page URL after login
// -------------------------------------------------------
test('TC-LOGIN-011: should redirect to /secure after valid login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    expect(loginPage.getCurrentUrl()).toContain('/secure');
});

// -------------------------------------------------------
// TC-LOGIN-012: Accessing secure page without login
// -------------------------------------------------------
test('TC-LOGIN-012: should not access secure area without credentials', async ({ page }) => {
    await page.goto('/secure');
    await page.waitForLoadState('domcontentloaded');

    // Should redirect to login or show error
    const url = page.url();
    const content = await page.textContent('body');
    // Either redirected to login page or shown error
    expect(url.includes('/login') || content?.includes('You must login')).toBe(true);
});
