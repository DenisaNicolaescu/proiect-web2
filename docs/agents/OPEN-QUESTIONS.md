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
- Q-002 · What are the legal rules on hours (per student, instructor, day, car; theory vs practice)? · _investigating_
- Q-003 · What are the branches, version source, deploy target and release process? · _answered_
- Q-004 · How are screens screenshotted (Playwright command, login state, seed data)?
- Q-005 · Which runner does CI use: Graffino self-hosted (`[self-hosted, graffino]`) or GitHub-hosted (`ubuntu-latest`)? · _answered_
- Q-006 · What are the design tokens (colors, type, spacing) and any brand of the school?
- Q-007 · How are instalment payments processed (provider, or only tracked by hand)? · _answered_
- Q-008 · Which real notification channel runs in production: SMS via SMSLink.ro, email via Brevo, or both? · _answered_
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
- Q-021 · Can a student start driving sessions before finishing the 24 hours of theory? · _answered_
- Q-022 · What happens when a student misses a theory class? · _answered_
- Q-023 · What counts towards the instructor's 8 hours a day? · _answered_
- Q-024 · On which days, until what hour and how many days ahead can a student book? · _answered_
- Q-025 · Does each instructor always use the same car? · _answered_
- Q-026 · Which documents make the student file complete for the exam? · _answered_
- Q-027 · Which skills does the instructor tick, and does the school require them for the exam? · _answered_
- Q-028 · What are the rules after a failed theory exam? · _answered_
- Q-029 · How are the 15 days after a failed practical exam counted? · _answered_
- Q-030 · What are the prices: the total, each instalment and the 6 hours after a failed exam? · _answered_
- Q-031 · Can a session be booked before the instalment that covers it is paid? · _answered_
- Q-032 · Are there exceptions to the 24-hour cancellation rule, and what happens when a student or instructor is late? · _answered_
- Q-033 · Who can read the instructor's observations on a session? · _answered_
- Q-034 · Do students log in with an email, a phone number or a code? · _answered_
- Q-035 · Which instructor and car go on the seeded sessions, and how are the other instructors and cars named? · _answered_
- Q-036 · Which sender address and domain does Brevo use in production? · _answered_
- Q-037 · How long are the documents in the student file kept? · _answered_
- Q-038 · How far ahead does the app look for a new slot when the school cancels, and what happens if there is none? · _answered_

---

## Q-001 · Where is the full brief (`docs/brief.md`)?
- **Status:** answered 2026-12-16
- **Blocks:** everything beyond the summary: entities, fields, flows
- **Who answers:** The user
- **Answer:** The brief is in `docs/brief.md`.

## Q-002 · What are the legal rules on hours (per student, instructor, day, car; theory vs practice)?
- **Status:** investigating
- **Blocks:** the scheduling rules and their constraints
- **Who answers:** The user (brief) / school
- **Proposed answer:** The school's values, category B (`INTERVIEW.md`): theory 24 hours (answer 2); practice 30 hours (answer 4), of which 2 at night (answer 14); student at most 2 hours of practice a day (answer 5); instructor at most 8 hours a day, with a 10-minute break after 50 minutes or 20 minutes after 50+50 (answer 10); no rule on hours outside the locality ("nu e specificat", answer 14). These are what the school said; they were not checked against the law. Still unclear: Q-017.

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
- **Status:** answered 2026-12-28
- **Blocks:** the payments feature
- **Who answers:** The user (brief)
- **Answer:** Only by hand: the admin records each payment (amount, date, instalment); no online payment provider. Own decision (user), not from the interview.
- **Recorded as:** D-039

## Q-008 · Which real notification channel runs in production: SMS via SMSLink.ro, email via Brevo, or both?
- **Status:** answered 2026-12-29
- **Blocks:** the production notification sender (reminders, instructor cancellations)
- **Who answers:** The user, after the interview with the school
- **Answer:** Email only, through Brevo; no SMS. Local runs stay on Mailpit. Own decision (user), not from the interview.
- **Recorded as:** D-041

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
- **Proposed answer:** Starting value: yes, 6 hours on top of the 30, which the admin can change. A student is ready for the exam only after all the practice hours (answer 8), so the 30 are already done when the exam is failed. OMAI 268/2010, art. 12 (3), supports it: after a failed practical exam it asks for proof of "cel puțin 6 ore suplimentare de pregătire practică" (https://legislatie.just.ro/Public/DetaliiDocument/124490, read 2026-12-29).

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

## Q-021 · Can a student start driving sessions before finishing the 24 hours of theory?
- **Status:** answered 2026-12-28
- **Blocks:** the student states (M-01) and the booking rule (M-03)
- **Who answers:** The school, through the user
- **Context:** The school described two stages, theory and practice, but did not say that the first must be finished before the second starts (`INTERVIEW.md`, answers 2 and 3). Student C1 finished theory on 02.09 and had the first driving session on 18.09 (`WEEK.md`, sections 1 and 2); that is one record, not a rule. The brief lists the states in the order theory, then driving.
- **Answer:** Driving sessions can be booked only after the 24 theory hours are done; the admin can switch the rule off. Own decision (user), not from the interview.
- **Recorded as:** D-025

## Q-022 · What happens when a student misses a theory class?
- **Status:** answered 2026-12-28
- **Blocks:** counting the 24 theory hours for exam eligibility (M-04)
- **Who answers:** The school, through the user
- **Context:** Theory follows the schedule of the student's group (`INTERVIEW.md`, answers 3 and 11) and all theory hours are needed before the exam (answer 8). The school did not say how a missed class is made up, or who records attendance.
- **Answer:** Missed hours do not count and are made up with another group; the admin records attendance. Own decision (user), not from the interview.
- **Recorded as:** D-026

## Q-023 · What counts towards the instructor's 8 hours a day?
- **Status:** answered 2026-12-28
- **Blocks:** the daily limit of the instructor (W-01)
- **Who answers:** The school, through the user
- **Context:** The school said an instructor can work 8 hours a day (`INTERVIEW.md`, answer 10). It did not say whether the breaks count, or the time spent at an exam: on 17 and 18.12 the instructor has an exam at 9 and then three 2-hour sessions (answer 12).
- **Answer:** Booked 2-hour blocks count, breaks included (4 sessions a day); time at an exam does not count. Own decision (user), not from the interview.
- **Recorded as:** D-027

## Q-024 · On which days, until what hour and how many days ahead can a student book?
- **Status:** answered 2026-12-28
- **Blocks:** the free slots a student sees (M-03, T-01)
- **Who answers:** The school, through the user
- **Context:** Known: on days without an exam, sessions can start from 8:00 (`INTERVIEW.md`, answer 12), and a practice schedule holds for at most 2-3 days (answer 11). Not stated: the latest hour, Sundays, and whether the 2-3 days are a limit on booking. The sessions of student C1 are Monday to Saturday, between 08:00 and 23:00 (`WEEK.md`, section 2); that is one record, not a rule.
- **Answer:** Monday to Saturday, first start 08:00, last end 23:00, at most 3 calendar days ahead; all editable by the admin. Own decision (user), not from the interview.
- **Recorded as:** D-028

## Q-025 · Does each instructor always use the same car?
- **Status:** answered 2026-12-28
- **Blocks:** how a free slot gets its car (M-03, T-01)
- **Who answers:** The school, through the user
- **Context:** The school has 3 instructors and 3 cars (`INTERVIEW.md`, answer 18) and uses the available, authorised car (answer 6). It did not say whether an instructor has a fixed car, or can take another one when theirs is in maintenance.
- **Answer:** No fixed pairs: the server assigns any free car of the right category at booking. Own decision (user), not from the interview.
- **Recorded as:** D-029

## Q-026 · Which documents make the student file complete for the exam?
- **Status:** answered 2026-12-28
- **Blocks:** the "complete file" condition of exam eligibility (W-08)
- **Who answers:** The school, through the user
- **Context:** The school gave two lists: to start the course, medical certificate, psychological certificate, criminal record and identity card (`INTERVIEW.md`, answer 1); for DRPCIV, school record, copy of the identity card, request to the commander, criminal record and licence fee (answer 7). It did not say whether the two certificates are checked again for the exam, or whether one criminal record serves both.
- **Answer:** Every document on both lists, with the criminal record and the identity card uploaded once for both; the admin can edit the list. Own decision (user), not from the interview.
- **Recorded as:** D-030

## Q-027 · Which skills does the instructor tick, and does the school require them for the exam?
- **Status:** answered 2026-12-28
- **Blocks:** the skills list (M-04) and its condition in exam eligibility (W-08)
- **Who answers:** The school, through the user
- **Context:** The brief asks for skills ticked by the instructor and makes them a condition for the exam. The school named only the theory and practice hours (`INTERVIEW.md`, answer 8) and was not asked for a skills list.
- **Answer:** Lateral parking and roundabout, both required for the exam; the admin can edit the list. Own decision (user), not from the interview.
- **Recorded as:** D-031

## Q-028 · What are the rules after a failed theory exam?
- **Status:** answered 2026-12-28
- **Blocks:** exam results and rescheduling (M-05)
- **Who answers:** The school, through the user
- **Context:** The 15 days and 6 hours were given for the practical exam only (`INTERVIEW.md`, answer 15). The school was not asked about the theory exam.
- **Answer:** Changed 2026-12-29: 15 days of waiting (OMAI 268/2010, art. 12 (2)) and 0 extra hours; the admin can edit both. The first answer, 2026-12-28, was 0 days.
- **Recorded as:** D-045 (supersedes D-032)

## Q-029 · How are the 15 days after a failed practical exam counted?
- **Status:** answered 2026-12-28
- **Blocks:** the waiting interval (W-10) and its boundary test (R-16)
- **Who answers:** The school, through the user
- **Context:** The school said a student can be scheduled "după 15 zile" (`INTERVIEW.md`, answer 15). It did not say whether the 15th day itself is allowed, whether the interval limits the new exam date or the moment of scheduling, or whether the same rule repeats after a second failure. Whether the 6 hours are added to the 30 is Q-018.
- **Answer:** The new exam date is at least 15 days after the failed one, the 15th day included; the rule applies again after each failure. Own decision (user), not from the interview.
- **Recorded as:** D-033

## Q-030 · What are the prices: the total, each instalment and the 6 hours after a failed exam?
- **Status:** answered 2026-12-28
- **Blocks:** the payment plan (M-06) and booking the extra hours (W-11)
- **Who answers:** The school, through the user
- **Context:** There are 3 instalments, for 5 sessions each (`INTERVIEW.md`, answer 17). The amounts were not given, nor whether the 6 hours after a failed exam (answer 15) are paid separately. How payments are processed is Q-007.
- **Answer:** The admin enters all the amounts, shown as not set until then; the 6 extra hours are paid separately, before they are booked. Own decision (user), not from the interview.
- **Recorded as:** D-034

## Q-031 · Can a session be booked before the instalment that covers it is paid?
- **Status:** answered 2026-12-28
- **Blocks:** the booking rule on unpaid instalments (M-06)
- **Who answers:** The school, through the user
- **Context:** The school places the instalments at the 1st, 5th and 10th session (`INTERVIEW.md`, answer 17). It did not say whether paying at the session is enough, so that the session is booked unpaid, or whether the payment comes before the booking. The brief blocks a booking when the due instalment is unpaid. The length of a session is Q-020.
- **Answer:** No: sessions 1-5 need the first instalment, 6-10 the second, 11-15 the third; the admin can switch the rule off. Own decision (user), not from the interview.
- **Recorded as:** D-035

## Q-032 · Are there exceptions to the 24-hour cancellation rule, and what happens when a student or instructor is late?
- **Status:** answered 2026-12-28
- **Blocks:** the cancellation policy (M-03)
- **Who answers:** The school, through the user
- **Context:** The rule was given without exceptions (`INTERVIEW.md`, answer 16), but the school also said that students fall ill suddenly or are held up by trains and traffic, and that instructors can be late (answer 13). It did not say how these cases are treated. The effect of a lost session is Q-019.
- **Answer:** No exceptions, and being late has no automatic effect. Own decision (user), not from the interview.
- **Recorded as:** D-036

## Q-033 · Who can read the instructor's observations on a session?
- **Status:** answered 2026-12-28
- **Blocks:** the observations (M-03) and their authorization test
- **Who answers:** The school, through the user; the user decides the scope
- **Context:** The school's idea was that students' messages are seen only by instructors and instructors' messages by everyone (`INTERVIEW.md`, answer 13). That was about a chat, not about the observations on one student's session that the brief asks for. Whether the student reads the observations on their own sessions was not discussed.
- **Answer:** Students: their own sessions; instructors: the sessions they teach; the admin: all. Fixed in code, not an admin setting. Own decision (user), not from the interview.
- **Recorded as:** D-037

## Q-034 · Do students log in with an email, a phone number or a code?
- **Status:** answered 2026-12-29
- **Blocks:** the login plan and the student accounts
- **Who answers:** The user, in the login plan
- **Context:** The school suggested login "cu nr de telefon sau cod" (`INTERVIEW.md`, answer 13). D-005 fixes sessions and passwords, not the identifier. The notification channel is Q-008.
- **Answer:** Email and password, for every role. Own decision (user), not from the interview.
- **Recorded as:** D-040

## Q-035 · Which instructor and car go on the seeded sessions, and how are the other instructors and cars named?
- **Status:** answered 2026-12-28
- **Blocks:** the seed of the real week (T-07, DOD-01)
- **Who answers:** The school, through the user
- **Context:** The record of student C1 shows no instructor or car, and the two-day schedule of I1 shows no car (`WEEK.md`, sections 2 and 3). Only the counts are known: 3 instructors, 3 cars (`INTERVIEW.md`, answer 18). Anything filled in would be invented and must not be shown as real data.
- **Answer:** All seeded sessions get I1 and Mașina 1; the others are I2, I3, Mașina 2 and Mașina 3. The assignment is marked as a choice, not real data. Own decision (user), not from the interview.
- **Recorded as:** D-038

## Q-036 · Which sender address and domain does Brevo use in production?
- **Status:** answered 2026-12-29
- **Blocks:** production email: password links, reminders, cancellations (D-041, D-042)
- **Who answers:** The user, when the Brevo account is set up
- **Context:** The live site is on a DuckDNS subdomain (D-011). Not checked yet: whether DuckDNS allows the DNS records Brevo needs to authenticate a domain, and whether a single verified address is enough for the emails to arrive.
- **Answer:** The project author's own verified email address, with the display name "Start Auto"; the DuckDNS domain is not used for email. Some messages may land in spam. Own decision (user), not from the interview.
- **Recorded as:** D-057

## Q-037 · How long are the documents in the student file kept?
- **Status:** answered 2026-12-29
- **Blocks:** deleting student documents (D-012, D-015)
- **Who answers:** The user; the school was not asked
- **Context:** The file holds sensitive documents: medical and psychological certificates, the criminal record, the identity card. Not checked: whether the law makes the school keep any of them for a period.
- **Answer:** No automatic deletion: documents stay until the admin deletes them, and a student can ask for deletion. Own decision (user), not from the interview.
- **Recorded as:** D-050

## Q-038 · How far ahead does the app look for a new slot when the school cancels, and what happens if there is none?
- **Status:** answered 2026-12-29
- **Blocks:** the rescheduling proposal (M-07, D-046)
- **Who answers:** The user
- **Context:** Students book at most 3 calendar days ahead (D-028) and instructors enter availability by date (D-018), so there can be no valid slot in that window. D-046 does not say whether the proposal keeps the same limit, or what the student sees when nothing is free.
- **Answer:** A proposal searches up to 14 days ahead (editable); the 3-day limit applies only to the student's own bookings. If nothing is found, the student is told and picks a slot later. Own decision (user), not from the interview.
- **Recorded as:** D-056
