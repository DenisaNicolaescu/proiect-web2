# Requirements: P32 driving school platform

One row per requirement. Requirement text stays in Romanian, as in its source.

- **TODO:** nothing built. **PARTIAL:** some of it exists, or it has no test yet.
  **OK:** complete, with a test name and a file:line. **N/A:** does not apply, with the reason.
- Update the rows, file:line included, in the same pull request as the code.

## Must

Source: [brief.md](brief.md), "Cerințe funcționale (must)".

| ID | Requirement | Status | Code | Test | Live proof |
|---|---|---|---|---|---|
| M-01 | Cursanți cu dosar (documente încărcate, stare: înscris → teorie → condus → examen → finalizat), categorie de permis, instructor preferat | TODO | - | - | - |
| M-02 | Instructori cu program, mașini cu categorie, disponibilitate și ferestre de mentenanță (ITP, revizie) | TODO | - | - | - |
| M-03 | Programarea ședințelor de condus: cursantul vede sloturile reale (instructor + mașină disponibile simultan), rezervă, anulează după politică; instructorul confirmă efectuarea și notează observații | TODO | - | - | - |
| M-04 | Progres: ore efectuate / obligatorii, lista de abilități bifate de instructor (parcare laterală, giratoriu...), eligibilitate la examen calculată din reguli | TODO | - | - | - |
| M-05 | Programarea la examen: loturi pe date, confirmare, rezultat (admis / respins) și reprogramare cu regulile de așteptare | TODO | - | - | - |
| M-06 | Plăți în rate: plan de plată, încasări, restanțe; o ședință nu se poate rezerva dacă rata scadentă nu e plătită (regulă configurabilă) | TODO | - | - | - |
| M-07 | Notificări: reminder cu o zi înainte, anulare de către instructor (mașina în service) cu propunere de reprogramare | TODO | - | - | - |
| M-08 | Roluri: cursant, instructor (vede doar ședințele lui), administrator | TODO | - | - | - |

## Technical requirements

Sources: T-01 to T-04 from [brief.md](brief.md), "Cerințe tehnice specifice"; T-05 to T-19 from
[catalog-rules.md](catalog-rules.md), section 2.

| ID | Requirement | Status | Code | Test | Live proof |
|---|---|---|---|---|---|
| T-01 | Disponibilitatea e intersecția a trei calendare (cursant, instructor, mașină); funcție pură testată, inclusiv pe mentenanță și pe pauzele instructorului | TODO | - | - | - |
| T-02 | Rezervarea e tranzacțională: aceeași mașină nu poate fi la doi instructori în același slot (test de concurență) | TODO | - | - | - |
| T-03 | Documentele din dosar în object storage, acces doar pentru cursant și administrator (test de autorizare) | TODO | - | - | - |
| T-04 | Eligibilitatea e un set de reguli date (nu cod), editabile de administrator | TODO | - | - | - |
| T-05 | Setup agentic Graffino: AGENTS.md, CLAUDE.md, CONTEXT.md și registrul din docs/agents/; `ledger-lint.py` trece | PARTIAL | `AGENTS.md:1`, `docs/agents/DECISIONS.md:1` | none; CI step `ledger-lint.py` | - |
| T-06 | Backend cu API, rute documentate (OpenAPI sau API.md), înregistrat ca C- în CONTRACTS.md cu link către documentație | PARTIAL: one route, no API documentation | `server/src/app.ts:14`, `docs/agents/CONTRACTS.md:18` | `returns 200 when the database answers` | - |
| T-07 | Bază de date relațională cu migrări versionate și seed cu date reale; minim 6 tabele cu relații reale | PARTIAL: one migration, no tables, no seed | `server/migrations/1797379200000_enable-btree-gist.sql:2` | `enables btree_gist` | - |
| T-08 | Docker Compose local: baza de date și orice alt serviciu pornesc cu `docker compose up` | PARTIAL: Postgres and Mailpit; object storage waits for Q-009 | `docker-compose.yml:3` | none | - |
| T-09 | Autentificare și autorizare: minim 2 roluri, parole hash-uite, sesiuni, rute protejate și verificate pe server | TODO | - | - | - |
| T-10 | Validare pe server pentru orice input, mesaje de eroare utile, protecție la SQL injection și XSS | TODO | - | - | - |
| T-11 | Minim 10 teste relevante, dintre care minim 4 pe twist; CI pe GitHub Actions rulează testele și `ledger-lint.py` la fiecare push | PARTIAL: 25 test cases in CI, none on the twist | `.github/workflows/ci.yml:51` | `server/test/` (6 files) | [CI run on main, 2026-12-24: 25 passed](https://github.com/DenisaNicolaescu/proiect-web2/actions/runs/51472774744) |
| T-12 | Deploy live pe un URL public cu HTTPS | OK | `Dockerfile:1`, `docker-compose.prod.yml:1`, `caddy/Caddyfile:2`, `.github/workflows/deploy.yml:1` | `serves index.html at / when a client folder is given`; deploy steps `The live URL answers /health with 200` and `The live URL answers / with 200` | [Deploy #1, green on attempt 2, 2026-12-24, `d114f39`](https://github.com/DenisaNicolaescu/proiect-web2/actions/runs/51472884336); `curl` on 2026-12-26: https://startauto.duckdns.org/health → 200 `{"status":"ok","db":"ok"}`, https://startauto.duckdns.org/ → 200 |
| T-13 | Repo public pe GitHub, minim 25 de commit-uri pe minim 8 zile diferite, mesaje descriptive | OK | - | none; on `main` at `98c4131`, 2026-12-29: `git log --oneline \| wc -l` → 73 commits (62 without merges); `git log --format=%ad --date=short \| sort -u \| wc -l` → 10 days, 2026-12-16 to 2026-12-29; `gh repo view --json visibility` → `PUBLIC` | https://github.com/DenisaNicolaescu/proiect-web2/commits/main |
| T-14 | README.md: ce face aplicația, rulare locală în 5 minute, variabile de mediu, o diagramă de arhitectură, ce e gata și ce nu | PARTIAL: no diagram, no list of what is done | `README.md:1` | none | - |
| T-15 | SUBMISSION.md cu self-check-ul Definition of Done, în formatul din secțiunea 5 | PARTIAL: format in place, every item TODO | `SUBMISSION.md:1` | none | - |
| T-16 | docs/agents/DECISIONS.md: minim 8 decizii D- aprobate | OK | `docs/agents/DECISIONS.md:10` (55 approved, 2026-12-29) | none; `grep -c "^- \*\*Status:\*\* approved" docs/agents/DECISIONS.md` → 55; CI step `ledger-lint.py` checks the format | - |
| T-17 | AI_LOG.md: minim 10 intrări | OK | `AI_LOG.md:7` (11 entries, 2026-12-16 to 2026-12-23) | none; `grep -c "^## Sesiunea" AI_LOG.md` → 11 | - |
| T-18 | Responsive și accesibil la nivel de bază: navigare din tastatură, label-uri pe inputuri, contrast decent | TODO | - | - | - |
| T-19 | Secrete în .env, niciodată în repo | PARTIAL: `.env` is git-ignored, CI fails if it is tracked, and a missing variable stops the server; nothing scans for keys | `.gitignore:3`, `scripts/check-deliverables.sh:33`, `server/src/config.ts:12` | `refuses a missing or empty %s and names it` | - |

## Twist

Source: [brief.md](brief.md), "Twist: regulile legale și gata de examen". The values come from
the interview with the school (Q-002).

| ID | Requirement | Status | Code | Test | Live proof |
|---|---|---|---|---|---|
| W-01 | Instructorul nu poate avea mai mult de X ore de condus pe zi | TODO | - | - | - |
| W-02 | Instructorul trebuie să aibă pauză între ședințe | TODO | - | - | - |
| W-03 | Cursantul are un minim de ore pe categorie | TODO | - | - | - |
| W-04 | Unele ore trebuie să fie de noapte | TODO | - | - | - |
| W-05 | Unele ore trebuie să fie în afara localității | N/A: the school named no such rule ("nu e specificat", `INTERVIEW.md` answer 14; D-020) | - | - | - |
| W-06 | Mașina trebuie să fie din categoria potrivită | TODO | - | - | - |
| W-07 | Mașina nu trebuie să fie în mentenanță | TODO | - | - | - |
| W-08 | „Gata de examen” = toate condițiile îndeplinite + toate abilitățile bifate + dosarul complet + plata la zi | TODO | - | - | - |
| W-09 | Aplicația arată exact ce lipsește până la „gata de examen” | TODO | - | - | - |
| W-10 | După un respins la examen se aplică intervalul minim până la reprogramare | TODO | - | - | - |
| W-11 | După un respins la examen se cer ore suplimentare obligatorii, dacă școala le cere | TODO | - | - | - |
| W-12 | Totul testat pe regulile reale ale școlii | TODO | - | - | - |

## Definition of Done

Source: [brief.md](brief.md), "Definition of Done".

| ID | Requirement | Status | Code | Test | Live proof |
|---|---|---|---|---|---|
| DOD-01 | Săptămâna reală e în sistem pe live; un cursant poate rezerva o ședință validă și nu poate rezerva una invalidă (cu explicație) | TODO | - | - | - |
| DOD-02 | Două rezervări simultane pe aceeași mașină nu reușesc amândouă (test) | TODO | - | - | - |
| DOD-03 | Eligibilitatea la examen e corectă pe minim 6 cazuri, inclusiv ore de noapte lipsă (teste) | TODO | - | - | - |
| DOD-04 | Anularea de către instructor propune automat reprogramare | TODO | - | - | - |
| DOD-05 | Administratorul a validat regulile; feedback-ul e în INTERVIEW.md | TODO | - | - | - |

## Rules from the Proiect I review

Source: [REVIEW-P1.md](REVIEW-P1.md), section 3, adapted to P32. Here a named CI step counts as
the test, and the last green run on `main` as the live proof:
[CI runs on main](https://github.com/DenisaNicolaescu/proiect-web2/actions/workflows/ci.yml?query=branch%3Amain).

| ID | Requirement | Status | Code | Test | Live proof |
|---|---|---|---|---|---|
| R-01 | The full catalogue rules are in the repo, with one row per requirement | OK | `docs/catalog-rules.md:1`, `docs/REQUIREMENTS.md:1` | none; checked by hand against the brief and catalogue section 2 | - |
| R-02 | A first deploy is live and its URL is in the README | OK | `README.md:6`, `.github/workflows/deploy.yml:1` | deploy steps `The live URL answers /health with 200` and `The live URL answers / with 200` | [Deploy #1, green on attempt 2, 2026-12-24, `d114f39`](https://github.com/DenisaNicolaescu/proiect-web2/actions/runs/51472884336); `curl` on 2026-12-26: https://startauto.duckdns.org/health → 200 `{"status":"ok","db":"ok"}`, https://startauto.duckdns.org/ → 200 |
| R-03 | CI is green before the first feature | OK | `.github/workflows/ci.yml:1` | CI job `check` | [green run on main, 2026-12-17](https://github.com/DenisaNicolaescu/proiect-web2/actions/runs/50148654115) |
| R-04 | SUBMISSION.md has a line of proof per Definition of Done item, updated in each pull request | PARTIAL: one line per item, no proof yet | `SUBMISSION.md:10` | - | - |
| R-05 | Each interview notes the date, place, consent and at least 5 answers | TODO | - | - | - |
| R-06 | The school validates the rule values by the middle of the project; who and when is logged | TODO | - | - | - |
| R-07 | Commits in every week, at most about 30% of the work in the last one | TODO | - | - | - |
| R-08 | For each business rule, the failing test is committed before the code | TODO | - | - | - |
| R-09 | Each API route is documented in the same pull request | PARTIAL: `GET /health` is contract C-001, no API documentation | `docs/agents/CONTRACTS.md:18` | - | - |
| R-10 | Rate limits are kept in Postgres, so they survive a restart and work with several instances | TODO | - | - | - |
| R-11 | Before submission, the main flow is done on the live URL with the test accounts, over the real week | TODO | - | - | - |
| R-12 | Every response has a CSP and the other security headers | OK | `server/src/app.ts:21` | `server/test/security-headers.test.ts:51` `%s has a CSP that allows only this origin`, `:61` `%s has HSTS for at least a year` | `curl` on 2026-12-26: https://startauto.duckdns.org/ and https://startauto.duckdns.org/health (200) and an unknown path (404) all send `content-security-policy: default-src 'self';…`, `strict-transport-security: max-age=31536000; includeSubDomains`, `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN` and `referrer-policy: no-referrer` |
| R-13 | A test checks that every registered route appears in the API documentation | TODO | - | - | - |
| R-14 | Every protected route returns 401 without a session and 403 to the wrong role | TODO | - | - | - |
| R-15 | Registration and password reset answer the same for known and unknown emails | TODO | - | - | - |
| R-16 | Every limit (hours per day, break, minimum hours, waiting interval) is tested on both sides of the boundary | TODO | - | - | - |
| R-17 | Every "undo" restores the exact earlier state | TODO | - | - | - |
| R-18 | Two simultaneous runs of the reminder job send one notification | TODO | - | - | - |
| R-19 | Required files exist, are not empty and have the exact name, capitals included | OK | `scripts/check-deliverables.sh:25`, `.github/workflows/ci.yml:35` | CI step `check-deliverables.sh` | CI runs on main |
| R-20 | No Markdown file links to a path on a local computer | OK | `scripts/check-deliverables.sh:39`, `.github/workflows/ci.yml:35` | CI step `check-deliverables.sh` | CI runs on main |
| R-21 | No high or critical vulnerability in production packages, migrations included | OK | `.github/workflows/ci.yml:52`, `server/package.json:18` | CI step `npm audit --omit=dev --audit-level=high` | CI runs on main |
| R-22 | The main client bundle stays under 500 kB before gzip | OK | `.github/workflows/ci.yml:44` | CI step `Main client bundle is at most 500 kB before gzip` | CI runs on main |
| R-23 | No ledger file passes the length limit of `ledger-lint.py` | PARTIAL: the lint runs in CI, but only warns about length | `.github/workflows/ci.yml:53` | CI step `ledger-lint.py` | CI runs on main |
| R-24 | Distances on the map (PostGIS, duplicates under 50 m) | N/A: the brief has no maps or distances | - | - | - |
| R-25 | Processed photos have no EXIF | N/A: the brief has no public photos; access to documents is T-03 | - | - | - |
| R-26 | Dates around public holidays and Easter | N/A: no rule in the brief depends on holidays; if the interview brings one, it becomes a twist row | - | - | - |
