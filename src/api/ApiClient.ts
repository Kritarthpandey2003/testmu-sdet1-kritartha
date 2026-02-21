import { type APIRequestContext } from '@playwright/test';
import { config } from '../config/env';
import { logger } from '../utils/logger';

/**
 * REST API Client — wraps Playwright's APIRequestContext
 *
 * Targets: https://jsonplaceholder.typicode.com
 * Provides typed CRUD methods with auth token injection
 * and response logging for the Failure Explainer.
 */
export class ApiClient {
    private request: APIRequestContext;
    private authToken: string | null = null;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    /** Set the auth token for subsequent requests */
    setAuthToken(token: string): void {
        this.authToken = token;
        logger.info('Auth token set');
    }

    /** Clear auth token */
    clearAuthToken(): void {
        this.authToken = null;
        logger.info('Auth token cleared');
    }

    /** Build common headers */
    private getHeaders(): Record<string, string> {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };
        if (this.authToken) {
            headers['Authorization'] = `Bearer ${this.authToken}`;
        }
        return headers;
    }

    /** GET request */
    async get(endpoint: string) {
        const url = `${config.apiBaseUrl}${endpoint}`;
        logger.info(`GET ${url}`);
        const response = await this.request.get(url, {
            headers: this.getHeaders(),
        });
        logger.info(`Response: ${response.status()} ${response.statusText()}`);
        return response;
    }

    /** POST request */
    async post(endpoint: string, data?: Record<string, unknown>) {
        const url = `${config.apiBaseUrl}${endpoint}`;
        logger.info(`POST ${url} — body: ${JSON.stringify(data)}`);
        const response = await this.request.post(url, {
            headers: this.getHeaders(),
            data,
        });
        logger.info(`Response: ${response.status()} ${response.statusText()}`);
        return response;
    }

    /** PUT request */
    async put(endpoint: string, data?: Record<string, unknown>) {
        const url = `${config.apiBaseUrl}${endpoint}`;
        logger.info(`PUT ${url} — body: ${JSON.stringify(data)}`);
        const response = await this.request.put(url, {
            headers: this.getHeaders(),
            data,
        });
        logger.info(`Response: ${response.status()} ${response.statusText()}`);
        return response;
    }

    /** DELETE request */
    async delete(endpoint: string) {
        const url = `${config.apiBaseUrl}${endpoint}`;
        logger.info(`DELETE ${url}`);
        const response = await this.request.delete(url, {
            headers: this.getHeaders(),
        });
        logger.info(`Response: ${response.status()} ${response.statusText()}`);
        return response;
    }

    /**
     * Validate response body against a simple JSON schema.
     * Returns an array of validation errors (empty = valid).
     */
    static validateSchema(
        body: Record<string, unknown>,
        expectedKeys: string[]
    ): string[] {
        const errors: string[] = [];
        for (const key of expectedKeys) {
            if (!(key in body)) {
                errors.push(`Missing expected key: "${key}"`);
            }
        }
        return errors;
    }
}
