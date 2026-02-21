# 🧪 TestMu AI — SDET-1 Hackathon

> AI-powered test automation framework with LLM-driven test generation and intelligent failure analysis.

[![Playwright Tests](https://img.shields.io/badge/tests-37%20cases-brightgreen)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)]()
[![Playwright](https://img.shields.io/badge/Playwright-latest-orange)]()
[![AI Powered](https://img.shields.io/badge/AI-GPT--4o--mini-purple)]()

---

## 🏗️ Architecture

```
testmu-sdet1-kritartha/
├── src/
│   ├── config/env.ts              ← Central config (URLs, API keys)
│   ├── pages/                     ← Page Object Model
│   │   ├── LoginPage.ts
│   │   └── DashboardPage.ts
│   ├── api/ApiClient.ts           ← REST API helper
│   └── utils/
│       ├── logger.ts              ← Log capture for LLM context
│       └── llm-failure-explainer.ts  ← 🤖 AI Failure Explainer
├── tests/
│   ├── login/login.spec.ts        ← 12 Login tests
│   ├── dashboard/dashboard.spec.ts ← 12 Dashboard tests
│   └── api/api.spec.ts            ← 13 API tests
├── generated-test-cases/          ← LLM-generated test case docs
├── sample-output/                 ← Failure Explainer sample output
├── prompts.md                     ← Raw LLM prompts (Task 2)
└── ai-usage-log.md                ← AI tool usage log
```

### How the Failure Explainer Works

```
Test Fails → afterEach hook collects context → Sends to OpenAI → Explanation attached to report
     │                    │                           │                        │
     │         ┌──────────┴──────────┐      ┌────────┴────────┐    ┌─────────┴─────────┐
     │         │ • Test name         │      │ GPT-4o-mini     │    │ Playwright HTML   │
     │         │ • Error message     │      │ • Summary       │    │ Report shows:     │
     │         │ • Stack trace       │ ───► │ • Root cause    │ ─► │ 📋 Summary        │
     │         │ • Page HTML / URL   │      │ • Suggested fix │    │ 🔍 Root Cause     │
     │         │ • API response body │      │ • Confidence    │    │ 🔧 Fix            │
     │         │ • Captured logs     │      └─────────────────┘    │ 📊 Confidence     │
     │         └─────────────────────┘                              └───────────────────┘
```

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/Kritarthpandey2003/testmu-sdet1-kritartha.git
cd testmu-sdet1-kritartha
npm install
npx playwright install chromium
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env and add your OpenAI API key (for the Failure Explainer)
```

### 3. Run Tests

```bash
# Run all tests
npx playwright test

# Run by module
npx playwright test tests/login/
npx playwright test tests/dashboard/
npx playwright test tests/api/

# Run with browser visible
npx playwright test --headed

# View HTML report
npx playwright show-report
```

---

## 📊 Test Coverage

| Module | Tests | Coverage Areas |
|--------|-------|---------------|
| **Login** | 12 | Valid/invalid creds, empty fields, SQL/XSS injection, session flow |
| **Dashboard** | 12 | Page load, content accuracy, responsive (mobile/tablet/desktop), logout |
| **REST API** | 13 | CRUD operations, nested resources, filtering, error handling (404), schema validation, auth token injection |
| **Total** | **37** | |

---

## 🤖 AI Integration — Failure Explainer (Task 3)

**Choice: Option A** — When a test fails, the framework automatically:

1. Captures failure context (error, stack trace, page HTML / API response)
2. Sends it to OpenAI GPT-4o-mini via a **real API call**
3. Returns a structured explanation: summary, root cause, suggested fix
4. Attaches the explanation to the Playwright HTML report

> See [sample-output/failure-explainer-output.md](sample-output/failure-explainer-output.md) for a real example.

**Why Option A over Option B:** Option A provides immediate, actionable value — a dev seeing a failure at 2 AM gets a plain-English explanation and a suggested fix, not just a classification. It reduces MTTR directly.

---

## 📝 Deliverables Checklist

- [x] `prompts.md` — Raw LLM prompts used for test generation
- [x] `generated-test-cases/` — All test cases in structured markdown
- [x] `src/utils/llm-failure-explainer.ts` — LLM integration code (real API call)
- [x] `sample-output/` — Sample LLM response in test results
- [x] `README.md` — This file
- [x] `ai-usage-log.md` — Every AI tool logged

---

## 🔮 What I'd Build Next (With More Time)

1. **Flaky Test Classifier (Option B)** — Run both options: Failure Explainer for immediate value + Flaky Classifier for trend analysis
2. **Test case auto-generation from user stories** — Feed Jira tickets to an LLM, generate Playwright specs automatically
3. **Visual regression** — Integrate screenshot comparison with AI-powered diff analysis
4. **CI/CD pipeline** — GitHub Actions workflow with Failure Explainer reports posted to Slack
5. **Custom Playwright reporter** — Dedicated reporter plugin instead of afterEach hooks
6. **Multi-browser matrix** — Tests across Chromium, Firefox, WebKit with failure analysis per browser
7. **Performance test module** — API load testing with LLM-powered performance analysis

---

## 🛠️ Tech Stack

- **Framework:** [Playwright](https://playwright.dev/) — modern E2E + API testing
- **Language:** TypeScript — type safety + better IDE support
- **LLM:** OpenAI GPT-4o-mini — cost-effective, fast, structured output
- **Pattern:** Page Object Model — maintainable, reusable test code
- **Reporting:** Playwright HTML Reporter — visual results with AI attachments

---

*Built for the TestMu AI SDET-1 Hackathon*
