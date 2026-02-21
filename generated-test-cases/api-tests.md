# Generated Test Cases — REST API Module

> Generated via LLM prompt engineering. See [prompts.md](../prompts.md) for the raw prompts used.

| TC ID | Title | Method | Endpoint | Expected Status | Category |
|-------|-------|--------|----------|-----------------|----------|
| TC-API-001 | List users | GET | /users?page=1 | 200 | CRUD |
| TC-API-002 | Single user by ID | GET | /users/2 | 200 | CRUD |
| TC-API-003 | Non-existent user | GET | /users/99999 | 404 | Error |
| TC-API-004 | Create user | POST | /users | 201 | CRUD |
| TC-API-005 | Update user | PUT | /users/2 | 200 | CRUD |
| TC-API-006 | Delete user | DELETE | /users/2 | 204 | CRUD |
| TC-API-007 | Register user | POST | /register | 200 | Auth |
| TC-API-008 | Register — no password | POST | /register | 400 | Error |
| TC-API-009 | Login via API | POST | /login | 200 | Auth |
| TC-API-010 | Login — no password | POST | /login | 400 | Error |
| TC-API-011 | User schema validation | GET | /users/2 | 200 | Schema |
| TC-API-012 | Paginated results | GET | /users?page=2 | 200 | Pagination |
| TC-API-013 | Delayed response | GET | /users?delay=2 | 200 | Performance |

---

### TC-API-001: List users
- **Method:** GET /users?page=1
- **Expected:** 200 — response.data is a non-empty array

### TC-API-002: Single user by ID
- **Method:** GET /users/2
- **Expected:** 200 — response.data.id === 2, first_name, last_name, email present

### TC-API-003: Non-existent user (404)
- **Method:** GET /users/99999
- **Expected:** 404 — empty response body

### TC-API-004: Create user
- **Method:** POST /users
- **Body:** `{ "name": "TestMu Bot", "job": "SDET" }`
- **Expected:** 201 — body contains name, job, id, createdAt

### TC-API-005: Update user
- **Method:** PUT /users/2
- **Body:** `{ "name": "Updated Bot", "job": "Senior SDET" }`
- **Expected:** 200 — body contains name, job, updatedAt

### TC-API-006: Delete user
- **Method:** DELETE /users/2
- **Expected:** 204 — no body

### TC-API-007: Register user
- **Method:** POST /register
- **Body:** `{ "email": "eve.holt@reqres.in", "password": "pistol" }`
- **Expected:** 200 — body contains id, token

### TC-API-008: Register without password (400)
- **Method:** POST /register
- **Body:** `{ "email": "eve.holt@reqres.in" }`
- **Expected:** 400 — body.error is defined

### TC-API-009: Login via API
- **Method:** POST /login
- **Body:** `{ "email": "eve.holt@reqres.in", "password": "cityslicka" }`
- **Expected:** 200 — body.token is defined

### TC-API-010: Login without password (400)
- **Method:** POST /login
- **Body:** `{ "email": "eve.holt@reqres.in" }`
- **Expected:** 400 — body.error contains "Missing password"

### TC-API-011: User schema validation
- **Method:** GET /users/2
- **Expected:** 200 — data object has keys: id, email, first_name, last_name, avatar

### TC-API-012: Paginated results
- **Method:** GET /users?page=2
- **Expected:** 200 — body.page === 2, total > 0, total_pages > 0

### TC-API-013: Delayed response
- **Method:** GET /users?delay=2
- **Expected:** 200 — response takes ≥ 1.5s, data array is non-empty
