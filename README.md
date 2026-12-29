# Start Auto

Platform for a driving school: students, instructors, cars, sessions, exams and
instalments. "Start Auto" is a provisional name. Requirements: [docs/brief.md](docs/brief.md).

**Live:** https://startauto.duckdns.org (a placeholder page for now). Every merge to `main`
that passes CI is deployed automatically. Setup, secrets and rollback:
[docs/DEPLOY.md](docs/DEPLOY.md).

## Scope

A web app for Școala de șoferi Rucărean Marius-Alin, a real school with 3 instructors and
3 cars. It replaces booking by phone and counting hours by hand. Category B only, approved
by the course teacher on 2026-12-17. This is the agreed scope; what is built so far is in
[docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

| Role | Can do |
|---|---|
| Student | See hours, payments and what is missing for the exam; upload documents; book and cancel sessions; accept a new slot; confirm an exam |
| Instructor | Enter availability by date; see only their own sessions; confirm or cancel them; write observations; tick skills |
| Admin | Manage accounts, student files, groups and attendance, instructors, cars and maintenance, exam batches, payments, rules and prices |

**Screens (15)**

- Everyone: login; set or reset password.
- Student: home; booking; my sessions; my file and payments.
- Instructor: my calendar; session page.
- Admin: students; student file; groups and attendance; instructors and cars; exam batches;
  rules and prices; week calendar.

**Not in the project:** other licence categories, chat, online payment, SMS, public sign-up,
a minimum of hours outside the locality, ARR or DRPCIV integration, invoices and accounting,
a mobile app, languages other than Romanian, several schools.

The reasons are in [docs/agents/DECISIONS.md](docs/agents/DECISIONS.md) (D-013 to D-057; the
scope is D-049).

## Stack

| Part | Technology |
|---|---|
| Language | TypeScript, npm workspaces (`client/`, `server/`, `shared/`) |
| Client | React, Vite, CSS variables |
| Server | Node.js 26, Fastify with validation schemas |
| Database | PostgreSQL 16 with `btree_gist`; plain SQL migrations with `node-pg-migrate`, no ORM |
| Login | Email and password (scrypt), sessions in Postgres, httpOnly cookie *(planned)* |
| Documents | Azure Blob Storage, Azurite locally *(planned)* |
| Email | nodemailer: Brevo in production *(planned)*, Mailpit locally |
| Tests | Vitest on a real Postgres; Playwright *(planned)* |
| CI and hosting | GitHub Actions; Azure VM with Docker Compose and Caddy, image on GHCR |

## My variables

The values come from the interview ([INTERVIEW.md](INTERVIEW.md)) unless the source says
otherwise. The admin will be able to edit the rule values (D-014).

| Variable | Value | Source |
|---|---|---|
| School | Școala de șoferi Rucărean Marius-Alin, 3 instructors, 3 cars; real schedules in [WEEK.md](WEEK.md) | answers 9, 12, 18 |
| Minimum hours, category B | 24 theory, 30 practice | answers 2, 4 (D-020) |
| Night hours | 2 of the 30 | answer 14 (D-020) |
| When a session counts as night | from 21:00 | starting value, not confirmed by the school (Q-017) |
| Student, per day | at most 2 hours of practice | answer 5 (D-017) |
| Instructor, per day | at most 8 hours; booked blocks count, breaks included | answer 10 (D-017); what counts: own decision (D-027) |
| Break | 10 minutes after 50, or 20 after 50+50; a session takes a 2-hour block | answers 10, 12 (D-017) |
| After a failed practical exam | 15 days and 6 hours of driving | answer 15 (D-021) |
| The 6 hours | on top of the 30 | starting value, not confirmed by the school (Q-018) |
| After a failed theory exam | 15 days, no extra hours | OMAI 268/2010, art. 12 (2) (D-045) |
| Cancellation | at least 24 hours before; otherwise the session is lost | answer 16 (D-022) |
| A lost session | uses up a paid session and adds no hours | starting value, not confirmed by the school (Q-019) |
| Making up a lost session | an extra paid session | own decision (D-043) |
| Instalments | in full, or 3 instalments of 5 sessions each | answer 17 (D-023) |
| Length of a session in the instalment rule | 2 hours | starting value, not confirmed by the school (Q-020) |
| Instalments and booking | the instalment is paid before its sessions are booked | own decision (D-035) |
| New slot after the school cancels | searched up to 14 days ahead | own decision (D-056) |
| Prices | not set; the admin enters them | own decision (D-034) |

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
