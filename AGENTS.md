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
| You need the full requirements (entities, legal rules, roles) | `docs/brief.md` (not written yet: see Q-001) |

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

## 1. What this repo is
P32 from the Web Avansat catalogue: a platform for a real driving school.
Students (cursanți) with a file and progress; scheduling of sessions by instructor
and car; legal rules on hours; exams; payments in instalments.
Roles: student, instructor, admin. The full brief will be `docs/brief.md`.
The repo was empty at setup: no code exists yet.

## 2. Stack and commands
TypeScript, npm workspaces (`server/`, `client/`, `shared/`). Server: Node.js +
Fastify with validation schemas, PostgreSQL 16 (`btree_gist`), `node-pg-migrate`
with plain SQL (no ORM), Postgres sessions with an httpOnly cookie, scrypt,
nodemailer. Client: React + Vite, CSS variables, no Tailwind. Documents in
S3-compatible object storage (MinIO locally). Tests: Vitest on a real Postgres,
Playwright. Local Docker Compose: Postgres, MinIO, Mailpit. CI: GitHub Actions.

No command exists yet (no `package.json`). Not run: nothing to run. When the
scaffold lands, write the exact commands here: install, dev, build, type-check,
lint, test (Vitest), e2e (Playwright), migrate, `docker compose up`, screenshots.
Screenshot tool: Playwright (see Q-004).

## 3. Layout
Planned (D-001); folders do not exist yet:
- `server/` Fastify API, SQL migrations, server tests
- `client/` React + Vite app, CSS variables
- `shared/` types and validation shared by both
- `docs/agents/` ledger and guides · `docs/design/` design system · `docs/brief.md` requirements

## 4. Rules for this repo
- No ORM: SQL is written by hand in migrations and queries (D-002).
- Tests that touch data run on a real Postgres, never a mock (D-007).
- Secrets live in env files that are git-ignored; commit only `.env.example`.

## 5. Release
Not decided: see Q-003 (branches, versioning, deploy). Nobody pushes, tags or
deploys without the user's go.

## 6. Definition of done
- Test command passes (not defined yet: first scaffold task).
- Type-check and build pass (not defined yet).
- Screenshots of every changed screen, light and dark, compared with `docs/design/DESIGN.md`.
- New practices recorded as candidate patterns; open points recorded as Q- entries.
