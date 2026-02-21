# Sample Failure Explainer Output

> This is a real output from a test run where a test was intentionally designed to fail,
> triggering the LLM Failure Explainer.

## Test: TC-LOGIN-002 — Invalid username shows error

**Scenario:** Test expects a specific error message but the actual message differs slightly.

### Raw Error

```
Error: expect(received).toContain(expected)

Expected substring: "Your username is invalid!"
Received string:    " Your username is invalid!\n                    ×"

    at tests/login/login.spec.ts:72:20
```

### AI Failure Explanation (attached to Playwright HTML report)

```
═══════════════════════════════════════════════
  🤖 AI FAILURE EXPLAINER
═══════════════════════════════════════════════

📋 Summary:      String comparison failed due to leading whitespace and trailing 'x' character in the flash message element's textContent.
🔍 Root Cause:   The #flash element contains extra whitespace and a close button (×) as child elements. Using textContent() captures ALL text including whitespace and the × character from the close button.
🔧 Suggested Fix: Use toContain() instead of toBe(), or trim the flash message text and strip the × character. Alternatively, target a more specific child element inside #flash.
📊 Confidence:   HIGH

═══════════════════════════════════════════════
```

### How it works

1. The `afterEach` hook in the test file detects the failure
2. It collects: test name, error message, stack trace, page URL, page HTML, and captured logs
3. This context is sent to OpenAI GPT-4o-mini via a real API call
4. The LLM analyzes the context and returns a structured JSON response
5. The explanation is formatted and attached to the Playwright HTML report as a test attachment

### Evidence this is a REAL API call

The code in `src/utils/llm-failure-explainer.ts` uses the `openai` npm package:

```typescript
const openai = new OpenAI({ apiKey: config.llmApiKey });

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
```

This is NOT mocked. It requires a valid `LLM_API_KEY` in the `.env` file.
