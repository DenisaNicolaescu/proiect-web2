# Decisions superseded — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> Decisions that no longer apply. **Never obeyed**; read only to explain old code or a
> past choice. Each points to the entry that replaced it. `ledger-lint.py --fix`
> keeps this file in sync: superseded entries move here from `DECISIONS.md`, and
> their index lines move here from its index.
<!-- graffino-agentic:end -->

## Index
- D-008 · Documents in S3-compatible object storage · _superseded-by D-012_
- D-032 · After a failed theory exam · _superseded-by D-045_

---

## D-008 · Documents in S3-compatible object storage
- **Status:** superseded-by D-012
- **Date:** 2026-12-16
- **Rule:** Student documents are stored in S3-compatible object storage; MinIO runs locally.
- **Note:** MinIO is postponed (user, 2026-12-16): it is not in `docker-compose.yml` yet. Its official images can no longer be pulled and the user declined the `pgsty/minio` fork. The solution, local and production, is Q-009.
- **Why:** Stated by the user.
- **Rejected:** Files in the database or on disk (not stated).
- **Evidence:** user brief in the setup session (2026-12-16); will be in `docs/brief.md`
- **Source:** user · confidence high

## D-032 · After a failed theory exam
- **Status:** superseded-by D-045
- **Date:** 2026-12-28
- **Rule:** 0 days of waiting and 0 extra hours. The admin can edit both values.
- **Why:** The school gave limits only for the practical exam.
- **Rejected:** Not stated.
- **Evidence:** own decision (user, 2026-12-28, PROPOSAL approved), closes Q-028. Context: `INTERVIEW.md`, answer 15 (practical exam only).
- **Source:** own decision (user), not from the interview · confidence high
