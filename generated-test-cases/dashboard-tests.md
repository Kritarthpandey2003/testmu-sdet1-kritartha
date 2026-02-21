# Generated Test Cases — Dashboard Module

> Generated via LLM prompt engineering. See [prompts.md](../prompts.md) for the raw prompts used.

| TC ID | Title | Priority | Category |
|-------|-------|----------|----------|
| TC-DASH-001 | Dashboard loads after login | P0 | Functional |
| TC-DASH-002 | Heading text is correct | P0 | Functional |
| TC-DASH-003 | Welcome flash message shown | P1 | Functional |
| TC-DASH-004 | Logout button visible | P0 | Functional |
| TC-DASH-005 | Logout from dashboard works | P0 | Functional |
| TC-DASH-006 | Dashboard URL is /secure | P1 | Functional |
| TC-DASH-007 | Subheading has content | P2 | Functional |
| TC-DASH-008 | Desktop viewport renders correctly | P1 | Responsive |
| TC-DASH-009 | Tablet viewport renders correctly | P1 | Responsive |
| TC-DASH-010 | Mobile viewport renders correctly | P1 | Responsive |
| TC-DASH-011 | Body contains expected text | P2 | Functional |
| TC-DASH-012 | Page title is set | P2 | SEO/Meta |

---

### TC-DASH-001: Dashboard loads after login
- **Preconditions:** User has logged in with valid credentials
- **Given** I have logged in successfully
- **When** I am on the dashboard page
- **Then** the heading element should be visible within 5 seconds

### TC-DASH-002: Heading text is correct
- **Preconditions:** User is logged in and on dashboard
- **Given** I am on the dashboard
- **Then** the h2 heading should contain "Secure Area"

### TC-DASH-003: Welcome flash message shown
- **Preconditions:** User just logged in
- **Given** I have just completed a successful login
- **Then** the flash message should contain "You logged into a secure area!"

### TC-DASH-004: Logout button visible
- **Preconditions:** User is on dashboard
- **Given** I am on the dashboard
- **Then** the logout button (a[href="/logout"]) should be visible

### TC-DASH-005: Logout from dashboard works
- **Preconditions:** User is on dashboard
- **Given** I am on the dashboard
- **When** I click the logout button
- **Then** I should see "You logged out of the secure area!"
- **And** I should be on the login page

### TC-DASH-006: Dashboard URL is /secure
- **Preconditions:** User is on dashboard
- **Given** I am on the dashboard
- **Then** the URL should contain "/secure"

### TC-DASH-007: Subheading has content
- **Preconditions:** User is on dashboard
- **Given** I am on the dashboard
- **Then** the h4.subheader element should have non-empty text

### TC-DASH-008: Desktop viewport renders correctly
- **Preconditions:** User is on dashboard
- **Given** the viewport is set to 1920×1080
- **Then** dashboard should be loaded and logout button visible

### TC-DASH-009: Tablet viewport renders correctly
- **Preconditions:** User is on dashboard
- **Given** the viewport is set to 768×1024
- **Then** dashboard should be loaded and logout button visible

### TC-DASH-010: Mobile viewport renders correctly
- **Preconditions:** User is on dashboard
- **Given** the viewport is set to 375×667
- **Then** dashboard should be loaded and logout button visible

### TC-DASH-011: Body contains expected text
- **Preconditions:** User is on dashboard
- **Given** I am on the dashboard
- **Then** the body should contain the text "Secure Area"

### TC-DASH-012: Page title is set
- **Preconditions:** User is on dashboard
- **Given** I am on the dashboard
- **Then** the page title should have length > 0
