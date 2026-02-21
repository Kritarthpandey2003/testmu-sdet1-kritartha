import { type Page, type Locator } from '@playwright/test';
import { logger } from '../utils/logger';

/**
 * Page Object Model — Login Page
 *
 * Targets: https://the-internet.herokuapp.com/login
 * This POM encapsulates all locators and actions for the Login module.
 */
export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly flashMessage: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('button[type="submit"]');
        this.flashMessage = page.locator('#flash');
        this.logoutButton = page.locator('a[href="/logout"]');
    }

    /** Navigate to the login page */
    async goto(): Promise<void> {
        logger.info('Navigating to Login page');
        await this.page.goto('/login');
        await this.page.waitForLoadState('domcontentloaded');
    }

    /** Perform login with given credentials */
    async login(username: string, password: string): Promise<void> {
        logger.info(`Attempting login with username: "${username}"`);
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /** Get the flash message text (success or error) */
    async getFlashMessage(): Promise<string> {
        const text = await this.flashMessage.textContent();
        return text?.trim() || '';
    }

    /** Check if the user is on the secure area (logged in) */
    async isLoggedIn(): Promise<boolean> {
        return this.logoutButton.isVisible();
    }

    /** Perform logout */
    async logout(): Promise<void> {
        logger.info('Performing logout');
        await this.logoutButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /** Get the current page URL */
    getCurrentUrl(): string {
        return this.page.url();
    }

    /** Check if specific elements are visible on the login form */
    async isLoginFormVisible(): Promise<boolean> {
        return (
            (await this.usernameInput.isVisible()) &&
            (await this.passwordInput.isVisible()) &&
            (await this.loginButton.isVisible())
        );
    }
}
