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
- Q-003 · What are the branches, version source, deploy target and release process?
- Q-004 · How are screens screenshotted (Playwright command, login state, seed data)?
- Q-005 · Which runner does CI use: Graffino self-hosted (`[self-hosted, graffino]`) or GitHub-hosted (`ubuntu-latest`)? · _answered_
- Q-006 · What are the design tokens (colors, type, spacing) and any brand of the school?
- Q-007 · How are instalment payments processed (provider, or only tracked by hand)?
- Q-008 · Which real notification channel runs in production: SMS via SMSLink.ro, email via Brevo, or both?
- Q-009 · Which object storage runs locally and in production?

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
- **Status:** open
- **Confirmed:** 2026-12-16 (still open)
- **Blocks:** AGENTS.md section 5
- **Who answers:** The user

## Q-004 · How are screens screenshotted (Playwright command, login state, seed data)?
- **Status:** open
- **Confirmed:** 2026-12-16 (still open)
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
- **Confirmed:** 2026-12-16 (still open)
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
- **Status:** open
- **Blocks:** student documents (D-008), the object storage service in Docker Compose (D-009)
- **Who answers:** The user, together with the deploy plan (Q-003)
- **Context:** The official MinIO images can no longer be pulled (Docker Hub denies access, the quay.io tags tried do not exist) and the `minio/minio` repository is archived, checked 2026-12-16. The user declined the `pgsty/minio` fork.
