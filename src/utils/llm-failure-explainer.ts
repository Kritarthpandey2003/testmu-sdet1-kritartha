import OpenAI from 'openai';
import { config } from '../config/env';
import { logger } from './logger';

/**
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║          LLM FAILURE EXPLAINER — Option A                    ║
 * ╠═══════════════════════════════════════════════════════════════╣
 * ║                                                               ║
 * ║  WHY OPTION A (Failure Explainer) OVER OPTION B:              ║
 * ║                                                               ║
 * ║  1. Immediate value: When a test fails at 2 AM, the on-call  ║
 * ║     SDET gets a plain-English explanation instead of a raw    ║
 * ║     stack trace. This reduces MTTR (mean time to resolve).   ║
 * ║                                                               ║
 * ║  2. Actionable output: The LLM provides a suggested fix,     ║
 * ║     not just a classification. This is more useful for the   ║
 * ║     developer who has to act on the failure.                 ║
 * ║                                                               ║
 * ║  3. Context-rich: By sending the page HTML/API response      ║
 * ║     alongside the error, the LLM has enough context to make ║
 * ║     genuinely useful observations (e.g., "the login form    ║
 * ║     is missing because the page returned a 503").            ║
 * ║                                                               ║
 * ║  4. Fits naturally into Playwright: We hook into afterEach   ║
 * ║     and attach the explanation directly to the HTML report.  ║
 * ║                                                               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

/** Context collected from a failed test */
export interface FailureContext {
    testName: string;
    testFile: string;
    errorMessage: string;
    stackTrace: string;
    pageUrl?: string;
    pageContent?: string;       // Truncated HTML for UI tests
    apiResponseBody?: string;   // Response body for API tests
    apiStatusCode?: number;     // Status code for API tests
    logs?: string;              // Captured logger output
}

/** Structured explanation returned by the LLM */
export interface FailureExplanation {
    summary: string;
    rootCause: string;
    suggestedFix: string;
    confidence: 'high' | 'medium' | 'low';
    raw: string;
}

/**
 * Send failure context to OpenAI and get a plain-English explanation.
 * This is a REAL API call — not mocked.
 */
export async function explainFailure(
    context: FailureContext
): Promise<FailureExplanation> {
    if (!config.llmEnabled) {
        logger.warn('LLM is not enabled (no API key). Returning fallback explanation.');
        return {
            summary: 'LLM analysis unavailable — no API key configured.',
            rootCause: 'N/A',
            suggestedFix: 'Set LLM_API_KEY in your .env file to enable AI failure analysis.',
            confidence: 'low',
            raw: '',
        };
    }

    const openai = new OpenAI({ apiKey: config.llmApiKey });

    const systemPrompt = `You are an expert SDET AI assistant. When given a test failure, you analyze the context and provide:
1. A one-line summary of what failed
2. The likely root cause
3. A concrete suggested fix
4. Your confidence level (high/medium/low)

Be concise and technical. Focus on actionable insights, not generic advice.
Respond in this exact JSON format:
{
  "summary": "...",
  "rootCause": "...",
  "suggestedFix": "...",
  "confidence": "high|medium|low"
}`;

    const userPrompt = buildUserPrompt(context);

    logger.info(`Sending failure context to LLM for test: ${context.testName}`);

    try {
        const response = await openai.chat.completions.create({
            model: config.llmModel,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt },
            ],
            temperature: 0.3,
            max_tokens: 500,
            response_format: { type: 'json_object' },
        });

        const raw = response.choices[0]?.message?.content || '';
        logger.info(`LLM response received (${raw.length} chars)`);

        try {
            const parsed = JSON.parse(raw);
            return {
                summary: parsed.summary || 'Unable to parse summary',
                rootCause: parsed.rootCause || 'Unable to parse root cause',
                suggestedFix: parsed.suggestedFix || 'Unable to parse suggested fix',
                confidence: parsed.confidence || 'low',
                raw,
            };
        } catch {
            logger.error('Failed to parse LLM JSON response');
            return {
                summary: 'LLM returned non-JSON response',
                rootCause: raw,
                suggestedFix: 'Review the raw LLM output above',
                confidence: 'low',
                raw,
            };
        }
    } catch (error) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        logger.error(`LLM API call failed: ${errorMsg}`);
        return {
            summary: `LLM API error: ${errorMsg}`,
            rootCause: 'API call failed',
            suggestedFix: 'Check your LLM_API_KEY and network connection',
            confidence: 'low',
            raw: errorMsg,
        };
    }
}

/**
 * Build the user prompt with all available failure context.
 * Truncates page content to avoid token limits.
 */
function buildUserPrompt(context: FailureContext): string {
    const parts: string[] = [
        `## Test Failure Report`,
        `**Test:** ${context.testName}`,
        `**File:** ${context.testFile}`,
        `**Error:** ${context.errorMessage}`,
        '',
        `### Stack Trace`,
        '```',
        context.stackTrace.slice(0, 800),
        '```',
    ];

    if (context.pageUrl) {
        parts.push(`\n**Page URL:** ${context.pageUrl}`);
    }

    if (context.pageContent) {
        parts.push(
            `\n### Page HTML (truncated)`,
            '```html',
            context.pageContent.slice(0, 1500),
            '```'
        );
    }

    if (context.apiStatusCode !== undefined) {
        parts.push(`\n**API Status Code:** ${context.apiStatusCode}`);
    }

    if (context.apiResponseBody) {
        parts.push(
            `\n### API Response Body`,
            '```json',
            context.apiResponseBody.slice(0, 1000),
            '```'
        );
    }

    if (context.logs) {
        parts.push(
            `\n### Test Logs`,
            '```',
            context.logs.slice(0, 500),
            '```'
        );
    }

    return parts.join('\n');
}

/**
 * Format the explanation as a readable string for test report attachment.
 */
export function formatExplanation(explanation: FailureExplanation): string {
    return [
        '═══════════════════════════════════════════════',
        '  🤖 AI FAILURE EXPLAINER',
        '═══════════════════════════════════════════════',
        '',
        `📋 Summary:      ${explanation.summary}`,
        `🔍 Root Cause:   ${explanation.rootCause}`,
        `🔧 Suggested Fix: ${explanation.suggestedFix}`,
        `📊 Confidence:   ${explanation.confidence.toUpperCase()}`,
        '',
        '═══════════════════════════════════════════════',
    ].join('\n');
}
