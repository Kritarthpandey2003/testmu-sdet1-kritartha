import { type Page, type Locator } from '@playwright/test';
import { logger } from '../utils/logger';

/**
 * Page Object Model — Dashboard Page
 *
 * Targets: https://the-internet.herokuapp.com/secure
 * This POM encapsulates locators and actions for the Dashboard module
 * (the secure area after login).
 */
export class DashboardPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly subheading: Locator;
    readonly logoutButton: Locator;
    readonly flashMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.locator('h2');
        this.subheading = page.locator('h4.subheader');
        this.logoutButton = page.locator('a[href="/logout"]');
        this.flashMessage = page.locator('#flash');
    }

    /** Navigate directly to the secure dashboard */
    async goto(): Promise<void> {
        logger.info('Navigating to Dashboard (secure area)');
        await this.page.goto('/secure');
        await this.page.waitForLoadState('domcontentloaded');
    }

    /** Check if the dashboard page is fully loaded */
    async isLoaded(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    /** Get the main heading text */
    async getHeadingText(): Promise<string> {
        const text = await this.heading.textContent();
        return text?.trim() || '';
    }

    /** Get the subheading text */
    async getSubheadingText(): Promise<string> {
        const text = await this.subheading.textContent();
        return text?.trim() || '';
    }

    /** Get flash message text */
    async getFlashMessage(): Promise<string> {
        const text = await this.flashMessage.textContent();
        return text?.trim() || '';
    }

    /** Check if logout button is visible */
    async isLogoutVisible(): Promise<boolean> {
        return this.logoutButton.isVisible();
    }

    /** Perform logout */
    async logout(): Promise<void> {
        logger.info('Logging out from dashboard');
        await this.logoutButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /** Get the current URL */
    getCurrentUrl(): string {
        return this.page.url();
    }

    /** Check viewport / responsive behavior */
    async getViewportSize(): Promise<{ width: number; height: number } | null> {
        return this.page.viewportSize();
    }

    /** Check if the page contains specific content */
    async containsText(text: string): Promise<boolean> {
        const content = await this.page.textContent('body');
        return content?.includes(text) || false;
    }
}
