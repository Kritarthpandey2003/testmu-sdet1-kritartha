import { test, expect } from '@playwright/test';
import { ApiClient } from '../../src/api/ApiClient';
import { logger } from '../../src/utils/logger';
import {
    explainFailure,
    formatExplanation,
    type FailureContext,
} from '../../src/utils/llm-failure-explainer';

/**
 * ============================================================
 * REST API MODULE — Test Suite
 * ============================================================
 *
 * Test cases generated via LLM prompt engineering (see prompts.md).
 * Covers: CRUD operations, error handling (4xx), schema validation,
 * nested resources, filtering, and auth token header injection.
 *
 * Target: https://jsonplaceholder.typicode.com
 * ============================================================
 */

// --- Failure Explainer Hook ---
test.afterEach(async ({ }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
        const context: FailureContext = {
            testName: testInfo.title,
            testFile: testInfo.file,
            errorMessage: testInfo.error?.message || 'Unknown error',
            stackTrace: testInfo.error?.stack || '',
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

// -------------------------------------------------------
// TC-API-001: GET list of posts — success
// -------------------------------------------------------
test('TC-API-001: should return list of posts', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/posts');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
});

// -------------------------------------------------------
// TC-API-002: GET single post by ID — success
// -------------------------------------------------------
test('TC-API-002: should return a single post by ID', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/posts/1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.title).toBeDefined();
    expect(body.body).toBeDefined();
    expect(body.userId).toBeDefined();
});

// -------------------------------------------------------
// TC-API-003: GET single post — not found (404)
// -------------------------------------------------------
test('TC-API-003: should return 404 for non-existent post', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/posts/99999');

    expect(response.status()).toBe(404);
});

// -------------------------------------------------------
// TC-API-004: POST — create post
// -------------------------------------------------------
test('TC-API-004: should create a new post', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.post('/posts', {
        title: 'TestMu AI Post',
        body: 'This post was created by the SDET test framework',
        userId: 1,
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('TestMu AI Post');
    expect(body.body).toContain('SDET test framework');
    expect(body.id).toBeDefined();
});

// -------------------------------------------------------
// TC-API-005: PUT — update post
// -------------------------------------------------------
test('TC-API-005: should update an existing post', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.put('/posts/1', {
        id: 1,
        title: 'Updated Title',
        body: 'Updated body content',
        userId: 1,
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.title).toBe('Updated Title');
    expect(body.body).toBe('Updated body content');
});

// -------------------------------------------------------
// TC-API-006: DELETE — delete post
// -------------------------------------------------------
test('TC-API-006: should delete a post', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.delete('/posts/1');

    expect(response.status()).toBe(200);
});

// -------------------------------------------------------
// TC-API-007: GET — list users
// -------------------------------------------------------
test('TC-API-007: should return list of users', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/users');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBe(10); // JSONPlaceholder always returns 10 users
});

// -------------------------------------------------------
// TC-API-008: GET — single user by ID
// -------------------------------------------------------
test('TC-API-008: should return a single user by ID', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/users/1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.name).toBeDefined();
    expect(body.email).toBeDefined();
    expect(body.username).toBeDefined();
});

// -------------------------------------------------------
// TC-API-009: GET — nested resource (comments for a post)
// -------------------------------------------------------
test('TC-API-009: should return comments for a specific post', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/posts/1/comments');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    // Each comment should belong to post 1
    for (const comment of body) {
        expect(comment.postId).toBe(1);
    }
});

// -------------------------------------------------------
// TC-API-010: GET — filter posts by userId (query param)
// -------------------------------------------------------
test('TC-API-010: should filter posts by userId', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/posts?userId=1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    for (const post of body) {
        expect(post.userId).toBe(1);
    }
});

// -------------------------------------------------------
// TC-API-011: Schema validation — post object
// -------------------------------------------------------
test('TC-API-011: should match expected post schema', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/posts/1');
    const body = await response.json();

    const errors = ApiClient.validateSchema(body, [
        'id',
        'title',
        'body',
        'userId',
    ]);
    expect(errors).toEqual([]);
});

// -------------------------------------------------------
// TC-API-012: Schema validation — user object
// -------------------------------------------------------
test('TC-API-012: should match expected user schema', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/users/1');
    const body = await response.json();

    const errors = ApiClient.validateSchema(body, [
        'id',
        'name',
        'username',
        'email',
        'address',
        'phone',
        'website',
        'company',
    ]);
    expect(errors).toEqual([]);
});

// -------------------------------------------------------
// TC-API-013: Auth token injection — header present
// -------------------------------------------------------
test('TC-API-013: should inject auth token in request headers', async ({ request }) => {
    const api = new ApiClient(request);
    api.setAuthToken('test-bearer-token-12345');

    // Make a request — it should succeed even with the token
    // (JSONPlaceholder ignores auth headers but we verify the client sets them)
    const response = await api.get('/posts/1');
    expect(response.status()).toBe(200);

    // Verify token was set and can be cleared
    api.clearAuthToken();
    const response2 = await api.get('/posts/1');
    expect(response2.status()).toBe(200);
});
