# Decisions — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> Constraints the code must obey. Status: `approved` (obey) · `proposed` (do not
> build on it) · `superseded-by <ID>` (kept to explain old code).
> Adding or changing an entry needs the user's OK (AGENTS.md → The gate).
<!-- graffino-agentic:end -->

## Index
- D-001 · Monorepo: TypeScript with npm workspaces
- D-002 · No ORM: plain SQL with node-pg-migrate
- D-003 · PostgreSQL 16 with btree_gist
- D-004 · Server: Fastify with validation schemas
- D-005 · Auth: Postgres sessions, httpOnly cookie, scrypt
- D-006 · Client: React + Vite, CSS variables, no Tailwind
- D-007 · Tests: Vitest on a real Postgres, Playwright for end to end
- D-009 · Local environment with Docker Compose
- D-010 · CI on GitHub Actions as a merge gate
- D-011 · Hosting: Azure for Students VM with Docker Compose + Caddy, deploy from GitHub Actions
- D-012 · Student documents in Azure Blob Storage, Azurite locally

---

## D-001 · Monorepo: TypeScript with npm workspaces
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-16
- **Rule:** The repo is one TypeScript monorepo with npm workspaces `server/`, `client/`, `shared/`. Types and validation shared by both sides live in `shared/`.
- **Why:** Same stack as the owner's P08 project; one place for types used by API and UI.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-002 · No ORM: plain SQL with node-pg-migrate
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-16
- **Rule:** Database access and schema changes are plain SQL; migrations use `node-pg-migrate` with SQL. No ORM.
- **Why:** Why: inferred — the scheduling and legal-hours rules need exact SQL control (constraints, exclusion). Same as P08.
- **Rejected:** An ORM (not stated).
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-003 · PostgreSQL 16 with btree_gist
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-16
- **Rule:** The database is PostgreSQL 16 with the `btree_gist` extension enabled.
- **Why:** Why: inferred — `btree_gist` allows exclusion constraints that prevent overlapping bookings of one instructor or car. Not stated by the user.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-004 · Server: Fastify with validation schemas
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-16
- **Rule:** The API is Node.js + Fastify. Every route declares validation schemas for its input.
- **Why:** Stated by the user; reason not given.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-005 · Auth: Postgres sessions, httpOnly cookie, scrypt
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-16
- **Rule:** Login uses sessions stored in Postgres, sent in an httpOnly cookie. Passwords are hashed with scrypt. Email goes through nodemailer.
- **Why:** Why: inferred — server-side sessions can be revoked, and an httpOnly cookie is not readable by page scripts.
- **Rejected:** Token-based auth (not stated).
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-006 · Client: React + Vite, CSS variables, no Tailwind
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-16
- **Rule:** The client is React + Vite. Styling uses CSS variables (tokens). Tailwind is not used.
- **Why:** Stated by the user; the design tokens live as CSS variables (see `docs/design/DESIGN.md`).
- **Rejected:** Tailwind.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-007 · Tests: Vitest on a real Postgres, Playwright for end to end
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-16
- **Rule:** Server and data tests run with Vitest against a real PostgreSQL, never a mock. End-to-end tests use Playwright.
- **Why:** Why: inferred — the rules live in SQL constraints, which a mock cannot test.
- **Rejected:** Mocked database.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-009 · Local environment with Docker Compose
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** Local services run with Docker Compose: Postgres, Azurite (D-012), Mailpit. (CI is D-010.)
- **Note:** Azurite replaces MinIO (D-012, user, 2026-12-18); it is added to `docker-compose.yml` with the first upload. Compose starts the services only; the application's `Dockerfile` and `docker-compose.prod.yml` belong to the deploy (D-011).
- **Why:** Stated by the user.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-010 · CI on GitHub Actions as a merge gate
- **Status:** approved
- **Date:** 2026-12-16
- **Confirmed:** 2026-12-23
- **Rule:** CI runs on GitHub Actions on `ubuntu-latest` (GitHub-hosted) from the first day, on every push to a branch and every pull request; a tag push runs no CI, so it cannot start a deploy. It runs lint, type-check, build, tests against a real PostgreSQL 16 (service container), `npm audit`, `python3 docs/agents/tools/ledger-lint.py`, the deliverables check (`scripts/check-deliverables.sh`) and a 500 kB limit, before gzip, on the main client bundle. Nothing merges into `main` while CI is red.
- **Why:** On project P08 there was no CI and points were lost on the gate "at least 10 tests pass in CI". Real Postgres follows D-007.
- **Rejected:** Self-hosted Graffino runner (Q-005); a mocked database in CI (D-007).
- **Evidence:** user decision, 2026-12-16 (PROPOSAL approved); answer to Q-005; type-check and build added by the user, 2026-12-16; deliverables check and bundle limit added by the user, 2026-12-17 (PROPOSAL approved); branch pushes only, not tags, by the user in the review of PR #6, 2026-12-21. Workflow: `.github/workflows/ci.yml`.
- **Source:** user · confidence high
- **Enforced by:** the GitHub ruleset `main-ci` on `main`, set by the owner and active since 2026-12-17: a pull request is mandatory and the check `check` must pass before merging.

## D-011 · Hosting: Azure for Students VM with Docker Compose + Caddy, deploy from GitHub Actions
- **Status:** approved
- **Date:** 2026-12-18
- **Rule:** Production runs on an Azure for Students VM (Ubuntu) with Docker Compose and Caddy (automatic HTTPS) at https://startauto.duckdns.org. The image is built in GitHub Actions, tagged with the commit SHA (the version source; no semver) and pushed to GHCR (public package). After CI passes on a push to `main`, `deploy.yml` connects over SSH with a pinned host key and runs compose pull and up; migrations run in the one-shot `migrate` service before `web` starts. Branches: `main` plus feature branches merged by pull request (ruleset `main-ci`). Release = merge to `main`. Secrets live only in `~/startauto/.env` on the VM.
- **Why:** The live URL is a gate (Lab 2, part A; `docs/LESSONS-P1.md` #2). A VM keeps the database, a future worker and the reminder job on one server with a persistent disk; Azure for Students needs no card.
- **Rejected:** Render (free web services sleep, ephemeral disk); Vercel + Neon (no permanent worker for the reminder); AWS Lightsail (credit and card); tunnels to the laptop (forbidden by Lab 2).
- **Evidence:** user decision, 2026-12-18 (PROPOSAL approved, closes Q-003). `Dockerfile`, `docker-compose.prod.yml`, `caddy/Caddyfile`, `.github/workflows/deploy.yml`, `docs/DEPLOY.md`.
- **Source:** user · confidence high

## D-012 · Student documents in Azure Blob Storage, Azurite locally
- **Status:** approved
- **Date:** 2026-12-18
- **Confirmed:** 2026-12-18
- **Rule:** Student documents are stored in Azure Blob Storage, in a private container. Locally Azurite (the official Microsoft emulator) runs in `docker-compose.yml`. Files are reached only through the server, after the authorization check (student and admin only).
- **Why:** The brief asks for documents in object storage. Blob Storage lives apart from the VM (replicated), while a Docker volume dies with the VM and does not meet the brief word for word. MinIO can no longer be pulled (Q-009).
- **Rejected:** A Docker volume on the VM (not object storage, single copy); S3-compatible storage with MinIO (D-008: images unavailable, the `pgsty/minio` fork declined).
- **Evidence:** user decision, 2026-12-18 (PROPOSAL approved, supersedes D-008, closes Q-009). No code yet: nothing is uploaded.
- **Source:** user · confidence high
