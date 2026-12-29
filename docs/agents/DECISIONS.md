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
- D-025 · Theory before practice
- D-026 · Missed theory classes
- D-027 · What counts in the instructor's 8 hours
- D-028 · Booking window
- D-029 · No fixed instructor-car pairs
- D-030 · Complete file for the exam
- D-031 · Skills list
- D-033 · Counting the 15 days after a failed practical exam
- D-034 · Prices are entered by the admin
- D-035 · Payment before booking
- D-036 · Late cancellation and lateness
- D-037 · Who reads the observations
- D-038 · Instructors and cars in the seed
- D-039 · Payments recorded by hand
- D-040 · Login with email and password
- D-041 · Notifications by email through Brevo
- D-042 · Accounts created by the admin, one role each
- D-043 · A lost session is made up with an extra paid session
- D-044 · Order of the exams
- D-045 · After a failed theory exam: 15 days
- D-046 · Rescheduling when the school cancels
- D-047 · Exam batches
- D-048 · Student calendar and preferred instructor
- D-049 · Scope: screens and exclusions
- D-050 · Student documents stay until the admin deletes them
- D-051 · Double booking is blocked in Postgres
- D-052 · Time zone Europe/Bucharest
- D-053 · Reminders run in a separate worker
- D-054 · API documentation generated from the schemas
- D-055 · Rate limits kept in Postgres
- D-056 · How far ahead a new slot is proposed
- D-057 · Sender of the production emails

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
- **Rule:** The hour, exam, cancellation and instalment values are stored in the database and the admin can edit them. Each has a source: "school" (with the answer number), "own decision, not confirmed by the school" or "starting value, not confirmed by the school". Building may go on with the starting values written in Q-017 to Q-020 while those questions stay unanswered. Where a question gives no starting value, none is invented.
- **Why:** The brief asks for rules as data that the admin edits (T-04); the school left some points unspecified, and they must not pass as its rules.
- **Rejected:** Not stated.
- **Evidence:** `docs/brief.md`; `INTERVIEW.md`, "Ce rămâne neclar" (answers 14-17); User decision, 2026-12-28 (PROPOSAL approved; the extension from Q-020 to Q-033 approved separately, the same day; the source "own decision" added and the starting values limited to Q-017 to Q-020, PROPOSAL approved, the same day).
- **Source:** user · confidence high

## D-015 · Documents of the student file
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** To start the course: medical certificate, psychological certificate, criminal record, identity card. For DRPCIV: school record, copy of the identity card, request to the commander, criminal record, licence fee. The app shows what is missing from each list.
- **Why:** The school asks for the first list before the course; DRPCIV asks for the second.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 1 and 7. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-016 · Theory by group, practice by booking
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Theory (24 hours) follows the schedule of the student's group and is not booked. Only driving sessions are booked, in the app instead of by phone.
- **Why:** The group's schedule is fixed for everyone in it; practice is arranged between instructor and student.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 2, 3 and 11; `WEEK.md`, section 1. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-017 · Session block and daily limits
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** A booking takes a 2-hour block: 1h40 of driving and a 20-minute break. A student has at most 2 hours of practice a day; an instructor at most 8 hours a day. The minimum break is 10 minutes after 50, or 20 after 50+50. Open: Q-020, for instalments only.
- **Why:** These are the school's limits and the way its instructor plans a day.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 5, 10 and 12. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-018 · Instructor availability by date
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Instructors enter availability per date, not as a fixed weekly template. An exam is a block in the instructor's calendar and no session can overlap it.
- **Why:** The school says a fixed practice schedule would not be kept even 50%; a plan holds for 2-3 days at most.
- **Rejected:** A fixed weekly template.
- **Evidence:** `INTERVIEW.md`, answers 11 and 12; `WEEK.md`, section 3. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-019 · Cars and maintenance
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Only an authorised school car that is free can be booked. A car in ITP or service takes no sessions. Sessions already booked on it are cancelled, with a proposed new slot (M-07).
- **Why:** The school does not schedule students on a car in ITP or service. What happens to sessions already booked comes from the brief, not from the school.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answers 6 and 18; `docs/brief.md` (notifications). User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-020 · Ready for the exam
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** From the school: 24 hours of theory and 30 of practice, of which 2 at night. From the brief: all skills ticked, file complete, payments up to date. Hours outside the locality are not a condition. Open: Q-017.
- **Why:** The school calls a student ready after all the hours; the brief adds the other conditions. For hours outside the locality the school said "nu e specificat".
- **Rejected:** A minimum of hours outside the locality (W-05).
- **Evidence:** `INTERVIEW.md`, answers 2, 4, 8 and 14; `docs/brief.md` (twist). User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-021 · After a failed practical exam
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The student can be scheduled again after 15 days and after 6 more hours of driving; both conditions are required. Open: Q-018.
- **Why:** It is the school's rule.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answer 15. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-022 · Cancellation by the student
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** A student can cancel up to 24 hours before the session. After that, or without notice, the session is lost. Open: Q-019.
- **Why:** It is the school's policy.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answer 16. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-023 · Payment in full or in 3 instalments
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Payment is in full or in 3 instalments, at the 1st, 5th and 10th session. Each instalment covers 5 sessions; with n paid, at most 5 × n sessions are covered. Open: Q-019, Q-020.
- **Why:** The school ties the practice sessions to the instalments paid.
- **Rejected:** Not stated.
- **Evidence:** `INTERVIEW.md`, answer 17. User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-024 · No chat for now
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The chat the school suggested is out of scope and optional, only if time remains. The instructor's observations on a session stay in scope. Login: D-040.
- **Why:** The observations are already in the requirements; the lab teacher confirmed that the chat is optional.
- **Rejected:** Building the chat now.
- **Evidence:** `INTERVIEW.md`, answer 13 and "Decizii de scope după interviu" (lab teacher, 2026-12-17). User decision, 2026-12-28 (PROPOSAL approved).
- **Source:** user · confidence high

## D-025 · Theory before practice
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Driving sessions can be booked only after the 24 theory hours are done. The admin can switch the rule on or off.
- **Why:** It follows the order of the states in the brief.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-021. Context: `docs/brief.md` (states of the student file).
- **Source:** own decision (user), not from the interview · confidence high

## D-026 · Missed theory classes
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Missed theory hours do not count as done; the student makes them up with another group. The admin records attendance. The admin can edit the 24-hour minimum.
- **Why:** The exam requires all the theory hours, so a missed hour cannot count as done.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-022. Context: `INTERVIEW.md`, answer 8 (all theory hours needed).
- **Source:** own decision (user), not from the interview · confidence high

## D-027 · What counts in the instructor's 8 hours
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Booked 2-hour blocks count, breaks included, so at most 4 sessions a day. Time at an exam does not count, but it still blocks the calendar (D-018). The admin can edit the 8-hour limit.
- **Why:** The brief limits driving hours, and whole blocks are simple to check.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-023. Context: `docs/brief.md` (twist).
- **Source:** own decision (user), not from the interview · confidence high

## D-028 · Booking window
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Sessions are Monday to Saturday; the first starts at 08:00 and the last ends at 23:00. A student books at most 3 calendar days ahead. The admin can edit the days, the hours and the number of days.
- **Why:** It fits the real sessions of student C1 and the school's remark that a plan holds for 2-3 days.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-024. Context: `WEEK.md`, section 2; `INTERVIEW.md`, answers 11 and 12 (starting points, not rules of the school).
- **Source:** own decision (user), not from the interview · confidence high

## D-029 · No fixed instructor-car pairs
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** An instructor can use any free car of the right category; the server assigns one at booking. This is how booking works, not a value the admin edits.
- **Why:** One car in maintenance does not block an instructor.
- **Rejected:** Fixed pairs.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-025. Context: `docs/brief.md` (a slot is an instructor and a car free at the same time).
- **Source:** own decision (user), not from the interview · confidence high

## D-030 · Complete file for the exam
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Every document on both lists of D-015 is required. The criminal record and the identity card are uploaded once and count for both lists. The admin can edit the list.
- **Why:** It covers everything the school named without asking for the same document twice.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-026. Context: `INTERVIEW.md`, answers 1 and 7 (the two lists).
- **Source:** own decision (user), not from the interview · confidence high

## D-031 · Skills list
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The list starts with lateral parking and roundabout, both required for the exam. The admin can edit the list.
- **Why:** They are the only two skills the brief names, so none is invented.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-027. Context: `docs/brief.md` (progress).
- **Source:** own decision (user), not from the interview · confidence high

## D-033 · Counting the 15 days after a failed practical exam
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The new exam date is at least 15 days after the date of the failed exam, the 15th day included. Both conditions of D-021, the days and the 6 hours, apply again after each failure. The admin can edit the number of days.
- **Why:** Counting from one exam date to the next gives a clear limit to test.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-029. Context: `INTERVIEW.md`, answer 15 (the 15 days).
- **Source:** own decision (user), not from the interview · confidence high

## D-034 · Prices are entered by the admin
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The admin enters the total, the instalments and the price of the 6 extra hours after a failed practical exam; until then the app shows them as not set. The 6 hours are paid separately, before they are booked. The admin can edit all the amounts and whether the extra hours are paid separately.
- **Why:** The 3 instalments cover only the 15 sessions, and no price is invented.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-030. Context: `INTERVIEW.md`, answer 17 (3 instalments, 5 sessions each).
- **Source:** own decision (user), not from the interview · confidence high

## D-035 · Payment before booking
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The instalment is paid before the sessions it covers are booked: sessions 1-5 need the first, 6-10 the second, 11-15 the third. The admin can switch the rule on or off.
- **Why:** The brief blocks a booking when the due instalment is unpaid and asks for a configurable rule.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-031. Context: `docs/brief.md` (payments).
- **Source:** own decision (user), not from the interview · confidence high

## D-036 · Late cancellation and lateness
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The 24-hour rule of D-022 has no exceptions, and being late has no automatic effect. The admin can edit the 24 hours.
- **Why:** The app cannot verify an illness or a traffic delay.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-032. Context: `INTERVIEW.md`, answers 13 and 16 (the situations and the rule).
- **Source:** own decision (user), not from the interview · confidence high

## D-037 · Who reads the observations
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** A student reads the observations on their own sessions, an instructor those on the sessions they teach, and the admin all of them. This is access control, fixed in code and tested, not a value the admin edits.
- **Why:** A wrong setting could expose one student's observations to another.
- **Rejected:** Observations access as an admin setting.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-033. Context: `docs/REQUIREMENTS.md`, M-08 (an instructor sees only their own sessions).
- **Source:** own decision (user), not from the interview · confidence high

## D-038 · Instructors and cars in the seed
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** Instructors are named I1, I2, I3 and cars "Mașina 1", "Mașina 2", "Mașina 3", with no number plates. All seeded sessions get I1 and Mașina 1. The seed and `WEEK.md` say that this assignment is the author's choice, not real data.
- **Why:** The real sessions do not overlap, so one pair is enough.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-035. Context: `INTERVIEW.md`, answer 18 (3 instructors, 3 cars); `WEEK.md`, sections 2 and 3.
- **Source:** own decision (user), not from the interview · confidence high

## D-039 · Payments recorded by hand
- **Status:** approved
- **Date:** 2026-12-28
- **Rule:** The admin records each payment by hand: amount, date, instalment. There is no online payment provider.
- **Why:** The brief asks for a payment plan, payments received and arrears, not for online payment.
- **Rejected:** An online payment provider.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-007. Context: `docs/brief.md` (payments).
- **Source:** own decision (user), not from the interview · confidence high

## D-040 · Login with email and password
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Every role logs in with an email address and a password. There is no login by phone number or code.
- **Why:** One address serves login, password reset and notifications (D-041), and it fits D-005.
- **Rejected:** Phone and password; one-time SMS code; email or phone. The school suggested "nr de telefon sau cod".
- **Evidence:** own decision (user, 2026-12-29, PROPOSAL approved), closes Q-034. Context: `INTERVIEW.md`, answer 13 (the suggestion).
- **Source:** own decision (user), not from the interview · confidence high

## D-041 · Notifications by email through Brevo
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Production notifications (reminder, cancellation with a proposed slot) go out by email only, through Brevo, sent with nodemailer. Locally email goes to Mailpit; CI sends no real email. Sender: D-057.
- **Why:** Every account has an email address (D-040), and one channel is less to build and keep working.
- **Rejected:** SMS via SMSLink.ro; both channels; a list of notifications in the app.
- **Evidence:** own decision (user, 2026-12-29, PROPOSAL approved), closes Q-008. Context: `docs/brief.md` (notifications).
- **Source:** own decision (user), not from the interview · confidence high

## D-042 · Accounts created by the admin, one role each
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The admin creates every account; there is no public sign-up. The person sets the password from a link sent by email. An account has exactly one role; the owner, who is also an instructor, has two accounts with different emails.
- **Why:** Nobody outside the school gets in, and permission checks stay simple.
- **Rejected:** Public sign-up, with or without approval; several roles on one account.
- **Evidence:** own decision (user, 2026-12-29, PROPOSAL approved). Context: `INTERVIEW.md`, header (the owner is also an instructor); `docs/brief.md` (roles).
- **Source:** own decision (user), not from the interview · confidence high

## D-043 · A lost session is made up with an extra paid session
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** A student who lost a session through a late cancellation can pay for an extra session, at a price the admin sets; it shows as not set until then. The recorded payment allows one more booking.
- **Why:** The 3 instalments cover exactly 15 sessions (30 hours), so without it a student with a lost session could never reach 30 hours. It extends D-034.
- **Rejected:** A free session given by the admin; not using up the lost session.
- **Evidence:** own decision (user, 2026-12-29, PROPOSAL approved). Context: `INTERVIEW.md`, answers 4, 16 and 17. It relies on the starting value of Q-019.
- **Source:** own decision (user), not from the interview · confidence high

## D-044 · Order of the exams
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The conditions of D-020 are required for the theory exam. The practical exam also requires the theory exam passed.
- **Why:** The order is the legal procedure: the two tests are taken "succesiv", on different days, and those who pass theory are scheduled for the practical. Asking for all 30 practice hours before the theory exam is the user's own decision, based on the school's "gata de examen".
- **Rejected:** Ready for the practical exam only; not tracking the theory exam.
- **Evidence:** OMAI 268/2010, consolidated with Order 69/2026, https://legislatie.just.ro/Public/DetaliiDocument/124490 (read 2026-12-29), art. 3^1 (1) and art. 8 (5), for the order; `INTERVIEW.md`, answer 8. User decision, 2026-12-29 (PROPOSAL approved).
- **Source:** official text for the order; own decision (user) for the hours · confidence high

## D-045 · After a failed theory exam: 15 days
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The new theory exam is at least 15 days after the failed one, the 15th day included, with 0 extra hours. The admin can edit both values.
- **Why:** The order allows a new exam "numai după o perioadă de cel puțin 15 zile de la data declarării ca «respins»". It asks for no extra hours after the theory exam.
- **Rejected:** 0 days (D-032), which contradicts the order; a floor of 15 days that the admin cannot lower.
- **Evidence:** OMAI 268/2010, consolidated with Order 69/2026, https://legislatie.just.ro/Public/DetaliiDocument/124490 (read 2026-12-29), art. 12 (2). User decision, 2026-12-29 (PROPOSAL approved), supersedes D-032. Counting the 15th day follows D-033.
- **Source:** official text (15 days); own decision (user) for the rest · confidence high

## D-046 · Rescheduling when the school cancels
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** When an instructor cancels or a car goes into maintenance, the session is not lost and stays paid. The app proposes the first valid slot, by email and in the app, with "accept" and "choose another". The slot is not held: accepting runs the full booking check again, and if the slot is taken the app proposes the next one. Search window: D-056.
- **Why:** The brief asks for an automatic proposal; an unheld slot needs no expiry and blocks nobody.
- **Rejected:** A held slot; three proposals; automatic rebooking.
- **Evidence:** own decision (user, 2026-12-29, PROPOSAL approved). Context: `docs/brief.md` (notifications, Definition of Done); extends D-019.
- **Source:** own decision (user), not from the interview · confidence high

## D-047 · Exam batches
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The admin creates a batch (date, theory or practical, places, and the instructor for a practical one) and adds only students who may take that exam (D-044). The student confirms or declines in the app. The admin records passed or failed.
- **Why:** The brief asks for batches, confirmation and a result, without saying who does what.
- **Rejected:** The student asks and the admin confirms; the admin does everything.
- **Evidence:** own decision (user, 2026-12-29, PROPOSAL approved). Context: `docs/brief.md` (exam scheduling); the instructor's calendar is blocked by D-018.
- **Source:** own decision (user), not from the interview · confidence high

## D-048 · Student calendar and preferred instructor
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The student's calendar is made of their own sessions, exams and theory classes; at any other time they count as free. Slots with the preferred instructor come first, and other instructors are allowed. A proposed new slot (D-046) tries the preferred instructor first.
- **Why:** The app already has this data, so the student fills in nothing.
- **Rejected:** Busy or free times entered by the student; booking only with the preferred instructor; the preference as information only.
- **Evidence:** own decision (user, 2026-12-29, PROPOSAL approved). Context: `docs/brief.md` (three calendars, preferred instructor).
- **Source:** own decision (user), not from the interview · confidence high

## D-049 · Scope: screens and exclusions
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** 15 screens. Everyone: login, set or reset password. Student: home, booking, my sessions, my file and payments. Instructor: my calendar, session page. Admin: students, student file, groups and attendance, instructors and cars, exam batches, rules and prices, week calendar. Not in the project: ARR or DRPCIV integration, invoices and accounting, a mobile app, languages other than Romanian, several schools, SMS, public sign-up; and, from earlier decisions, other categories (D-013), chat (D-024), online payment (D-039), a minimum of hours outside the locality (D-020).
- **Why:** Each screen serves a must of the brief or a decision, except the week calendar, which the user added.
- **Rejected:** Not stated.
- **Evidence:** user decision, 2026-12-29 (PROPOSAL approved); `docs/brief.md`; the scope section of `README.md`.
- **Source:** own decision (user), not from the interview · confidence high

## D-050 · Student documents stay until the admin deletes them
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Documents in the student file are never deleted automatically. They stay until the admin deletes them; a student can ask for deletion.
- **Why:** No automatic rule can remove a document that is still needed.
- **Rejected:** Automatic deletion when the course ends (the first proposal, 2026-12-29).
- **Evidence:** own decision (user, 2026-12-29), closes Q-037. Context: D-012, D-015; the school was not asked.
- **Source:** own decision (user), not from the interview · confidence high

## D-051 · Double booking is blocked in Postgres
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Exclusion constraints on the time ranges of the car, the instructor and the student stop overlapping sessions, inside the booking transaction. A check in code alone is not enough.
- **Why:** Two bookings at the same moment can both pass a check in code; the constraint lets only one succeed.
- **Rejected:** Not stated.
- **Evidence:** user decision, 2026-12-29 (PROPOSAL approved). Context: `docs/brief.md` (transactional booking, concurrency test); D-003. No code yet.
- **Source:** user · confidence high

## D-052 · Time zone Europe/Bucharest
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Times are stored as `timestamptz`. Days, hours and limits are computed in Europe/Bucharest, including on the days the clock changes.
- **Why:** Daily limits, night hours and the 24-hour rule depend on local time, whatever the time zone of the server.
- **Rejected:** Not stated.
- **Evidence:** user decision, 2026-12-29 (PROPOSAL approved). Context: `docs/lab2.md`, part E (clock-change tests). No code yet.
- **Source:** user · confidence high

## D-053 · Reminders run in a separate worker
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The reminder job runs in its own worker container on the VM. A unique row per notification makes two simultaneous runs send one email.
- **Why:** The job must run in production without a laptop, and never send twice.
- **Rejected:** Not stated.
- **Evidence:** user decision, 2026-12-29 (PROPOSAL approved). Context: `docs/lab2.md`, part A; `docs/REQUIREMENTS.md`, R-18; D-011. No code yet.
- **Source:** user · confidence high

## D-054 · API documentation generated from the schemas
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The OpenAPI documentation is generated from the Fastify schemas with `@fastify/swagger` and served at `/docs` with its UI package.
- **Why:** The schemas already exist for validation (D-004), so the documentation cannot drift from them.
- **Rejected:** Not stated.
- **Evidence:** user decision, 2026-12-29 (PROPOSAL approved). Context: `docs/catalog-rules.md`, section 2; `docs/REQUIREMENTS.md`, T-06, R-09, R-13. No code yet.
- **Source:** user · confidence high

## D-055 · Rate limits kept in Postgres
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The rate limits for login, password reset and booking are kept in Postgres, not in memory.
- **Why:** They survive a restart and hold with several instances.
- **Rejected:** Not stated.
- **Evidence:** user decision, 2026-12-29 (PROPOSAL approved). Context: `docs/REQUIREMENTS.md`, R-10; `docs/LESSONS-P1.md`, #10. No code yet.
- **Source:** user · confidence high

## D-056 · How far ahead a new slot is proposed
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** The 3-day limit of D-028 applies to the bookings a student makes. A proposal after the school cancels (D-046) searches up to 14 days ahead; the admin can edit the 14 days. If no slot is found, the student is told and picks one later.
- **Why:** With only 3 days, there would often be nothing to propose.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-29), closes Q-038. Context: D-028, D-046.
- **Source:** own decision (user), not from the interview · confidence high

## D-057 · Sender of the production emails
- **Status:** approved
- **Date:** 2026-12-29
- **Rule:** Brevo sends from the project author's own verified email address, with the display name "Start Auto". The DuckDNS domain is not used for email. Some messages may land in spam; this is accepted. The address is configuration, never written in the repo.
- **Note:** Brevo replaces a sender at a free email provider (such as Gmail or Yahoo) with an address at `brevosend.com`, because such domains cannot be authenticated. With such an address, recipients see "Start Auto" but not the author's address.
- **Why:** It needs no domain of its own.
- **Rejected:** Sending from the DuckDNS domain.
- **Evidence:** own decision (user, 2026-12-29), closes Q-036. Note: https://help.brevo.com/hc/en-us/articles/16045394674066 (from a search summary, 2026-12-29; not tested with a Brevo account).
- **Source:** own decision (user), not from the interview · confidence high
