# Open questions — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> Unknowns. Work that depends on an open question is out of scope until it is
> answered. Only the user answers; an agent never answers by guessing. An agent may
> write a `Proposed answer` the evidence supports; the question stays
> `investigating` until the user confirms it.
> Answered entries stay, with the answer and date, and usually become a D- or PATTERN-.
<!-- graffino-agentic:end -->

## Index
- Q-001 · Where is the full brief (`docs/brief.md`)? · _answered_
- Q-002 · What are the legal rules on hours (per student, instructor, day, car; theory vs practice)?
- Q-003 · What are the branches, version source, deploy target and release process? · _answered_
- Q-004 · How are screens screenshotted (Playwright command, login state, seed data)?
- Q-005 · Which runner does CI use: Graffino self-hosted (`[self-hosted, graffino]`) or GitHub-hosted (`ubuntu-latest`)? · _answered_
- Q-006 · What are the design tokens (colors, type, spacing) and any brand of the school?
- Q-007 · How are instalment payments processed (provider, or only tracked by hand)?
- Q-008 · Which real notification channel runs in production: SMS via SMSLink.ro, email via Brevo, or both?
- Q-009 · Which object storage runs locally and in production? · _answered_
- Q-010 · Should the app and the migrations connect to Postgres as a user without superuser rights?
- Q-011 · How are production database backups made, kept and tested?
- Q-012 · How is the deploy workflow checked before it reaches `main`?
- Q-013 · Which proxy does Fastify trust (`trustProxy`) once login exists?
- Q-014 · How does a deploy avoid putting an older commit live after a newer one?
- Q-015 · Should CI build the production image on every pull request?
- Q-016 · Which paths does the server answer with `index.html`, so a deep link reloads?
- Q-017 · From what hour does a driving session count as night driving? · _investigating_
- Q-018 · Are the 6 hours after a failed practical exam added to the 30 mandatory hours? · _investigating_
- Q-019 · What happens to a session lost through a late cancellation? · _investigating_
- Q-020 · Does a "session" in the instalment rule mean 2 hours? · _investigating_

---

## Q-001 · Where is the full brief (`docs/brief.md`)?
- **Status:** answered 2026-12-16
- **Blocks:** everything beyond the summary: entities, fields, flows
- **Who answers:** The user
- **Answer:** The brief is in `docs/brief.md`.

## Q-002 · What are the legal rules on hours (per student, instructor, day, car; theory vs practice)?
- **Status:** open
- **Blocks:** the scheduling rules and their constraints
- **Who answers:** The user (brief) / school
- **Proposed answer:** Rules come from the brief.

## Q-003 · What are the branches, version source, deploy target and release process?
- **Status:** answered 2026-12-18
- **Blocks:** AGENTS.md section 5
- **Who answers:** The user
- **Answer:** Azure for Students VM with Docker Compose + Caddy at https://startauto.duckdns.org; image on GHCR tagged with the commit SHA; deploy over SSH after CI passes on `main`; feature branches merged by pull request; release = merge to `main`.
- **Recorded as:** D-011

## Q-004 · How are screens screenshotted (Playwright command, login state, seed data)?
- **Status:** open
- **Confirmed:** 2026-12-18 (still open)
- **Blocks:** the UI definition of done
- **Who answers:** The user
- **Proposed answer:** Playwright (D-007) once the app runs.

## Q-005 · Which runner does CI use: Graffino self-hosted (`[self-hosted, graffino]`) or GitHub-hosted (`ubuntu-latest`)?
- **Status:** answered 2026-12-16
- **Blocks:** the CI workflow
- **Who answers:** The user
- **Answer:** CI runs on `ubuntu-latest` (GitHub-hosted), not self-hosted.
- **Recorded as:** D-010

## Q-006 · What are the design tokens (colors, type, spacing) and any brand of the school?
- **Status:** open
- **Confirmed:** 2026-12-18 (still open)
- **Blocks:** `docs/design/DESIGN.md` token tables; every UI mock
- **Who answers:** The user / designer

## Q-007 · How are instalment payments processed (provider, or only tracked by hand)?
- **Status:** open
- **Blocks:** the payments feature
- **Who answers:** The user (brief)

## Q-008 · Which real notification channel runs in production: SMS via SMSLink.ro, email via Brevo, or both?
- **Status:** open
- **Blocks:** the production notification sender (reminders, instructor cancellations)
- **Who answers:** The user, after the interview with the school
- **Proposed answer:** SMS via SMSLink.ro and/or email via Brevo, to confirm at the interview. Locally and in CI notifications stay on Mailpit or a fake channel (the user's note, not yet a decision).

## Q-009 · Which object storage runs locally and in production?
- **Status:** answered 2026-12-18
- **Blocks:** student documents (D-008), the object storage service in Docker Compose (D-009)
- **Who answers:** The user, together with the deploy plan (Q-003)
- **Context:** The official MinIO images can no longer be pulled (Docker Hub denies access, the quay.io tags tried do not exist) and the `minio/minio` repository is archived, checked 2026-12-16. The user declined the `pgsty/minio` fork.
- **Answer:** Azure Blob Storage in production, Azurite locally; compared with a Docker volume in the deploy plan.
- **Recorded as:** D-012

## Q-010 · Should the app and the migrations connect to Postgres as a user without superuser rights?
- **Status:** open
- **Blocks:** hardening of the production database
- **Who answers:** The user
- **Context:** In production (and locally) the official `postgres:16` image creates `app` as a superuser, and `migrate` and `web` both connect as `app` (`docker-compose.prod.yml`). The migration `CREATE EXTENSION btree_gist` needs that right; the running app does not. Noted as a risk in the deploy plan (2026-12-18).

## Q-011 · How are production database backups made, kept and tested?
- **Status:** open
- **Blocks:** recovery if the VM or its disk is lost
- **Who answers:** The user
- **Context:** The `pgdata` volume on the VM is the only copy of the data. Today a backup is a manual `pg_dump` (`docs/DEPLOY.md`, "Every day"); nothing runs it on a schedule, copies it off the VM or tests a restore. Noted as a risk in the deploy plan (2026-12-18).

## Q-012 · How is the deploy workflow checked before it reaches `main`?
- **Status:** open
- **Blocks:** confidence in the first deploy and in later changes to `deploy.yml`
- **Who answers:** The user
- **Context:** `deploy.yml` runs on `workflow_run`, which GitHub starts only from the default branch, so its first real run is after the merge. Checked before the merge, 2026-12-18: the YAML parses; the image and `docker-compose.prod.yml` ran locally over HTTP; `actionlint` was not run (blocked in the build session). A failed first run is fixed through a pull request.

## Q-013 · Which proxy does Fastify trust (`trustProxy`) once login exists?
- **Status:** open
- **Blocks:** the login plan: Secure cookies and the rate limit by client IP
- **Who answers:** The user, in the login plan
- **Context:** In production every request reaches Fastify through Caddy, so without `trustProxy` Fastify sees Caddy's address as the client IP and `http` as the protocol. Today nothing reads either, so the code does not set it (user, 2026-12-18). The login plan decides the value (for example only the Docker network's Caddy) and tests it.

## Q-014 · How does a deploy avoid putting an older commit live after a newer one?
- **Status:** open
- **Blocks:** the guarantee that the live site is the latest commit on `main`
- **Who answers:** The user
- **Context:** `deploy.yml` runs one deploy at a time (`concurrency: deploy`, `cancel-in-progress: false`), in the order the CI runs finish, not in commit order. If two merges land close together and the older commit's CI finishes last, its SHA deploys after the newer one, the live site goes back, and the run is green. Found in the review of PR #6 (2026-12-21); the user chose not to fix it in that PR.

## Q-015 · Should CI build the production image on every pull request?
- **Status:** open
- **Blocks:** finding a broken `Dockerfile` or image before the merge
- **Who answers:** The user
- **Context:** CI (`ci.yml`) never runs `docker build`; only `deploy.yml` builds the image, after the merge to `main`. A broken `Dockerfile`, a wrong `COPY` path or a missing runtime dependency shows up only when the deploy fails. Found in the review of PR #6 (2026-12-21). Related: Q-012.

## Q-016 · Which paths does the server answer with `index.html`, so a deep link reloads?
- **Status:** open
- **Blocks:** the login plan: the first client routes
- **Who answers:** The user, in the login plan
- **Context:** In production `@fastify/static` serves only the files in `client/dist` (`server/src/app.ts`); an unknown path returns 404. Today the client is one page, so nothing breaks. Once it has its own routes, reloading a deep link (for example `/programari`) returns 404 unless the server sends `index.html` for client paths while API paths keep their 404. Found in the review of PR #6 (2026-12-21).

## Q-017 · From what hour does a driving session count as night driving?
- **Status:** investigating
- **Blocks:** the exam eligibility rule on night hours (W-04)
- **Who answers:** The school, through the user
- **Context:** The school requires 2 hours of night driving but did not specify from what hour a session counts (`INTERVIEW.md`, answer 14). In the real record of student C1 the only session after 20:00 is 29.09, 21–23, exactly 2 hours; the other evening sessions end at 20:00 (`WEEK.md`, section 2).
- **Proposed answer:** Starting value 21:00, which the admin can change. It is inferred from that one record, not stated by the school.

## Q-018 · Are the 6 hours after a failed practical exam added to the 30 mandatory hours?
- **Status:** investigating
- **Blocks:** the rescheduling rule after a failed exam (W-11)
- **Who answers:** The school, through the user
- **Context:** A failed student can be scheduled again after 15 days and after 6 hours of driving; the school did not specify whether the 6 hours come on top of the 30 (`INTERVIEW.md`, answers 15 and 4).
- **Proposed answer:** Starting value: yes, 6 hours on top of the 30, which the admin can change. A student is ready for the exam only after all the practice hours (answer 8), so the 30 are already done when the exam is failed.

## Q-019 · What happens to a session lost through a late cancellation?
- **Status:** investigating
- **Blocks:** the cancellation policy (M-03) and its effect on hours and instalments (M-04, M-06)
- **Who answers:** The school, through the user
- **Context:** A student who does not cancel 24 hours before loses the session; the school did not specify whether it still counts as paid, as hours done, or can be made up (`INTERVIEW.md`, answer 16).
- **Proposed answer:** Starting value, which the admin can change: the lost session uses up one of the paid sessions and adds no hours done, because no driving took place.

## Q-020 · Does a "session" in the instalment rule mean 2 hours?
- **Status:** investigating
- **Blocks:** the booking rule on unpaid instalments (M-06)
- **Who answers:** The school, through the user
- **Context:** Each of the 3 instalments covers 5 sessions; the school did not specify the length of a session (`INTERVIEW.md`, answer 17). 3 × 5 = 15 sessions, and 15 × 2 hours = the 30 mandatory hours (answer 4); student C1 did 15 sessions of 2 hours (`WEEK.md`, section 2).
- **Proposed answer:** Starting value 2 hours per session, which the admin can change.
