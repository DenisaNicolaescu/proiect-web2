# Patterns — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> How we build things here. Copy only `approved` entries. `candidate` = seen once or
> not yet confirmed; agents add these freely. Promotion needs the user's OK.
<!-- graffino-agentic:end -->

## Index
- PATTERN-001 · Server tests: inject into buildApp, on the separate test database · candidate
- PATTERN-002 · Configuration: required variables, no defaults, in code and in compose · candidate
- PATTERN-003 · Clean shutdown: close on SIGTERM and SIGINT, init in the container · candidate

---

## PATTERN-001 · Server tests: inject into buildApp, on the separate test database
- **Status:** candidate
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-18
- **How:** `buildApp(pool)` builds the Fastify app without listening; tests call `app.inject()` with a real pool from `testDatabaseUrl()`. It reads `TEST_DATABASE_URL` (`app_test`) and throws when it is missing: never fall back to `DATABASE_URL`. A failing database is a real pool aimed at a closed or silent port, not a mock.
- **Example:** `server/test/health.test.ts`, `server/test/static.test.ts`, `server/test/test-database.ts`
- **Source:** first scaffold; the separate database is the user's instruction (2026-12-16)

## PATTERN-002 · Configuration: required variables, no defaults, in code and in compose
- **Status:** candidate
- **Date:** 2026-12-18
- **How:** Every setting the server needs is read in `loadConfig` and is required: a missing or empty one throws, naming the variable, and the process exits before it listens. No `process.env.X || '...'`. Compose files interpolate with `${VAR:?message}`, so a missing secret or image tag stops `docker compose` instead of running with an empty value. Non-secret facts of the image (`NODE_ENV=production`) are set in the `Dockerfile`; secrets only in the server's `.env`.
- **Example:** `server/src/config.ts`, `server/test/config.test.ts`, `docker-compose.prod.yml`, `docker-compose.yml`
- **Source:** Lab 2 part A rule 4 and part F; deploy plan (user, 2026-12-18)

## PATTERN-003 · Clean shutdown: close on SIGTERM and SIGINT, init in the container
- **Status:** candidate
- **Date:** 2026-12-21
- **How:** A long-running Node process handles `SIGTERM` and `SIGINT` once: it closes the Fastify app (requests in progress finish), then ends the database pool, and lets the process exit by itself with code 0; no `process.exit`. Every Node service in `docker-compose.prod.yml` has `init: true`, so PID 1 passes signals on. The test starts the real entry point as a child process, sends the signal after a query, and expects exit code 0 and no killing signal.
- **Example:** `server/src/index.ts`, `server/test/shutdown.test.ts`, `docker-compose.prod.yml`
- **Source:** review of PR #6, finding #3 (user, 2026-12-21)
