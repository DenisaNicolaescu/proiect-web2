# Contracts — P32 driving school platform

<!-- graffino-agentic:begin v1 -->
> Promises across a boundary. **Provided:** this repo owns the contract; the text
> lives here only. **Consumed:** a link to the provider's entry plus the fields this
> repo relies on. **External:** what we rely on from a third-party service.
> Changing a provided contract is a PROPOSAL (AGENTS.md → The gate) and the plan
> lists the consumers' files too. Status: `approved` · `proposed` · `superseded-by`.
<!-- graffino-agentic:end -->

## Index
- C-001 · GET /health · provided

---

## Provided

### C-001 · GET /health
- **Status:** approved
- **Date:** 2026-12-16
- **Interface:** `GET /health`, no input. `200 {"status":"ok","db":"ok"}` when Postgres answers `SELECT 1`; `503 {"status":"error","db":"down"}` when it refuses or does not answer in time (2 s to connect, 2 s for the query).
- **Consumers:** the `web` healthcheck in `docker-compose.prod.yml` and the last step of `.github/workflows/deploy.yml` (expect 200).
- **Evidence:** `shared/src/health.ts`, `server/src/app.ts`, `server/test/health.test.ts`
- **Source:** user · confidence high

## Consumed

None.

## External

None recorded yet. S3-compatible storage and SMTP (D-008, D-005) get entries when code uses them.
