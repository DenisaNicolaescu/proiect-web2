# Patterns — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> How we build things here. Copy only `approved` entries. `candidate` = seen once or
> not yet confirmed; agents add these freely. Promotion needs the user's OK.
<!-- graffino-agentic:end -->

## Index
- PATTERN-001 · Server tests: inject into buildApp, on the separate test database · candidate

---

## PATTERN-001 · Server tests: inject into buildApp, on the separate test database
- **Status:** candidate
- **Date:** 2026-12-16
- **How:** `buildApp(pool)` builds the Fastify app without listening; tests call `app.inject()` with a real pool from `testDatabaseUrl()`. It reads `TEST_DATABASE_URL` (`app_test`) and throws when it is missing: never fall back to `DATABASE_URL`. A failing database is a real pool aimed at a closed or silent port, not a mock.
- **Example:** `server/test/health.test.ts`, `server/test/test-database.ts`
- **Source:** first scaffold; the separate database is the user's instruction (2026-12-16)
