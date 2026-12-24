# AGENTS.md — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
## How we work here

**Before any work:** `git fetch --all --prune`, then `git pull --ff-only`. Stop on a
non-fast-forward or on uncommitted changes you did not make.

**Always load** (indexes; open the entry, or its topic file, before you rely on it):
`docs/agents/DECISIONS.md`, `docs/agents/PATTERNS.md`,
`docs/agents/CONTRACTS.md`, `docs/agents/OPEN-QUESTIONS.md`, `CONTEXT.md`.

**Load on demand:**

| When | Load |
|---|---|
| You rely on an entry | the entry, or its topic file under `docs/agents/<kind>/` |
| Structural work | `docs/agents/ARCHITECTURE.md` |
| Old code or a past decision needs explaining | `docs/agents/DECISIONS-SUPERSEDED.md`, `PATTERNS-SUPERSEDED.md` (never obeyed) |
| UI work | `docs/design/DESIGN.md`, `docs/design/registry.yaml` |
| You need the full requirements (entities, legal rules, roles) | `docs/brief.md` |

**Flow:** a change to more than a few lines, or one with a design choice, starts with
`/plan`. The approved plan runs with `/build`. Small fixes go straight to build, with
tests first where tests exist.

### The gate
Ask yourself: **does this change something already approved?**
- **Do, then report:** add a `candidate` pattern; add or answer an open question
  (only with an answer the user gave); write a `Proposed answer` the evidence
  supports (the question stays `investigating` until the user confirms it); fix a
  typo, link or moved path; code that follows the approved entries.
- **Propose and wait:** change, supersede or delete an `approved` pattern or
  decision; promote `candidate → approved`; add a decision; code that contradicts an
  entry. Use this shape, then stop:

```text
PROPOSAL: <add-decision | change | supersede | promote | delete>
- Existing: <ID and what it says, or "none">
- Proposed: <the new rule>
- Why now: <what changed>
- Impact: <files that follow the old rule>
- If approved: <old ID> → superseded-by <new ID> (kept, not deleted)
```
Before you propose, check `docs/agents/REJECTED.md`: never re-propose a rejected item
without new evidence. A rejected proposal is added there with the reason.

### Hard rules
- Build only from `approved` entries. Unanswered means out of scope: record a Q-,
  never invent a value, a requirement or a behaviour.
- Add nothing nobody asked for. Note it as a suggestion instead.
- Build the smallest change that meets the approved criteria, reusing existing code.
  A new abstraction, dependency, configuration option, extension point or broad
  refactor needs a concrete reason today. Never at the cost of tests or error handling.
- Tests first where the repo has tests. Never change what an existing test asserts
  to make code pass; an assertion you think is wrong goes to the user.
- Never write a secret, token, password or personal data into a file, commit or log.
- Never push, tag, release, or deploy without the user's go for that action.
- When you cite past work, label the intent: **replicate** (only for an `approved`
  pattern) or **for awareness only**. History is not a template.
- The code wins over any document. When they disagree, say so and fix the document.
- Report honestly: a failed check is reported with its output; a skipped step is
  named with its reason.

### Ledger rules
- IDs are one sequence per kind in this repo: `D-`, `PATTERN-`, `C-`, `Q-`. Never renumber.
- A provided contract (C-) lives here only; consumers link to it. Changing one is a
  PROPOSAL, and the plan names the consumer files too.
- Superseded entries stay (`status: superseded-by <ID>`) so old code stays explainable.
  Their index lines live in `DECISIONS-SUPERSEDED.md` / `PATTERNS-SUPERSEDED.md`, not
  in the always-loaded indexes; the lint (`--fix`) moves them.
- After any ledger change: `python3 docs/agents/tools/ledger-lint.py --fix` (next free
  ID: `--next D`). It must pass.
- **Confirmed:** when the user confirms an entry in a plan, set `- **Confirmed:** <date>`
  on it. Any edit to an entry removes its Confirmed line.
- A new reusable practice becomes a `candidate` pattern in the same session.
- A settled constraint becomes a decision PROPOSAL in the same session.
<!-- graffino-agentic:end -->

## Reguli de curs
At every `/plan` and every `/build`, read these five files in full:
- `docs/brief.md`: the project sheet (P32)
- `docs/catalog-rules.md`: the general rules of the course catalogue
- `docs/lab2.md`: the rules of Laborator 2
- `docs/LESSONS-P1.md`: the lessons from the first project (P08)
- `docs/REVIEW-P1.md`: the review of the Proiectul I report, checked against the P1 code

They take priority over the rest of this file and over the skills on **deliverables,
file names and formats**.

## 1. What this repo is
P32 from the Web Avansat catalogue: a platform for a real driving school.
Students (cursanți) with a file and progress; scheduling of sessions by instructor
and car; legal rules on hours; exams; payments in instalments.
Roles: student, instructor, admin. The full brief is `docs/brief.md`.
Built so far: the scaffold (health route, first migration, placeholder page, CI) and the
deploy pipeline (`docs/DEPLOY.md`, D-011).

## 2. Stack and commands
TypeScript, npm workspaces (`server/`, `client/`, `shared/`). Server: Node.js +
Fastify with validation schemas, PostgreSQL 16 (`btree_gist`), `node-pg-migrate`
with plain SQL (no ORM), Postgres sessions with an httpOnly cookie, scrypt,
nodemailer. Client: React + Vite, CSS variables, no Tailwind. Documents in Azure
Blob Storage, Azurite locally (D-012, not set up yet). Tests: Vitest on a real
Postgres, Playwright (not set up yet). Local Docker Compose: Postgres, Mailpit.
CI: GitHub Actions. Production: Azure VM with Docker Compose + Caddy, image on GHCR
(D-011).
TypeScript stays on 6.0 until `typescript-eslint` supports 7.

Run from the repo root, on Node 26, with `.env` copied from `.env.example`:

| What | Command |
|---|---|
| Install | `npm ci` |
| Services | `docker compose up -d --wait` |
| Migrate | `npm run migrate` (development) · `npm run migrate:test` (test database) |
| Dev | `npm run dev:server` · `npm run dev:client` |
| Test (Vitest) | `npm test` |
| Lint · type-check · build | `npm run lint` · `npm run typecheck` · `npm run build` |
| Production image | `docker build -t startauto:local .` (deploy itself is automatic: `docs/DEPLOY.md`) |

Not defined yet: e2e and screenshots (Playwright, see Q-004).

## 3. Layout
- `server/` Fastify API, SQL migrations, server tests
- `client/` React + Vite app, CSS variables
- `shared/` types and validation shared by both
- `docker/` files mounted by `docker-compose.yml` · `.github/workflows/` CI
- `scripts/` checks that CI runs
- `docs/agents/` ledger and guides · `docs/design/` design system · `docs/brief.md` requirements

## 4. Rules for this repo
- No ORM: SQL is written by hand in migrations and queries (D-002).
- Tests that touch data run on a real Postgres, never a mock (D-007), in the
  separate `app_test` database (`TEST_DATABASE_URL`), never the development one.
- Secrets live in env files that are git-ignored; commit only `.env.example`.

## 5. Release
D-011: feature branches merged into `main` by pull request; a merge to `main` that
passes CI deploys automatically to https://startauto.duckdns.org (`deploy.yml`). The
version is the commit SHA (image tag on GHCR). Steps and rollback: `docs/DEPLOY.md`.
Nobody pushes, merges or deploys without the user's go.

## 6. Definition of done
- `npm test` passes.
- `npm run lint`, `npm run typecheck` and `npm run build` pass.
- Screenshots of every changed screen, light and dark, compared with `docs/design/DESIGN.md`.
- New practices recorded as candidate patterns; open points recorded as Q- entries.
