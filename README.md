# Start Auto

Platform for a driving school: students, instructors, cars, sessions, exams and
instalments. "Start Auto" is a provisional name. Requirements: [docs/brief.md](docs/brief.md).

**Live:** https://startauto.duckdns.org (a placeholder page for now). Every merge to `main`
that passes CI is deployed automatically. Setup, secrets and rollback:
[docs/DEPLOY.md](docs/DEPLOY.md).

## Scope

Category B only, approved by the course teacher on 2026-12-17.

## Run it locally

You need Node.js 26 and Docker with Compose.

```bash
cp .env.example .env          # local placeholder values; .env is git-ignored
npm ci
docker compose up -d --wait   # Postgres 16 and Mailpit
npm run migrate               # development database (app)
```

Docker Compose starts only the services. Start the application in two terminals:

```bash
npm run dev:server            # http://localhost:3000/health
npm run dev:client            # http://localhost:5173
```

| Service | Address |
|---|---|
| API | http://localhost:3000 |
| Client | http://localhost:5173 |
| Postgres | `127.0.0.1:5432`, databases `app` and `app_test` |
| Mailpit inbox | http://localhost:8025 (SMTP on port 1025) |

The server stops at start, naming the variable, when a required one is missing.

## Test and check

Tests run on a real Postgres, in the separate `app_test` database (`TEST_DATABASE_URL`).

```bash
npm run migrate:test          # first time and after each new migration
npm test
npm run lint
npm run typecheck
npm run build
```

CI runs the same checks on every push to a branch (not on tags) and every pull
request, plus `npm audit`, the ledger lint, the deliverables check
(`bash scripts/check-deliverables.sh`) and a 500 kB limit on the main client
bundle, before gzip:
[.github/workflows/ci.yml](.github/workflows/ci.yml).

## Stop

```bash
docker compose down           # keeps the data
docker compose down -v        # deletes the local databases
```

`app_test` is created together with the Postgres volume. If it is missing, or you
changed `POSTGRES_PASSWORD`, recreate the volume with `docker compose down -v`.
