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
- D-013 · Category B only
- D-014 · Rule values are data; unconfirmed ones are marked
- D-015 · Documents of the student file
- D-016 · Theory by group, practice by booking
- D-017 · Session block and daily limits
- D-018 · Instructor availability by date
- D-019 · Cars and maintenance
- D-020 · Ready for the exam
- D-021 · After a failed practical exam
- D-022 · Cancellation by the student
- D-023 · Payment in full or in 3 instalments
- D-024 · No chat for now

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

## D-013 · Category B only
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The app covers category B only. Student and car keep a category field, because a booking must still check that they match (W-06).
- **Why:** The school trains for category B only, and the course teacher approved staying on it.
- **Rejected:** Not stated.
- **Evidence:** course teacher's approval by email, 2026-12-17 (`INTERVIEW.md`, "Decizii de scope după interviu"); not one of the 18 answers. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-014 · Rule values are data; unconfirmed ones are marked
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The hour, exam, cancellation and instalment values are stored in the database and the admin can edit them. Each has a source: "school" (with the answer number) or "starting value, not confirmed by the school". Building may go on with the starting values written in Q-017 to Q-033 while those questions stay unanswered. Where a question gives no starting value, none is invented.
- **Why:** The brief asks for rules as data that the admin edits (T-04); the school left some points unspecified, and they must not pass as its rules.
- **Rejected:** Not stated.
- **Evidence:** `docs/brief.md`; `INTERVIEW.md`, "Ce rămâne neclar" (answers 14-17); starting values extended from Q-017 to Q-020 to the later questions by the user at approval. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-015 · Documents of the student file
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** To start the course: medical certificate, psychological certificate, criminal record, identity card. For DRPCIV: school record, copy of the identity card, request to the commander, criminal record, licence fee. The app shows what is missing from each list. Open: Q-026.
- **Why:** The school asks for the first list before the course; DRPCIV asks for the second.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 1 and 7. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-016 · Theory by group, practice by booking
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Theory (24 hours) follows the schedule of the student's group and is not booked. Only driving sessions are booked, in the app instead of by phone. Open: Q-021, Q-022.
- **Why:** The group's schedule is fixed for everyone in it; practice is arranged between instructor and student.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 2, 3 and 11; `WEEK.md`, section 1. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-017 · Session block and daily limits
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** A booking takes a 2-hour block: 1h40 of driving and a 20-minute break. A student has at most 2 hours of practice a day; an instructor at most 8 hours a day. The minimum break is 10 minutes after 50, or 20 after 50+50. Open: Q-023; Q-020 for instalments only.
- **Why:** These are the school's limits and the way its instructor plans a day.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 5, 10 and 12. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-018 · Instructor availability by date
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Instructors enter availability per date, not as a fixed weekly template. An exam is a block in the instructor's calendar and no session can overlap it. Open: Q-024.
- **Why:** The school says a fixed practice schedule would not be kept even 50%; a plan holds for 2-3 days at most.
- **Rejected:** A fixed weekly template.
- **Evidence:** `INTERVIEW.md`, answers 11 and 12; `WEEK.md`, section 3. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-019 · Cars and maintenance
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Only an authorised school car that is free can be booked. A car in ITP or service takes no sessions. Sessions already booked on it are cancelled, with a proposed new slot (M-07). Open: Q-025.
- **Why:** The school does not schedule students on a car in ITP or service. What happens to sessions already booked comes from the brief, not from the school.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 6 and 18; `docs/brief.md` (notifications). User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-020 · Ready for the exam
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** From the school: 24 hours of theory and 30 of practice, of which 2 at night. From the brief: all skills ticked, file complete, payments up to date. Hours outside the locality are not a condition. Open: Q-017, Q-026, Q-027.
- **Why:** The school calls a student ready after all the hours; the brief adds the other conditions. For hours outside the locality the school said "nu e specificat".
- **Rejected:** A minimum of hours outside the locality (W-05).
- **Evidence:** `INTERVIEW.md`, answers 2, 4, 8 and 14; `docs/brief.md` (twist). User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-021 · After a failed practical exam
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The student can be scheduled again after 15 days and after 6 more hours of driving; both conditions are required. Open: Q-018, Q-028, Q-029, Q-030.
- **Why:** It is the school's rule.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answer 15. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-022 · Cancellation by the student
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** A student can cancel up to 24 hours before the session. After that, or without notice, the session is lost. Open: Q-019, Q-032.
- **Why:** It is the school's policy.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answer 16. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-023 · Payment in full or in 3 instalments
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Payment is in full or in 3 instalments, at the 1st, 5th and 10th session. Each instalment covers 5 sessions; with n paid, at most 5 × n sessions are covered. Open: Q-007, Q-019, Q-020, Q-030, Q-031.
- **Why:** The school ties the practice sessions to the instalments paid.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answer 17. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-024 · No chat for now
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The chat the school suggested is out of scope and optional, only if time remains. The instructor's observations on a session stay in scope. Open: Q-033, Q-034.
- **Why:** The observations are already in the requirements; the lab teacher confirmed that the chat is optional.
- **Rejected:** Building the chat now.
- **Evidence:** `INTERVIEW.md`, answer 13 and "Decizii de scope după interviu" (lab teacher, 2026-12-17). User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high
