# Architecture — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> How this repo is built, generated from the code at backfill and kept current by
> whoever changes the structure. The code wins: when this page is wrong, fix it.
<!-- graffino-agentic:end -->

## Overview
Planned, not built yet (no code at setup). A React client talks to a Fastify API;
the API uses PostgreSQL, S3-compatible storage for documents and SMTP for email.

```text
client (React + Vite) --HTTP--> server (Fastify) --SQL--> PostgreSQL 16
                                   |--> S3-compatible storage (MinIO locally)
                                   |--> SMTP via nodemailer (Mailpit locally)
shared/ = types and validation used by both
```

## Parts
| Part | Path | Responsibility | Talks to |
|---|---|---|---|
| Client | `client/` (planned) | UI for student, instructor, admin | server |
| Server | `server/` (planned) | API, auth, scheduling rules, migrations | Postgres, S3, SMTP |
| Shared | `shared/` (planned) | shared types and schemas | client, server |

## Data flow, state, configuration
Not written yet. Fill these when the first code exists (D-001 to D-010 give the choices).

## Build, deploy, runtime
Local: Docker Compose (Postgres, MinIO, Mailpit). CI: GitHub Actions (D-010). Deploy: see Q-003.

## Boundaries
Sessions in Postgres with an httpOnly cookie (D-005). Three roles: student, instructor, admin.
