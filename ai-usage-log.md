# AI Usage Log

> **Mandatory requirement:** Log every AI tool used, the task it helped with, and what it produced.

| # | AI Tool | Task | What It Produced |
|---|---------|------|------------------|
| 1 | Antigravity (Claude-based, Google DeepMind) | Project architecture & planning | Created the full project structure, chose Playwright + TypeScript stack, designed the Page Object Model pattern, and outlined all 3 tasks |
| 2 | Antigravity (Claude-based, Google DeepMind) | Test case generation (Task 2) | Generated 37 structured test cases across Login (12), Dashboard (12), and REST API (13) modules using iterative prompt engineering |
| 3 | Antigravity (Claude-based, Google DeepMind) | Prompt engineering for prompts.md | Wrote and refined 3 structured LLM prompts with role, context, output format, and constraints — documented what failed on first attempt |
| 4 | Antigravity (Claude-based, Google DeepMind) | LLM Failure Explainer implementation (Task 3) | Built `llm-failure-explainer.ts` — real OpenAI API integration that sends test failure context and attaches explanation to Playwright HTML report |
| 5 | Antigravity (Claude-based, Google DeepMind) | Code scaffolding | Generated all source files: Page Objects (`LoginPage.ts`, `DashboardPage.ts`), `ApiClient.ts`, `logger.ts`, `env.ts`, config files |
| 6 | OpenAI GPT-4o-mini (via API) | Runtime: Failure Explainer | Called in production during test runs to analyze test failure context and return root cause + suggested fix (real API, not mocked) |

---

## Detailed Log

### 1. Project Architecture & Planning
- **Tool:** Antigravity
- **When:** Start of project
- **What I asked:** "Create an implementation plan for the TestMu SDET-1 hackathon covering all 3 tasks"
- **What it produced:** Full project structure with file tree, technology choices (Playwright + TypeScript), and step-by-step implementation plan
- **What I changed:** Accepted stack choice as-is; adjusted target URLs to use demo apps since no staging URL was provided

### 2. Test Case Generation
- **Tool:** Antigravity
- **When:** Task 2 execution
- **What I asked:** Structured prompts (see `prompts.md`) for each of 3 modules
- **What it produced:** 37 test cases in Gherkin-style format + Playwright spec implementations
- **What I changed:**
  - Login: Added exact error strings from the target app
  - Dashboard: Added explicit login precondition in beforeEach
  - API: Initially targeted reqres.in; switched to JSONPlaceholder after reqres.in added paid API key requirement

### 3. LLM Integration Code
- **Tool:** Antigravity
- **When:** Task 3 execution
- **What I asked:** "Build a Failure Explainer that sends test failure state to OpenAI and attaches the explanation to the Playwright report"
- **What it produced:** `llm-failure-explainer.ts` with real OpenAI API call, structured JSON response parsing, and Playwright report attachment
- **What I changed:** Added graceful fallback when no API key is configured; added token truncation to avoid API limits

### 4. Runtime LLM Usage
- **Tool:** OpenAI GPT-4o-mini
- **When:** During test execution (afterEach hook)
- **What it does:** Receives test failure context (error, stack trace, page HTML/API response) and returns structured explanation
- **Cost:** ~$0.01 per failure analysis (minimal token usage)
