# Prompts Used for LLM Test Generation

> **AI Tool Used:** Antigravity (Claude-based coding assistant by Google DeepMind)
> **Purpose:** Generate structured test cases for Login, Dashboard, and REST API modules

---

## Prompt 1 — Login Module

```
You are a senior SDET at a test management platform company. You are writing regression test
cases for a web-based Login module.

### Context
- **Application:** Web-based test management platform
- **Tech stack:** Playwright + TypeScript
- **Login page URL:** https://the-internet.herokuapp.com/login
- **Valid credentials:** username: tomsmith, password: SuperSecretPassword!
- **Error messages:** Flash messages appear in a #flash element

### Requirements
Generate 12-15 test cases covering:
1. ✅ Valid login with correct credentials (happy path)
2. ❌ Invalid username with valid password
3. ❌ Invalid password with valid username
4. ❌ Empty username and password
5. ❌ Empty username only
6. ❌ Empty password only
7. 🛡️ SQL injection attempt in username field
8. 🛡️ XSS injection attempt in username field
9. 🔄 Login → Logout flow
10. 👁️ Login form elements visibility check
11. 🔗 URL redirection after successful login
12. 🔒 Accessing secure page without authentication

### Output format
For each test case, provide:
- Test Case ID (TC-LOGIN-XXX)
- Title (one-line description)
- Preconditions
- Steps (Given-When-Then)
- Expected Result
- Priority (P0/P1/P2)
- Category (Positive/Negative/Security/Edge)
```

### What didn't work first time (Login module)
The first iteration generated test cases that were too generic — e.g., "should handle error"
without specifying which error. I refined the prompt to include the exact error messages from
the target app (flash messages like "Your username is invalid!") and added specific selectors.
This made the generated tests directly implementable without manual rewriting.

---

## Prompt 2 — Dashboard Module

```
You are a senior SDET at a test management platform company. You are writing regression test
cases for a Dashboard module that users see after logging in.

### Context
- **Application:** Web-based test management platform
- **Tech stack:** Playwright + TypeScript
- **Dashboard URL:** https://the-internet.herokuapp.com/secure (requires login first)
- **Login credentials:** tomsmith / SuperSecretPassword!
- **Page elements:** h2 heading ("Secure Area"), h4 subheader, logout button, flash message
- **The dashboard is a secure area — all tests require login as a precondition**

### Requirements
Generate 12 test cases covering:
1. ✅ Dashboard loads successfully after login
2. 📋 Heading text is correct ("Secure Area")
3. 💬 Welcome flash message appears
4. 🔘 Logout button is visible
5. 🔄 Logout from dashboard works correctly
6. 🔗 Dashboard URL is /secure
7. 📄 Subheading has content
8. 📱 Responsive — desktop viewport (1920x1080)
9. 📱 Responsive — tablet viewport (768x1024)
10. 📱 Responsive — mobile viewport (375x667)
11. 🔍 Dashboard body contains expected text
12. 📌 Page title is set

### Output format
For each test case, provide:
- Test Case ID (TC-DASH-XXX)
- Title (one-line description)
- Preconditions (always includes "User is logged in")
- Steps (Given-When-Then)
- Expected Result
- Priority (P0/P1/P2)
- Category (Functional/Layout/Responsive)
```

### What didn't work first time (Dashboard module)
Initial prompt didn't specify that ALL dashboard tests need a login precondition. The LLM
generated tests that navigated directly to /secure without logging in first, which caused
failures. Adding explicit preconditions and specifying the beforeEach login pattern fixed this.
Also, responsive tests initially only checked "page loads" — refined to check that specific
elements (logout button) remain visible at all viewports.

---

## Prompt 3 — REST API Module

```
You are a senior SDET at a test management platform company. You are writing regression test
cases for a REST API module.

### Context
- **API Base URL:** https://reqres.in/api
- **Tech stack:** Playwright API testing + TypeScript
- **Available endpoints:**
  - GET /users — list users (supports ?page=N and ?delay=N)
  - GET /users/:id — get single user
  - POST /users — create user (body: { name, job })
  - PUT /users/:id — update user (body: { name, job })
  - DELETE /users/:id — delete user (returns 204)
  - POST /register — register (body: { email, password })
  - POST /login — login (body: { email, password })
- **Known valid email:** eve.holt@reqres.in
- **Non-existent user ID:** 99999 (returns 404)

### Requirements
Generate 13 test cases covering:
1. ✅ GET /users — returns paginated list (200)
2. ✅ GET /users/:id — returns single user (200)
3. ❌ GET /users/:id — non-existent user (404)
4. ✅ POST /users — create user (201)
5. ✅ PUT /users/:id — update user (200)
6. ✅ DELETE /users/:id — delete user (204)
7. ✅ POST /register — successful registration (200)
8. ❌ POST /register — missing password (400)
9. ✅ POST /login — successful login (200)
10. ❌ POST /login — missing password (400)
11. 🔍 Schema validation — verify user object shape
12. 📊 Pagination — page=2 returns correct page metadata
13. ⏱️ Delayed response — /users?delay=2 handles slow responses

### Output format
For each test case, provide:
- Test Case ID (TC-API-XXX)
- Title (one-line description)
- HTTP Method + Endpoint
- Request Body (if applicable)
- Expected Status Code
- Expected Response Schema/Fields
- Priority (P0/P1/P2)
- Category (CRUD/Auth/Error/Schema/Performance)
```

### What didn't work first time (REST API module)
First attempt: the prompt didn't specify exact valid emails/passwords that reqres.in accepts.
The LLM generated tests with random emails like "test@test.com" which return 400 from the
reqres.in API. Had to specify the exact valid email (eve.holt@reqres.in) and that reqres.in
only accepts a predefined set of users for register/login. Also, originally missed the delay
endpoint — added it after reviewing the API docs to cover timeout/performance testing.

> **⚠️ API Switch Note:** After initial development, reqres.in introduced a mandatory paid API
> key requirement (all endpoints return 403 Forbidden without it). The API tests were rewritten
> to target **JSONPlaceholder** (`https://jsonplaceholder.typicode.com`) — a free, no-auth REST
> API. Test coverage was adapted to match JSONPlaceholder's endpoints: CRUD on posts/users,
> nested resources (comments), query filtering, schema validation, and auth token injection.
> The original reqres.in prompt above is preserved for transparency.
