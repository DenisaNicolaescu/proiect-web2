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
- D-008 · Documents in S3-compatible object storage
- D-009 · Local environment and CI

---

## D-001 · Monorepo: TypeScript with npm workspaces
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** The repo is one TypeScript monorepo with npm workspaces `server/`, `client/`, `shared/`. Types and validation shared by both sides live in `shared/`.
- **Why:** Same stack as the owner's P08 project; one place for types used by API and UI.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-002 · No ORM: plain SQL with node-pg-migrate
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** Database access and schema changes are plain SQL; migrations use `node-pg-migrate` with SQL. No ORM.
- **Why:** Why: inferred — the scheduling and legal-hours rules need exact SQL control (constraints, exclusion). Same as P08.
- **Rejected:** An ORM (not stated).
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-003 · PostgreSQL 16 with btree_gist
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** The database is PostgreSQL 16 with the `btree_gist` extension enabled.
- **Why:** Why: inferred — `btree_gist` allows exclusion constraints that prevent overlapping bookings of one instructor or car. Not stated by the user.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-004 · Server: Fastify with validation schemas
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** The API is Node.js + Fastify. Every route declares validation schemas for its input.
- **Why:** Stated by the user; reason not given.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-005 · Auth: Postgres sessions, httpOnly cookie, scrypt
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** Login uses sessions stored in Postgres, sent in an httpOnly cookie. Passwords are hashed with scrypt. Email goes through nodemailer.
- **Why:** Why: inferred — server-side sessions can be revoked, and an httpOnly cookie is not readable by page scripts.
- **Rejected:** Token-based auth (not stated).
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-006 · Client: React + Vite, CSS variables, no Tailwind
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** The client is React + Vite. Styling uses CSS variables (tokens). Tailwind is not used.
- **Why:** Stated by the user; the design tokens live as CSS variables (see `docs/design/DESIGN.md`).
- **Rejected:** Tailwind.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-007 · Tests: Vitest on a real Postgres, Playwright for end to end
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** Server and data tests run with Vitest against a real PostgreSQL, never a mock. End-to-end tests use Playwright.
- **Why:** Why: inferred — the rules live in SQL constraints, which a mock cannot test.
- **Rejected:** Mocked database.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-008 · Documents in S3-compatible object storage
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** Student documents are stored in S3-compatible object storage; MinIO runs locally.
- **Why:** Stated by the user.
- **Rejected:** Files in the database or on disk (not stated).
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-009 · Local environment and CI
- **Status:** approved
- **Date:** 2026-12-16
- **Rule:** Local services run with Docker Compose: Postgres, MinIO, Mailpit. CI runs on GitHub Actions from the first commit.
- **Why:** Stated by the user.
- **Rejected:** Not stated.
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high
