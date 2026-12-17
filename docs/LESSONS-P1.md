# Lecții din Proiectul I (P08) → reguli pentru Proiectul II (P32)

Sursa: raportul AI de evaluare pentru P08 (2026-12-03), Laborator 2 și catalogul (secțiunile 2, 4, 5, 6, 7).
Fiecare problemă din raport devine o regulă verificabilă: un pas de CI, un test, un fișier sau o comandă.

Raportul P08 a dat 84/100 pe cod, dar **două gate-uri picate (URL live, teste în CI) plafonează nota la 4**.
Codul nu a fost problema. Problema au fost livrabilele lipsă și ritmul.

---

## 1. Ce a mers bine la P08 (păstrez)

- Twist-ul ca funcții pure în `shared/`, cu multe teste pe limite (0 m / 49,9 m / 50 m / 50,1 m).
- TDD vizibil: commit `test(...)` înainte de `feat(...)`, PR-uri pe branch-uri.
- Securitate: scrypt, sesiuni în Postgres cu cookie HttpOnly, autorizare pe server testată, JSON schema pe fiecare rută, interogări parametrizate, fără secrete în istoric.
- Registru (D-, Q-) și AI_LOG cu corecturi reale.
- Design: mock-uri DS-, capturi light/dark, un singur `<h1>` testat.

---

## 2. Greșelile din raport → regula pentru P32

| # | Ce a picat la P08 | Cost | Regula la P32 | Cum verific |
|---|---|---|---|---|
| 1 | **Fără CI**: nu exista `.github/workflows/` | Gate picat → max 4 | CI din ziua 1 (D-010): lint, teste pe Postgres real, `npm audit`, `ledger-lint.py`. Branch protection pe `main`: fără merge cu CI roșu. | `gh run list -L 3` → verde pe ultimul commit |
| 2 | **Fără deploy live** (Q-044 lăsat „open”) | Gate picat → max 4 | Deploy înainte de orice funcționalitate: login + `/health` pe HTTPS, deploy automat la merge pe `main`. Fără tunel către laptop. Q-003 se închide primul. | `curl -sS -o /dev/null -w '%{http_code}' https://<url>/health` → 200 |
| 3 | **SUBMISSION.md lipsă** | −1 punct + Evaluare AI | Schelet `SUBMISSION.md` în formatul exact din catalog §5, creat devreme. Fiecare rând OK are test (fișier + nume) sau fișier:linie. PARȚIAL cinstit, nu OK fals. | Pe 7 ian: promptul „Act as the AI evaluator…” din Lab 2 |
| 4 | **Commit-uri concentrate**: 150/189 în ultimele 3 zile, 32 de timestamp-uri identice (commit-uri create în lot de agent) | Evaluare AI, întrebări la susținere | Commit la fiecare pas logic, pe loc, nu în lot la final. Lucrez în cât mai multe zile diferite (minim 8). Fără commit-uri dump de mii de linii. | `git log --format='%ad' --date=short \| sort -u \| wc -l` ≥ 8 |
| 5 | **CONTRACTS.md gol, fără documentație API** | Arhitectură, Funcționalitate | OpenAPI generat din schemele Fastify (`@fastify/swagger`), servit la `/docs`, plus intrare C- în `docs/agents/CONTRACTS.md` de la prima rută. | `/docs` răspunde 200; C- există |
| 6 | **Nume greșite de fișiere**: `Field.md`, `Interview.md` | Evaluatorul nu le găsește | Nume fixe, cu majuscule: `INTERVIEW.md`, `WEEK.md`, `README.md`, `SUBMISSION.md`, `AI_LOG.md`, `docs/REQUIREMENTS.md`. | `ls README.md SUBMISSION.md AI_LOG.md INTERVIEW.md docs/REQUIREMENTS.md` |
| 7 | **Interviuri fără dată și fără acord** | Research 7/10 | În `INTERVIEW.md`: nume sau inițiale (cu acord), rol, organizație, data, canalul, durata, acordul, răspunsuri citate, „Ce schimb în produs” cu D- care citează interviul. Plus feedback după demo pe live. **Le scriu eu, nu agentul.** | Fiecare D- important citează o linie din interviu |
| 8 | **Reguli nevalidate de client** (SLA-uri estimate, Q-007) | Input uman | Valorile pentru twist (ore pe zi, pauze, minim pe categorie, ore de noapte, reprogramare, anulare, rate) vin doar din interviu. Ce nu știu rămâne Q-. Administratorul validează regulile (item DoD). | `INTERVIEW.md` → secțiunea de validare |
| 9 | **Lipsă CSP** (Content-Security-Policy) | Securitate | `@fastify/helmet` cu CSP și HSTS. CORS doar pentru originea mea. | Test: răspunsul are header `content-security-policy` |
| 10 | **Rate limiter în memorie** (se pierde la restart) | Întrebare la susținere | Rate limit ținut în Postgres, pe login, înregistrare, resetare parolă și rezervare. | Test: a N+1-a cerere → 429, și după restart |
| 11 | **Linkuri `file:///home/deny/...` în README** | Nu merg pe GitHub | Doar linkuri relative în repo sau URL-uri publice. | `grep -rn "file:///" --include=*.md .` → nimic |
| 12 | **Fără conturi de test**; fluxul nu se putea verifica | Funcționalitate | Seed de producție cu câte un cont de test pe rol (cursant, instructor, admin), cu parole proprii (nu `admin123`), scrise în `SUBMISSION.md`. | `scripts/smoke.sh <url>` → login PASS pe fiecare rol |
| 13 | **Checkpoint S1 ratat** | Proces | Gate-urile (live, CI, interviu) și twist-ul gata până pe **20 decembrie**. În vacanță rămân doar finisajele. | Calendarul de mai jos |
| 14 | `npm audit`: 2 moderate | — (fără high) | `npm audit --omit=dev --audit-level=high` în CI. Orice high/critical rămas are o decizie D- cu explicație. | Pasul din CI |
| 15 | Fără video demo | −1 / Evaluare AI | Video de 3–5 minute, cu vocea mea, pe URL-ul live: fluxul principal + twist. | Link în `SUBMISSION.md` |

---

## 3. Regulile din Laborator 2 care se aplică direct la P32

**Deploy (partea A)**
- `/health` verifică și conexiunea la DB.
- Build de producție (`NODE_ENV=production`), cookie-uri `Secure`.
- Secrete doar în variabilele serverului. Fără valori de rezervă în cod (`process.env.X || 'dev'` interzis). Dacă lipsește o variabilă, aplicația nu pornește.
- DB persistent. Documentele din dosar în object storage sau volum, nu pe disc efemer.
- **Job-ul de reminder (cu o zi înainte) rulează pe server**, nu pe laptop.
- Migrațiile rulează automat la deploy.
- `scripts/smoke.sh <url>`: `/health` 200, login 200, rută protejată fără token 401, login cu fiecare cont de test. Îl rulez după fiecare deploy și în dimineața prezentării.

**Trasabilitate (partea D)**
- `docs/REQUIREMENTS.md`: un rând pe must, pe cerință tehnică, pe regulă din twist și pe item DoD. Coloane: ID, cerință, status (TODO/PARTIAL/OK), cod (fișier:linie), test, dovadă pe live.
- Nimic OK fără nume de test și fișier:linie.
- Fiecare funcție e legată de o rută și de un ecran. O funcție pe care n-o apelează nimeni nu există pentru notă.
- Primul `/plan` serios e pentru twist.

**Teste (partea E)**
- Concurență pe Postgres real cu cereri paralele (`Promise.all`): exact una reușește (DoD: două rezervări simultane pe aceeași mașină).
- Testul pică întâi, fără implementare.
- Edge cases pe twist: limita exactă de ore, pauza exactă, ziua schimbării orei (în ambele sensuri), mentenanță care acoperă parțial un slot, ore de noapte lipsă, rată scadentă neplătită.
- Eligibilitatea: minim 6 cazuri testate (DoD).
- Matricea rol × rută: 401 fără sesiune, 403 cu rolul greșit (instructorul vede doar ședințele lui, documentele doar cursantul lui și adminul).

**Securitate (partea F), înainte de fiecare merge**
- [ ] Fără secrete de rezervă în cod; fără `.env` în git
- [ ] Rolul îl stabilește serverul, niciodată corpul cererii
- [ ] Autorizare pe server la fiecare rută, cu test 401/403
- [ ] Rate limit la login, înregistrare, resetare, în DB
- [ ] Validare: 4xx la date greșite, nu 500; fără mesaje de eroare brute
- [ ] `npm audit` fără high/critical neexplicat
- [ ] CSP + HSTS; CORS doar pentru originea mea
- [ ] Sesiune în cookie HttpOnly + Secure + SameSite, nu în localStorage; protecție CSRF
- [ ] Conturi demo cu parole proprii; parola de admin nu e în repo
- [ ] Rezervarea folosește blocări în DB (constrângere de excludere `btree_gist`, tranzacție)

**Proces (partea G)**
- Minim 25 de commit-uri pe minim 8 zile; branch + PR + CI pe fiecare PR.
- Minim 8 decizii D-. Ce tai din scope devine decizie aprobată.
- `AI_LOG.md` scris de mine, cu ce am respins sau corectat. Minim 10 intrări, pe parcurs.
- Ce nu scrie agentul niciodată: interviul, datele clientului, `AI_LOG.md`, `RESPONSE.md`, rândurile OK din `SUBMISSION.md` fără dovadă.

---

## 4. Calendarul P2 (din Laborator 2)

| Când | Ce |
|---|---|
| joi 17 dec, la laborator | Review pe URL-ul live → **deploy-ul trebuie să existe până atunci** |
| până pe 20 dec | Gate-uri gata (live, CI, interviu) + twist implementat și testat. Demo pe live cu clientul |
| 21 dec – 10 ian | Edge cases, securitate, README, `SUBMISSION.md`, video |
| 7 ian | Promptul „Act as the AI evaluator” pe `SUBMISSION.md` |
| **duminică 10 ian, 23:59** | **Livrare finală P2.** Repo-ul se îngheață; aplicația trebuie să fie live la termen |
| marți 12 ian | Raportul AI pentru P2 |
| miercuri 13 ian | `RESPONSE.md` (scris de mine) |
| 14 sau 21 ian | Susținerea, pe URL-ul live, cu modificare fără AI |

---

## 5. Verificarea finală (Lab 2), toate trebuie să treacă

```bash
gh run list -L 3                                   # CI verde pe ultimul commit
python3 docs/agents/tools/ledger-lint.py           # trece
curl -sS -o /dev/null -w '%{http_code}\n' https://<url-live>/health   # 200
bash scripts/smoke.sh https://<url-live>           # toate PASS, inclusiv conturile de test
git log --format='%ad' --date=short | sort -u | wc -l   # cel puțin 8 zile
git log --oneline | wc -l                          # cel puțin 25 de commit-uri
ls README.md SUBMISSION.md AI_LOG.md INTERVIEW.md docs/REQUIREMENTS.md
git ls-files | grep -E '(^|/)\.env$' && echo "ATENȚIE: .env în repo"
grep -rn "file:///" --include=*.md .               # nimic
```

---

## 6. Întrebările de la susținere pentru P32 (să am răspunsul înainte)

- Cum găsești sloturile libere când ai 4 instructori, 3 mașini și 40 de cursanți?
- Cursantul are 28 de ore, dintre care 1 de noapte, și rata din noiembrie neplătită: poate rezerva? Poate merge la examen?
- Cum ai modelat regulile ca administratorul să le schimbe fără tine?
- (din raportul P08) Rate limiter-ul: ce se întâmplă la restart sau cu două instanțe?
- De ce o constrângere de excludere în Postgres și nu o verificare în cod?
