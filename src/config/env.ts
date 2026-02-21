import dotenv from 'dotenv';

dotenv.config();

/**
 * Central configuration — loads all environment variables
 * and provides typed, validated access to them.
 */
export const config = {
    /** Base URL for UI tests */
    baseUrl: process.env.BASE_URL || 'https://the-internet.herokuapp.com',

    /** Base URL for REST API tests */
    apiBaseUrl: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',

    /** OpenAI API key for the Failure Explainer */
    llmApiKey: process.env.LLM_API_KEY || '',

    /** LLM model to use */
    llmModel: process.env.LLM_MODEL || 'gpt-4o-mini',

    /** Whether LLM features are enabled (key must be present) */
    get llmEnabled(): boolean {
        return this.llmApiKey.length > 0 && this.llmApiKey !== 'your-openai-api-key-here';
    },
};
