## 1. Problems it reports

| # | Finding | Verdict | Evidence |
|---|---|---|---|
| 1 | No live URL | **Correct** | `docs/agents/questions/stack-and-tooling.md:41` (Q-044 open), `:49` ("does not deploy"); GitHub shows 0 deployments and no homepage |
| 2 | No CI | **Correct** | No `.github/`; GitHub shows 0 workflows |
| 3 | No `SUBMISSION.md` | **Correct** | Not in any commit |
| 4 | Wrong file names | **Correct** | `docs/brief.md:6` asks for `FIELD.md` and `INTERVIEW.md`; you have `Field.md` and `Interview.md` |
| 5 | No API docs, empty contracts | **Correct** | `docs/agents/CONTRACTS.md:11-19` has headings only; `README.md:83` covers only the read API |
| 6 | Interviews short, undated, no consent noted | **Correct** | `Interview.md:11-29` |
| 7 | SLAs not validated | **Correct** | `docs/agents/questions/data-and-seed.md:17-21`; you say so in `README.md:29` |
| 8 | "A week of triage" not done | **Correct** | `docs/brief.md:39`; Q-082 (9) in `docs/agents/questions/triage-and-workflow.md:179` |
| 9 | No Content-Security-Policy | **Correct** | `server/src/app.ts:49` sets three other headers; `docs/sustinere.md:705` lists CSP as not done |
| 10 | README links to `file:///home/deny/…` | **Correct, understated** | 15 lines in `README.md` (first at `:8`), plus 9 in `docs/agents/` |
| 11 | Rate limiter is lost on restart | **Correct** | `server/src/accounts/limits.ts:1` |
| 12 | 2 moderate `npm audit` issues in tooling | **Partly** | The count is right, but they come through `node-pg-migrate`, which runs on deploy |
| 13 | 494 kB main bundle | **Correct** | My build gives 494.15 kB (146 kB gzip) |
| 14 | `PATTERNS.md` too long | **Correct** | 227 lines; the ledger lint warns about it |
| 15 | Commits concentrated at the end | **Partly** | 150 of 189 in the last 3 days is right, but it skips 32 commits from 25–27 Nov |
| 16 | 32 same-second timestamps mean agent batches | **Partly** | The count is right, the cause is a guess; many are a commit and its merge, or code and its docs |
| 17 | 26 PRs | **Wrong** | 22 |
| 18 | 56 screenshots | **Wrong** | 52 (13 screens × 4) |

## 2. Strengths it reports

| # | Finding | Verdict | Evidence |
|---|---|---|---|
| 19 | Tests pass | **Correct** | I ran all 619 and they pass. The evaluator's skipped test needs your local `.heic` files (`server/test/photo.test.ts:175`) |
| 20 | Easter and working days | **Correct** | `shared/src/workdays.ts:20,36,66`; `shared/test/workdays.test.ts:6,46,51` |
| 21 | Duplicates under 50 m | **Correct** | `server/src/reports/queries.ts:10-18`; `server/test/reports.test.ts:386` |
| 22 | Reversible merge, unique votes | **Correct** | `server/src/merge/queries.ts:49-55,118`; `server/test/merge.test.ts:121,173` |
| 23 | Passwords, cookie, roles | **Correct** | `server/src/accounts/password.ts:33`, `server/src/accounts/routes.ts:51`, `server/test/admin-api.test.ts:94` |
| 24 | No account enumeration on reset | **Correct, but incomplete** | Registration still reveals used emails (`docs/sustinere.md:705`) |
| 25 | Photos without EXIF | **Correct** | All 46 committed photos are clean; `server/test/photo.test.ts:43` |
| 26 | Grouped emails | **Correct** | `server/test/notifications.test.ts:83,136,289` |
| 27 | Tests committed before features | **Partly** | Often true, but merge (`8b75fa9`) and "Sesizările mele" (`75b7a27`) have both in one commit |

**Can't check from the repo:** the scores, the cap at 4, the −1 point and checkpoint S1. The course catalog isn't in your repo. CI and `SUBMISSION.md` aren't in `docs/brief.md` either, which may be why they were missed.

## 3. Rules for Proiect II

**Checklist: week 1**
- [ ] Copy the full catalog (gates, required files, checkpoints) into `docs/brief.md`, with one line per requirement. (1–4)
- [ ] Deploy a "hello world" and put the URL in the README. (1)
- [ ] Get the first green CI run before the first feature. (2)
- [ ] Create `SUBMISSION.md` with one line of proof per requirement, and update it in each PR. (3)

**Checklist: during the project**
- [ ] For each interview, note the date, place, consent and at least 5 answers. (6)
- [ ] Ask for validation of estimated values by the middle of the project, and log who you asked and when. (7)
- [ ] Commit in every week, with no more than about 30% of the work in the last one. (15)
- [ ] For each business rule, commit the failing test before the code. (27)
- [ ] Record each API route in `API.md` in the same PR. (5)
- [ ] If a limit lives in memory, write down that it assumes one instance. (11)

**Checklist: before submission**
- [ ] Do the main user flow on the live URL with test accounts, over the period the brief asks for. (1, 8)

**Tests**
- [ ] Every response has a CSP and the other security headers. (9)
- [ ] Every registered route appears in `API.md`. (5)
- [ ] Every protected route returns 401 to visitors and 403 to the wrong role. (23)
- [ ] Registration and reset answer the same for known and unknown emails. (24)
- [ ] Limits are tested on both sides of the boundary, dates around holidays, and every "undo" restores the exact earlier state. (20–22)
- [ ] Processed photos have no EXIF, and two simultaneous job runs send one email. (25, 26)

**CI checks (on every push)**
- [ ] **Required file names.** What: every file the brief asks for exists, is not empty and has exactly the requested name, including capitals (`FIELD.md`, not `Field.md`). How: a CI step goes through the list of names, runs `test -s <name>` on each and fails on the first one missing. Run it on Linux, where capitals matter. (4)
- [ ] **No local links.** What: no Markdown file links to a path on my computer; links inside the repo are relative. How: a CI step searches for `file:///` with `git grep -n 'file:///' -- '*.md'` and fails if it finds anything. Before submission, also click the README links on GitHub. (10)
- [ ] **Dependency vulnerabilities.** What: the packages that run in production, including those used only at deploy, such as migrations. How: CI runs `npm audit --omit=dev --audit-level=high` and fails on high or critical. For moderate ones, run `npm audit --omit=dev` before submission, try `npm audit fix`, rerun the tests, and write down the reason for any left. (12)
- [ ] **Bundle size.** What: the main JavaScript file stays under 500 kB before gzip. How: after `npm run build`, a CI step reads the size of the main `index-*.js` in `client/dist/assets/` and fails above the limit; Vite's own warning does not stop the build. If it fails, load rarely used screens with `lazy`. (13)
- [ ] **Ledger file length.** What: no ledger file passes the length limit of `ledger-lint.py`. How: CI runs `python3 docs/agents/tools/ledger-lint.py` and also fails if the output contains "split into", because the script only warns about length. If it fails, split the file by topic. (14)
