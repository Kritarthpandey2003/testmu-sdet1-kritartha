# Generated Test Cases — Login Module

> Generated via LLM prompt engineering. See [prompts.md](../prompts.md) for the raw prompts used.

| TC ID | Title | Priority | Category |
|-------|-------|----------|----------|
| TC-LOGIN-001 | Valid login with correct credentials | P0 | Positive |
| TC-LOGIN-002 | Invalid username shows error | P0 | Negative |
| TC-LOGIN-003 | Invalid password shows error | P0 | Negative |
| TC-LOGIN-004 | Empty credentials show error | P1 | Edge |
| TC-LOGIN-005 | Empty username shows error | P1 | Edge |
| TC-LOGIN-006 | Empty password shows error | P1 | Edge |
| TC-LOGIN-007 | SQL injection handled gracefully | P1 | Security |
| TC-LOGIN-008 | XSS injection handled gracefully | P1 | Security |
| TC-LOGIN-009 | Login → Logout flow works | P0 | Positive |
| TC-LOGIN-010 | Login form elements visible | P2 | UI |
| TC-LOGIN-011 | Redirect to /secure after login | P0 | Positive |
| TC-LOGIN-012 | Cannot access /secure without auth | P0 | Security |

---

### TC-LOGIN-001: Valid login with correct credentials
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I enter username "tomsmith" and password "SuperSecretPassword!"
- **Then** I should see flash message "You logged into a secure area!"
- **And** I should see the logout button

### TC-LOGIN-002: Invalid username shows error
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I enter username "invaliduser" and password "SuperSecretPassword!"
- **Then** I should see flash message "Your username is invalid!"

### TC-LOGIN-003: Invalid password shows error
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I enter username "tomsmith" and password "wrongpassword"
- **Then** I should see flash message "Your password is invalid!"

### TC-LOGIN-004: Empty credentials show error
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I submit with empty username and password
- **Then** I should see flash message "Your username is invalid!"

### TC-LOGIN-005: Empty username shows error
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I enter password "SuperSecretPassword!" with empty username
- **Then** I should see flash message "Your username is invalid!"

### TC-LOGIN-006: Empty password shows error
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I enter username "tomsmith" with empty password
- **Then** I should see flash message "Your password is invalid!"

### TC-LOGIN-007: SQL injection handled gracefully
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I enter username `' OR 1=1 --` and any password
- **Then** I should see error message (not logged in)
- **And** I should NOT be redirected to /secure

### TC-LOGIN-008: XSS injection handled gracefully
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I enter username `<script>alert("xss")</script>` and any password
- **Then** I should see error message
- **And** no JavaScript should execute

### TC-LOGIN-009: Login → Logout flow works
- **Preconditions:** User is on login page
- **Given** I have logged in successfully
- **When** I click the Logout button
- **Then** I should see "You logged out of the secure area!"
- **And** I should be on the login page

### TC-LOGIN-010: Login form elements visible
- **Preconditions:** None
- **Given** I navigate to the login page
- **Then** I should see username field, password field, and Login button

### TC-LOGIN-011: Redirect to /secure after login
- **Preconditions:** User is on login page
- **Given** I am on the login page
- **When** I login with valid credentials
- **Then** the URL should contain "/secure"

### TC-LOGIN-012: Cannot access /secure without auth
- **Preconditions:** User is NOT logged in
- **Given** I navigate directly to /secure
- **Then** I should be redirected to /login or see an auth error
