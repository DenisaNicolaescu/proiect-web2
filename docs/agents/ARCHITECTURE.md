# Architecture — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> How this repo is built, generated from the code at backfill and kept current by
> whoever changes the structure. The code wins: when this page is wrong, fix it.
<!-- graffino-agentic:end -->

## Overview
A React client and a Fastify API over PostgreSQL. Built so far: `GET /health` (C-001),
the first migration, a placeholder page and the deploy (D-011). Still planned: the
client calling the API, Azure Blob Storage for documents (D-012) and SMTP for email.

```text
client (React + Vite) --HTTP--> server (Fastify) --SQL--> PostgreSQL 16
                                   |--> Azure Blob Storage (planned, D-012; Azurite locally)
                                   |--> SMTP via nodemailer (planned; Mailpit locally)
shared/ = types and validation used by both
```

## Parts
| Part | Path | Responsibility | Talks to |
|---|---|---|---|
| Client | `client/` | UI for student, instructor, admin | server |
| Server | `server/` | API, auth, scheduling rules, migrations | Postgres, S3, SMTP |
| Shared | `shared/` | shared types and schemas | client, server |

## Data flow, state, configuration
- Node 26 runs the TypeScript sources directly, so `server/` and `shared/` have no build step: imports carry the `.ts` extension and only erasable syntax is allowed (`tsconfig.base.json`).
- `server/src/index.ts` reads the configuration (`config.ts`: `DATABASE_URL`, `HOST`, `PORT` required; `production` from `NODE_ENV`), then builds the app (`app.ts`) on a `pg` pool (`db.ts`) and listens on `HOST:PORT`. A missing required variable stops it.
- In production the server also serves `client/dist` (`@fastify/static`); in development Vite serves the client.
- Variables live in the root `.env` (template: `.env.example`), also read by Docker Compose.
- Migrations are SQL files in `server/migrations/`.

## Build, deploy, runtime
Local: Docker Compose runs the services (Postgres with databases `app` and `app_test`, Mailpit); the application runs with npm. CI: GitHub Actions (D-010).

Production (D-011, `docs/DEPLOY.md`): one image (`Dockerfile`: client built by Vite, server run by Node from the TypeScript sources, `NODE_ENV=production`, user `node`) on GHCR, tagged with the commit SHA. On the Azure VM, `docker-compose.prod.yml` runs `db` (Postgres 16, volume `pgdata`), `migrate` (one-shot, before `web`), `web` and `caddy` (HTTPS for startauto.duckdns.org). `deploy.yml` deploys after CI passes on `main`.

## Boundaries
Sessions in Postgres with an httpOnly cookie (D-005). Three roles: student, instructor, admin.
