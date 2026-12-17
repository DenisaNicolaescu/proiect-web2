Sursa: Lab 2 · De la Proiect I la Proiect II (Tehnologii Web II), copiat fără modificări de conținut.

# Lab 2 · De la Proiect I la Proiect II: live din prima zi, cu dovezi

Tehnologii Web II, Laborator · actualizat 3 decembrie 2026 · calendar după structura anului universitar ULBS

| **Cum lucrăm azi.** Am citit toate rapoartele de la Proiectul I. Codul a fost, în mare, bun. Punctele s-au dus în altă parte: aplicații care nu mergeau pe live, interviuri lipsă, CI pus în ultima zi și rânduri „OK” în SUBMISSION.md care nu se confirmau. Azi vă arăt unde s-au pierdut și cum le recuperați la Proiectul II. Fluxul din Lab 1 rămâne același (interviu, scope, design, /plan, /build, review). Adăugăm doar ce a lipsit: deploy din prima zi și o dovadă pentru fiecare lucru pe care îl afirmați. |
|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|

| **Regulă nouă la Proiectul II.** Aplicația stă pe un serviciu de hosting: AWS sau ce furnizor vreți (Render, Railway, Fly.io, Vercel, Azure, un VPS), cu URL public și HTTPS, din prima săptămână. **Tunelurile către laptop nu se acceptă** (trycloudflare.com, ngrok, localhost.run). Când închideți laptopul, URL-ul moare, și exact asta s-a întâmplat la un proiect în ziua evaluării. La prezentare, aplicația trebuie să meargă și cu laptopul vostru închis. |
|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|

## Ce au arătat evaluările Proiectului I

Ați predat 27 de proiecte. Media pe rubrica din Classroom a ieșit 73,6 din 100, iar nouă proiecte au trecut de 90. Pe criterii arată așa:

| Criteriu                | Maxim | Media | Procent |
|-------------------------|-------|-------|---------|
| Respectarea criteriilor | 20    | 14,8  | 74 %    |
| Research / Interviuri   | 10    | 6,0   | 60 %    |
| Funcționalitate         | 20    | 13,9  | 69 %    |
| Securitate              | 20    | 16,5  | 82 %    |
| Design                  | 20    | 15,9  | 79 %    |
| Evaluare AI             | 10    | 6,4   | 64 %    |

Cele mai slabe au fost Research și Evaluare AI. Mi se pare semnificativ: sunt exact cele două lucruri pe care agentul nu le poate face în locul vostru. Nu poate vorbi cu un om real și nu poate fi cinstit în SUBMISSION.md pentru voi.

### Gate-urile: unde se pierde nota întreagă

Un gate picat plafonează nota pe proiect la 4, oricât de bun e codul. 11 din 27 de proiecte au picat cel puțin unul. Cinci dintre ele aveau peste 60 de puncte pe rubrică, deci nu erau proiecte slabe. Erau proiecte bune cu o gaură.

| Gate                           | Proiecte picate | De ce                                                                                                                                                                                |
|--------------------------------|-----------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Aplicația merge pe URL-ul live | 6 (+3 la risc)  | 4 nu au fost deployate deloc, 1 era pe un tunel către laptop care a căzut, 1 era suspendat de proprietar. La risc: tunel temporar, conturi de test care nu merg, deploy după termen. |
| Input uman real                | 8 (+1 la risc)  | Interviu scris de agent, fișier cu „Pending”, ghid de interviu fără răspunsuri, șablon gol, fără participanți și fără dată.                                                          |
| Minim 10 teste trec în CI      | 4               | Niciun fișier în .github/workflows. Testele treceau doar local.                                                                                                                      |

Toate trei se rezolvă în primele zile, cu efort mic. Dacă le lăsați pe final, riscați tot proiectul pentru o problemă de configurare.

### Cele 10 greșeli care au costat cel mai mult

| \#  | Greșeala                                                                  | Câte proiecte                                                                             | Ce a costat                                   |
|-----|---------------------------------------------------------------------------|-------------------------------------------------------------------------------------------|-----------------------------------------------|
| 1   | Input uman lipsă, scris de AI, sintetic sau subțire                       | 8 gate-uri + 13 cu Research ≤ 5                                                           | Nota 4; la interviu inventat, risc de anulare |
| 2   | Fără deploy stabil (nedeployat, tunel, suspendat, după termen)            | 6 gate-uri + 3 la risc                                                                    | Nota 4; Funcționalitate și Design scăzute     |
| 3   | Must-uri sau twist doar parțial                                           | 14 cu Criterii 10; twist parțial la 16                                                    | 10 puncte pe criteriul eliminator             |
| 4   | Live, dar fluxul principal nu se putea verifica                           | 10 fără conturi de test valide, 6 cu setări greșite de producție, 5 cu worker-ul nepornit | Funcționalitate și Design la jumătate         |
| 5   | Fără CI sau CI pus în ultima zi                                           | 4 gate-uri + 3 adăugate la final                                                          | Nota 4; Evaluare AI                           |
| 6   | Rânduri „OK” false în SUBMISSION.md și alte afirmații care nu se confirmă | 10 + 7                                                                                    | −1 per rând (max −3); Evaluare AI 5           |
| 7   | Securitate de bază lipsă                                                  | 9 cu Securitate ≤ 10                                                                      | 10–15 puncte pe criteriul eliminator          |
| 8   | Istoric Git nerealist                                                     | 9 sub 8 zile, 13 înghesuite la final, 8 cu commit-uri dump                                | Evaluare AI; întrebări la susținere           |
| 9   | AI_LOG lipsă, scurt sau scris de agent                                    | 19                                                                                        | Evaluare AI 5 sau 7                           |
| 10  | SUBMISSION.md lipsă, în alt format sau fără video                         | 6 lipsă, 6 format greșit, 5 fără video                                                    | −1 per fișier lipsă; Evaluare AI              |

### Ce au făcut altfel proiectele de 90+

Toate nouă au fost live și stabile cu mult înainte de termen, cu un endpoint de health, HTTPS și rute protejate care răspundeau corect cu 401.

Toate aveau date reale sau oameni reali, cu sursă și dată. Unul a folosit un feed public plus observații pe teren, datate, cu poze. Altul a luat trei ani de date bugetare și a pus hash-ul fișierelor în repo. Altul a lucrat cu facturi reale, anonimizate, și cu un client care are nume. Deciziile D- citau interviul, așa că se vedea de ce produsul arată cum arată.

SUBMISSION.md era cinstit: PARȚIAL unde era parțial, secțiunea „Ce nu am terminat” completată, niciun OK fals. Regula de business era o funcție pură, cu multe teste, iar concurența era testată pe baza de date reală, cu cereri paralele. Câteva apărau integritatea și în baza de date (constrângeri, trigger-e, blocări pe rânduri), pe lângă codul din aplicație. Lucrau pe PR-uri, cu testele scrise întâi și CI verde aproape tot timpul.

Și totuși, chiar și acolo au rămas goluri: video lipsă, AI_LOG scris de agent, commit-uri înghesuite, login fără rate limit, lipsa conturilor de test. Le puteți evita pe toate.

## Raportul AI pentru Proiectul I: ce luați din el pentru Proiectul II

Proiectul I s-a susținut pe 3 decembrie, deci raportul AI nu vă mai schimbă nota. E totuși cea mai bună listă pe care o aveți cu ce să nu mai faceți. Citiți-l ca pe un code review de la un coleg pretențios.

1.  Luați fiecare punct și verificați-l în codul vostru.

2.  Notați ce ați fi făcut diferit dacă mai aveați două zile.

3.  Dacă punctul e corect, transformați-l într-o regulă, un test sau un pas de CI pentru Proiectul II.

4.  Puneți regulile în docs/REQUIREMENTS.md sau în checklist-ul de securitate, din prima zi.

La Proiectul II o să scrieți RESPONSE.md la raportul AI, înainte de prezentare. Comisia se uită și la cum răspundeți la review, pentru că asta faceți și la job.

> Read my AI evaluation report for Proiect I (pasted below). For each finding,
>
> tell me if it is correct by checking my repo, with file and line. Then turn
>
> every correct finding into a rule for my Proiect II: a checklist item, a test
>
> or a CI step. Don't write anything for me in my AI_LOG.

## Runda 2: alegerea Proiectului II

Pagina de alegere e deschisă pentru Runda 2, la același link ca la Runda 1. Regulile:

- Alegeți din P31–P60, P63 și P64. Proiectul îl ia primul care îl rezervă.

- P2 trebuie să fie din altă categorie decât P1. Dacă P1 a fost din categoria A, P2 nu poate fi tot din A.

- Dacă P1 a fost ★★★, P2 trebuie să fie ★★★★ sau ★★★★★.

- După rezervare, alocarea nu se mai schimbă. Citiți fișa de două ori înainte să apăsați „Rezervă”.

- Pagina dezactivează singură proiectele care nu vă respectă regulile. Dacă apare „Alegerea nu este deschisă acum”, reîncărcați pagina.

## Ce trebuie să aveți deja

- ☐ Fluxul din Lab 1: agent în auto mode, skill-ul Graffino rulat, /plan și /build funcționale

  > ☐ Proiectul II rezervat pe pagina de alegere, cu fișa citită de două ori

  > ☐ Raportul AI pentru Proiectul I citit

  > ☐ Un cont la furnizorul de hosting ales (partea A), cu o alertă de cost setată

  > ☐ Clientul sau dataset-ul pentru Proiectul II identificat

## Ce facem

| \#  | Pas                            | Când                     | Ce rezultă                                                      |
|-----|--------------------------------|--------------------------|-----------------------------------------------------------------|
| A   | Live din ziua 1                | Până pe 6 dec            | „Hello + login” pe un URL HTTPS stabil, cu deploy automat       |
| B   | CI din ziua 1                  | Până pe 6 dec            | Teste + ledger-lint.py în GitHub Actions, verde                 |
| C   | Input uman real                | Până pe 10 dec           | INTERVIEW.md / DATA.md / FIELD.md cu persoană, rol, dată, acord |
| D   | Must + twist, cu trasabilitate | Tot proiectul            | Fiecare cerință are cod, test și dovadă în docs/REQUIREMENTS.md |
| E   | Teste care contează            | Tot proiectul            | Twist-ul și concurența testate pe baza reală                    |
| F   | Securitate                     | Înainte de fiecare merge | Checklist trecut, review de securitate                          |
| G   | Proces cinstit                 | Zilnic                   | Commit-uri pe ≥ 8 zile, AI_LOG cu vocea voastră                 |
| H   | Predarea                       | 7–10 ian                 | SUBMISSION.md fără OK fals, conturi de test, video              |
| I   | Prezentarea                    | 11–21 ian                | Demo pe live, explicații, modificare fără AI                    |

Începeți cu A, B și C. Abia după aceea treceți la D.

## A. Live din ziua 1 (obligatoriu)

Tratați deploy-ul ca primul pas, nu ca ultimul. Un „hello + login” live din ziua 2 vă scapă de cel mai scump gate. În plus, problemele de producție (variabile de mediu, migrații, CORS, cookie-uri, HTTPS) apar acum, când le reparați în zece minute.

### Unde puneți aplicația

| Serviciu                                                       | Bun pentru                                       | De știut                                                                                                                          |
|----------------------------------------------------------------|--------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| AWS Lightsail sau EC2 + Docker Compose + Caddy                 | Control complet, worker-e, cron, disc persistent | Setați un buget și o alertă de cost din prima zi. Opriți ce nu folosiți.                                                          |
| AWS App Runner + RDS                                           | Container web fără server de administrat         | Worker-ul separat are nevoie de alt serviciu. Verificați costurile RDS.                                                           |
| VPS (Hetzner, DigitalOcean, Azure VM) + Docker Compose + Caddy | Ca EC2, setup simplu                             | Caddy face HTTPS automat. Un domeniu gratuit (de exemplu DuckDNS) e suficient.                                                    |
| Render                                                         | Web service + Postgres, deploy din GitHub        | Planul gratuit adoarme serviciul, iar primul request durează mult. Discul e efemer. Verificați condițiile bazei de date gratuite. |
| Railway / Fly.io                                               | Web + DB + worker în același proiect             | Verificați creditul lunar și limitele.                                                                                            |
| Vercel + Neon / Supabase                                       | Front-end și API serverless                      | Fără worker permanent. Rate limit sau cache în memorie nu funcționează între instanțe.                                            |

Ca studenți, aveți credite prin GitHub Student Developer Pack și AWS Educate. Ofertele se schimbă, așa că verificați-le înainte să alegeți.

### Rețeta AWS Lightsail (merge pe orice VPS)

1.  Creați o instanță Linux (Ubuntu) cu IP static și deschideți porturile 22, 80 și 443.

2.  Instalați Docker și pluginul Compose pe instanță.

3.  Faceți un domeniu care arată spre IP (domeniu propriu sau DuckDNS).

4.  Puneți pe server un docker-compose.prod.yml cu aplicația, baza de date și Caddy.

5.  Țineți secretele într-un fișier .env care există doar pe server, niciodată în repo.

6.  Pentru deploy automat, GitHub Actions intră prin SSH pe server și rulează docker compose pull și up.

Caddyfile minim (HTTPS automat):

```
app.exemplu.duckdns.org {
reverse_proxy web:3000
}
```


docker-compose.prod.yml, schelet:

```
services:
web:
image: ghcr.io/<user>/<repo>:latest
env_file: .env
depends_on: [db]
restart: unless-stopped
worker:
image: ghcr.io/<user>/<repo>:latest
command: npm run worker
env_file: .env
restart: unless-stopped
db:
image: postgres:16
env_file: .env
volumes: [pgdata:/var/lib/postgresql/data]
restart: unless-stopped
caddy:
image: caddy:2
ports: ["80:80", "443:443"]
volumes: [./Caddyfile:/etc/caddy/Caddyfile, caddy_data:/data]
restart: unless-stopped
volumes:
pgdata:
caddy_data:
```


Imaginea, portul și comanda worker-ului le adaptați la stack-ul vostru.

### Regulile deploy-ului

1.  HTTPS, un URL care nu se schimbă și deploy automat la fiecare merge pe main.

2.  Un endpoint de health (/health sau /api/health) care verifică și conexiunea la baza de date.

3.  Build de producție, nu dev server: NODE_ENV=production (sau echivalentul din stack-ul vostru) și cookie-uri Secure.

4.  Secretele stau doar în variabilele de mediu ale serverului. Nu în repo și nici ca valoare de rezervă în cod.

5.  Baza de date e persistentă. SQLite pe discul efemer al unui PaaS dispare la primul redeploy. Fișierele încărcate merg într-un volum sau în S3.

6.  Worker-ele și job-urile programate rulează pe server. Dacă twist-ul vostru are un job, job-ul trebuie să ruleze în producție, nu pe laptop.

7.  Migrațiile rulează automat la deploy.

8.  Seed-ul de producție conține datele reale de care are nevoie Definition of Done și câte un cont de test pentru fiecare rol.

9.  În dimineața prezentării, deschideți URL-ul. Planurile gratuite adorm sau se suspendă fără să vă anunțe.

### Prompt-uri

```
/plan Deploy skeleton on <AWS Lightsail | Render | Railway | ...>: the app with
the login page and a /health endpoint that also checks the DB. HTTPS, production
build, secrets only in the server's environment, a persistent DB, migrations at
deploy, automatic deploy when main changes. Write the steps in docs/DEPLOY.md and
record the hosting choice as a PROPOSAL for DECISIONS.md.
```


> Check the production setup like a reviewer. Read the Dockerfile, the compose or
>
> provider config and the env handling. Report: dev server or debug mode in prod,
>
> env vars with fallback values in code, data on ephemeral disk, background jobs
>
> that do not run on the server, missing migrations at deploy, cookies without
>
> Secure, wrong BASE_URL. File and line for each. Don't fix anything yet.

```
Write a smoke test script scripts/smoke.sh that takes the live URL as an argument:
/health returns 200, the login page returns 200, a protected API route returns 401
without a token, and the login of each test account works. Print PASS or FAIL per line.
```


Rulați scripts/smoke.sh după fiecare deploy. Și încă o dată în dimineața prezentării.

## B. CI din ziua 1

Patru proiecte nu au avut niciun workflow. Alte trei l-au adăugat în ultima zi. CI-ul e un singur fișier și vă ia cam 15 minute. Faceți-l în prima zi, cu un singur test real, iar de acolo doar adăugați teste.

> Create .github/workflows/ci.yml: on push and pull_request, install, run the
>
> linter, run all tests against a real Postgres service container, then run
>
> python3 docs/agents/tools/ledger-lint.py. Fail the job on any error.
>
> Then push a branch and show me the run with gh run watch.

Un exemplu pentru Node + Postgres (adaptați-l la stack-ul vostru):

```
name: ci
on: [push, pull_request]
jobs:
test:
runs-on: ubuntu-latest
services:
db:
image: postgres:16
env: { POSTGRES_PASSWORD: test, POSTGRES_DB: app_test }
ports: ["5432:5432"]
options: --health-cmd pg_isready --health-interval 5s --health-retries 10
env:
DATABASE_URL: postgres://postgres:test@localhost:5432/app_test
steps:
- uses: actions/checkout@v4
- uses: actions/setup-node@v4
with: { node-version: 22, cache: npm }
- run: npm ci
- run: npm run lint
- run: npm test
- run: python3 docs/agents/tools/ledger-lint.py
```


Verificați:

```
gh run list -L 5 # ultimele rulări, toate verzi
gh run view --log-failed # de ce a picat, dacă a picat
```


Câteva reguli:

- Testele E2E (Playwright) rulează și ele în CI. Un test care merge doar pe laptopul vostru nu dovedește nimic pentru evaluator.

- Cu CI roșu nu faceți merge. Reparați întâi.

- Lăsați ledger-lint.py în pace: nu îl înlocuiți cu un script al vostru și nu îl săriți în CI.

- Adăugați npm audit (sau echivalentul) în CI, ca să vedeți devreme dependențele vulnerabile.

## C. Input uman real (gate)

Aici au picat opt proiecte. Mulți au crezut că un ghid de interviu, o listă de ipoteze sau o comparație cu alte aplicații e suficientă. Nu e. Ghidul e doar lista de întrebări, ipotezele sunt presupunerile voastre, iar comparația e desk research. Gate-ul cere un om real sau date reale.

### Ce contează ca input uman

| Contează                                                                   | Nu contează                                            |
|----------------------------------------------------------------------------|--------------------------------------------------------|
| O persoană reală, cu nume (sau inițiale cu acord) și rol                   | „Un ospătar, anonimizat”, fără dată                    |
| Data și canalul (față în față, telefon, email)                             | Fișier creat în ziua predării, cu dată pusă retroactiv |
| Întrebările voastre și răspunsurile ei, citate                             | Text generat de agent „în stilul unui interviu”        |
| Ce ați schimbat în produs după interviu (D- care citează interviul)        | Reguli de business inventate sau „date orientative”    |
| Dataset real: URL-ul sursei, data descărcării, licența, hash-ul fișierului | Seed sintetic prezentat ca real                        |
| Feedback după demo, pe live, de la clientul real                           | „Neefectuat la momentul redactării”                    |

Alegeți o sursă care se potrivește proiectului. Pentru o aplicație despre o ligă de amatori, vorbiți cu cineva dintr-o ligă de amatori, nu din una profesionistă. Un om potrivit valorează mai mult decât trei nepotriviți. Dacă intervievați o rudă, scrieți asta în fișier.

### Ce face agentul și ce nu face

Agentul vă poate ajuta să pregătiți întrebările și, după interviu, să transformați răspunsurile în decizii. Răspunsurile însă nu le scrie el. Un interviu inventat înseamnă proiect anulat și o discuție la decanat, iar eu chiar nu vreau să ajungem acolo.

> I'm preparing the interview for P<nn> with <role> at <place>.
>
> Read the project sheet in README.md. Propose 12 open questions that decide my
>
> variables and the twist: <list the variables>. No yes/no questions. Mark which
>
> answer changes which requirement. Don't invent answers.

După interviu:

> Here are my notes from the interview with <name, role, date>, pasted as-is.
>
> Don't change the quotes. For each answer that changes a requirement, write a
>
> PROPOSAL for DECISIONS.md that cites the interview line. What is still unclear
>
> becomes a Q- question in OPEN-QUESTIONS.md.

Șablon minim pentru INTERVIEW.md:

```
# Interviu · <Nume Prenume sau inițiale>, <rol>, <organizație>
- Data și canalul: 2026-12-08, față în față la <loc>
- Acord: a fost de acord cu notițe și cu folosirea răspunsurilor în proiect
- Durata: 35 min
## Întrebări și răspunsuri
1. <întrebarea voastră>
> „<răspunsul, citat>”
## Ce schimb în produs
- D-007: <decizia> (din răspunsul 4)
## Feedback după demo pe live (data)
- …
```


Faceți interviul până pe 10 decembrie. Demo-ul pe live cu clientul îl faceți până pe 20 decembrie, înainte de vacanță, ca să aveți timp să notați feedback-ul.

## D. Must + twist: fiecare cerință are cod, test și dovadă

La 16 proiecte twist-ul a fost parțial. Lipsea un edge case sau un parametru, ori funcția exista dar nu o apela nimeni. Câțiva aveau motorul twist-ului scris și testat, dar neconectat la vreo rută.

Ca să nu vi se întâmple, faceți din prima zi o matrice de trasabilitate și țineți-o la zi:

```
Create docs/REQUIREMENTS.md from the project sheet in README.md: one row per must,
per technical requirement, per twist rule and per Definition of Done item.
Columns: ID, requirement, status (TODO/PARTIAL/OK), code (file:line),
test (test name), live proof (URL or step). Don't mark anything OK without
a test name and a file:line.
```


Câteva reguli:

- Twist-ul îl începeți în prima săptămână. Primul /plan serios să fie despre el.

- Regula de business stă într-o funcție pură, separată de framework. Se testează ușor și o explicați ușor la prezentare.

- Fiecare funcție e legată de o rută și de un ecran. Pentru notă, o funcție pe care n-o apelează nimeni nu există.

- Parametrii vin de la client, nu de la voi și nici de la mine. Puneți valorile din interviu și faceți-i configurabili.

- Cerințele din DoD care cer timp (N zile pe live, N utilizatori, N înregistrări) începeți-le devreme. În ultima săptămână nu mai aveți cum să le adunați.

- Minim două roluri reale, cu permisiuni diferite. Un singur admin definit în variabilele de mediu nu se pune.

> Check the code against docs/REQUIREMENTS.md like a strict evaluator. For each
>
> row marked OK, find the code and the test and confirm they exist and are wired
>
> into a route and a screen. Report every row that is not really OK, with the reason.
>
> Look for functions that nothing calls.

## E. Teste care contează

| Greșeală frecventă                                                        | Ce faceți în schimb                                                                                   |
|---------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------|
| Testul de concurență mock-uiește baza de date și „simulează” atomicitatea | Porniți N cereri paralele (Promise.all) pe Postgres real, în CI. Exact una reușește.                  |
| Teste pe cod mort sau pe un map scris în test                             | Testul apelează codul aplicației, prin funcție sau prin API                                           |
| Test „deterministic” care nu compară rezultatele                          | Rulați de două ori și comparați explicit rezultatul                                                   |
| Lipsesc edge case-urile twist-ului                                        | Ziua schimbării orei (în ambele sensuri), egalitate, listă goală, suprapunere parțială, limita exactă |
| Test care trece oricum                                                    | Faceți testul să pice întâi, fără implementare. Dacă nu pică, nu testează nimic.                      |
| Suita E2E rulează doar local                                              | Rulați-o în CI, pe fiecare PR                                                                         |

> For the twist rule in <file>, list the edge cases a strict examiner would try:
>
> boundaries, ties, empty input, DST change in both directions, concurrent requests.
>
> Write one failing test per case first, against the real DB where state matters.
>
> Show me that each one fails for the right reason before you implement.

> Review the test suite: find tests that mock the system under test, tests with
>
> no assertions, tests that call dead code, and tests that pass even when the
>
> feature is removed. File and line for each.

## F. Securitate: checklist înainte de fiecare merge

Securitatea e criteriu eliminator. La Proiectul I au apărut cel mai des: login fără rate limit (15 proiecte), header-e de securitate lipsă (10), vulnerabilități high sau critical nerezolvate (9), găuri de autorizare (6) și secrete de rezervă în cod (4).

- ☐ Fără secrete de rezervă în cod, adică fără process.env.JWT_SECRET \|\| 'dev-secret'. Dacă variabila lipsește în producție, aplicația refuză să pornească.

  > ☐ Fără .env în git. Verificați .gitignore din prima zi. Un secret care a ajuns în istoric trebuie rotit; nu ajunge să-l ștergeți.

  > ☐ Rolul îl stabilește serverul, niciodată corpul cererii. Nimeni nu-și alege singur rolul ADMIN la înregistrare.

  > ☐ Autorizarea se verifică pe server pentru fiecare rută, cu un test pe matricea rol × rută (401 și 403).

  > ☐ Rate limit la login, înregistrare, resetare parolă, OTP și PIN-uri, ținut în DB sau în Redis dacă aveți mai multe instanțe.

  > ☐ Validarea pe server întoarce 4xx la date greșite sau lipsă, nu 500, și nu trimite clientului mesaje de eroare brute.

  > ☐ npm audit --omit=dev (sau echivalentul): niciun high sau critical rămas nerezolvat fără o explicație în DECISIONS.md.

  > ☐ Header-e de securitate: CSP și HSTS (de exemplu cu helmet). CORS doar pentru originea voastră, nu \*.

  > ☐ Token-urile nu stau în localStorage. Folosiți cookie HttpOnly, Secure și SameSite, plus protecție CSRF pe formulare.

  > ☐ Conturile demo au parole proprii, nu admin123, iar parola de admin nu apare în repo.

  > ☐ Stream-urile publice (SSE, WebSocket) nu trimit date private oricui se conectează.

  > ☐ Operațiile concurente critice folosesc blocări în baza de date (SELECT … FOR UPDATE, constrângeri unice).

> Spin up a Security Engineer sub-agent that does not edit files. Review the whole
>
> repo against this checklist: <paste the checklist>. Also try, by reading the code,
>
> to become admin from a normal account, to read another user's data, and to send
>
> invalid input that returns 500. Report only real problems, with file and line.

La prezentare o să vă cer să demonstrați protecția la SQL injection și XSS. Raportul Security Engineer-ului e o repetiție bună.

## G. Proces cinstit: Git, registru, AI_LOG

### Git

Aveți nevoie de minim 25 de commit-uri, pe minim 8 zile diferite. Dacă faceți un /plan și un /build pe zi, ajungeți acolo fără să vă gândiți.

- Evitați commit-urile dump cu mii de linii. Comisia o să vă întrebe de ele.

- Lucrați pe branch-uri, cu PR-uri. CI rulează pe fiecare PR.

- Nu editați fișiere direct pe GitHub cu mesaje generice și nu puneți node_modules în repo.

- Commit-urile făcute toate în ultimele 2 zile, commit-urile goale sau cu date modificate costă −1 punct.

- Checkpoint-ul de duminică, 13 decembrie, 23:59, chiar se verifică: CI verde, deploy live, schema DB, minim 3 decizii D-, interviul început.

### Registrul

- La final, minim 8 decizii D-, fiecare cu motivul ei.

- Când schimbați codul, decizia veche devine „superseded”. Nu o lăsați să contrazică codul.

- Dacă tăiați ceva din scope, scrieți asta ca decizie aprobată. Altfel pare că ați uitat.

- API-ul e documentat (OpenAPI sau API.md) și înregistrat ca C- în CONTRACTS.md.

### AI_LOG.md, scris de voi

Minim 10 intrări. Intrările bune spun ce ați respins sau ce ați corectat:

```
## 2026-12-09 · Algoritmul de departajare
- Am cerut: ...
- Am primit: ...
- Ce am respins sau corectat și de ce: agentul a ordonat după sosire;
regula clientului e după suma maximă, apoi după ora proxy-ului. Am cerut un test.
- Ce am învățat: ...
```


Dacă la fiecare intrare scrie „am luat totul așa cum era”, e un semnal prost. Un log rescris în ultima zi se vede în istoricul Git, iar unul scris de agent („AI a promovat…”) se recunoaște din prima frază.

## H. Predarea: SUBMISSION.md fără OK fals

Zece proiecte au pierdut puncte pe rânduri „OK” care nu se confirmau. Evaluatorul AI verifică fiecare rând. Un PARȚIAL scris cinstit nu vă costă nimic, pe când un OK fals costă un punct pe rând.

- Folosiți formatul exact din catalog, secțiunea 5: tabelul de self-check, „Ce nu am terminat” și „Cum verifici twist-ul”.

- Fiecare OK are o dovadă: numele testului și fișier:linie, sau pasul de urmat pe live.

- Puneți conturi de test pentru fiecare rol și verificați cu scripts/smoke.sh că merg pe live. „Parola la cerere” sau doar SSO înseamnă că evaluatorul nu poate intra.

- Faceți un video demo de 3–5 minute pe URL-ul live, cu vocea voastră, cu fluxul principal și twist-ul.

- Țineți README-ul la zi: scope, stack, variabile, diagramă de arhitectură, URL live. Fără link-uri file:///.

- Numiți fișierele exact ca în catalog (INTERVIEW.md, nu Interview.md). Evaluatorul caută după nume.

### Predarea în Classroom și termenul

- Predați în Classroom link-ul repo și URL-ul live, înainte de termen. Un repo pe care l-am găsit eu căutând nu e o predare.

- După termen, repo-ul se îngheață. Evaluăm ultimul commit dinainte de termen, iar ce urmează după nu se punctează, oricât de bun ar fi.

- Classroom marchează predarea întârziată ca „Done late”, și asta se vede.

- Aplicația trebuie să fie live la termen. O oră mai târziu e deja prea târziu.

> Act as the AI evaluator from the catalog (section 6). Read SUBMISSION.md and check
>
> every row against the repo, the CI logs and the live URL. For each row: CONFIRMED,
>
> NOT CONFIRMED (why) or PARTIAL. Also list missing deliverables: video, test accounts,
>
> AI_LOG entries, decisions, files with the wrong name. Don't edit anything.

Rulați prompt-ul pe 7 ianuarie. Cu trei zile înainte aveți timp să reparați ce găsește; cu trei ore, nu prea.

## I. Prezentarea: pregătiți-vă fără agent

Prezentarea (susținerea) durează 12 minute. O faceți pe URL-ul live, cu proiectul deschis în editor.

| Minute | Ce se întâmplă                                                    | Cum vă pregătiți                                                                                |
|--------|-------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| 0–2    | Demo pe live: fluxul principal și twist-ul                        | Repetați demo-ul pe live, nu pe localhost                                                       |
| 2–5    | Explicați 2 fragmente alese de comisie, de obicei din raportul AI | Citiți-vă codul. Pentru fiecare fișier important: ce face, de ce așa, ce se strică fără linia X |
| 5–10   | Modificarea surpriză, fără AI (nici în editor, nici în terminal)  | De două ori pe săptămână, faceți singuri o schimbare mică în twist, cu test                     |
| 10–12  | Întrebări din DECISIONS.md, AI_LOG.md și raportul AI              | Fiecare decizie D- trebuie să o puteți apăra                                                    |

Modificarea surpriză poate fi, de exemplu, un câmp nou cu validare, migrare și UI, o regulă de business schimbată, un filtru nou în API cu test, un bug de pe live reprodus cu un test și reparat, un rol nou sau un endpoint făcut idempotent.

> Ask me 10 questions a strict examiner would ask about my code, my decisions
>
> and my AI report. One at a time. Wait for my answer, then tell me what was
>
> weak in it. Don't give me the answers first.

> Pick a small change a committee could ask for in my twist. Describe it only,
>
> in 3 lines. I'll implement it without you, then you review my diff.

## Prompt-uri utile, pe scurt

| Când              | Prompt                                                                                                                                                 |
|-------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------|
| Începutul zilei   | „Read docs/REQUIREMENTS.md and OPEN-QUESTIONS.md. What is the most important thing left for the twist and the gates? Propose today's plan in 5 lines.” |
| Înainte de /build | „Is there anything left? What could make this fail on the live server and not locally?”                                                                |
| După /build       | „Show me the proof: the exact command you ran and its output. Then run scripts/smoke.sh against the live URL.”                                         |
| Bug pe live       | „Write a test that reproduces this bug first. Show me that it fails. Then fix it.”                                                                     |
| Înainte de merge  | „Spin up a Security Engineer and a Test Reviewer sub-agent. Neither edits files. Report only real problems.”                                           |
| Cu 3 zile înainte | „Act as the AI evaluator from the catalog and check SUBMISSION.md row by row.”                                                                         |

Lucrați cu Codex sau Antigravity? Prompt-urile merg la fel. Pentru /plan și /build folosiți prompt-urile 2 și 3 din Lab 1.

## Tips & tricks

- Rezolvați gate-urile întâi. Live, CI și interviul în primele zile, iar restul lunii lucrați liniștiți.

- Testați pe live, nu doar pe localhost. Deschideți URL-ul după fiecare merge. O problemă găsită în ziua 3 vă costă zece minute; aceeași problemă găsită în ziua predării vă poate costa gate-ul.

- Când agentul spune „All tests pass”, cereți-i comanda și output-ul. Fraza singură nu e o dovadă.

- Dacă ați corectat același lucru de două ori și tot e greșit, rulați /clear și scrieți un prompt mai bun. A treia corectură rar ajută.

- Exersați fără agent. La prezentare modificați codul singuri.

- Dați /clear între sarcini. O conversație scurtă merge mai bine decât una de trei ore.

- Câteva lucruri nu le scrie agentul niciodată: interviul, datele clientului, AI_LOG-ul, RESPONSE.md și rândurile OK din SUBMISSION.md fără dovadă.

## Calendarul Proiectului II

Calendarul urmează structura anului universitar 2026–2027 a Facultății de Inginerie (Hotărârea Senatului nr. 2758 din 25.06.2026). Cu săptămâna asta cu tot, mai avem 5 săptămâni de activitate didactică. Ultimele două (11–24 ianuarie) sunt pentru prezentarea proiectelor. Asta înseamnă că Proiectul II se construiește în decembrie și se predă înainte de 11 ianuarie.

| Săptămâna        | Perioada        | Ce faceți                                                                                                                                  | Termen                                        |
|------------------|-----------------|--------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------|
| S10              | 30 nov – 6 dec  | Susținerile P1 (joi 3 dec, făcute). Laboratorul 2. Rezervați P2 pe pagina de alegere. Începeți P2: A (deploy), B (CI), C (interviu).       | Rezervarea P2: duminică 6 dec, 23:59          |
| S11              | 7 – 13 dec      | Build P2: schema DB, auth, primul /plan pentru twist. La laborator (joi 10 dec): verificăm live, CI și interviul pe proiectul fiecăruia.   | **Checkpoint P2: duminică 13 dec, 23:59**     |
| S12              | 14 – 20 dec     | Build P2: core, twist, teste pe regulile de business, seed real. La laborator (joi 17 dec): review pe URL-ul live, cu întrebările voastre. | —                                             |
| Vacanță          | 21 dec – 10 ian | Edge cases, securitate, demo cu clientul, README, SUBMISSION.md, video. Dacă lucrați în vacanță e alegerea voastră; termenul rămâne fix.   | **Livrare finală P2: duminică 10 ian, 23:59** |
| S13 · prezentări | 11 – 17 ian     | Raportul AI pentru P2 (marți 12 ian), răspunsul vostru în RESPONSE.md (miercuri 13 ian), prezentările P2 la laborator (joi 14 ian).        | Nu se mai lucrează la cod după livrare        |
| S14 · prezentări | 18 – 24 ian     | Prezentările P2 rămase, la laborator (joi 21 ian). Notele finale în Classroom.                                                             | Ultima zi de prezentări: joi 21 ian           |

Sesiunea de examene a facultății începe pe 25 ianuarie, iar până atunci proiectele trebuie să fie notate.

Țineți cont de vacanță când vă planificați. Între 21 decembrie și 10 ianuarie nu avem laborator, deci nu aveți pe cine întreba. Terminați gate-urile (live, CI, interviu) și twist-ul până pe 20 decembrie, iar pentru vacanță lăsați doar finisajele.

## Ce trebuie să aveți la checkpoint (duminică 13 decembrie, 23:59)

- ☐ Proiectul II rezervat, fișa citită, docs/REQUIREMENTS.md creat

  > ☐ Aplicația live pe un serviciu de hosting (AWS sau altul), HTTPS, cu /health și login

  > ☐ Deploy automat la merge pe main

  > ☐ .github/workflows/ci.yml cu teste pe Postgres real și ledger-lint.py, verde

  > ☐ Interviul făcut (sau dataset-ul real descărcat), în INTERVIEW.md / DATA.md / FIELD.md

  > ☐ Schema DB cu migrațiile inițiale

  > ☐ Minim 3 decizii D-, cel puțin una care citează interviul

  > ☐ Primul /plan aprobat pentru twist

  > ☐ Commit-uri în cel puțin 3 zile diferite, primele intrări în AI_LOG.md

## Verificare finală (înainte de livrare)

Rulați comenzile în folderul proiectului. Toate trebuie să treacă:

```
gh run list -L 3 # CI verde pe ultimul commit
python3 docs/agents/tools/ledger-lint.py # trece
curl -sS -o /dev/null -w '%{http_code}\n' https://<url-live>/health # 200
bash scripts/smoke.sh https://<url-live> # toate PASS, inclusiv conturile de test
git log --format='%ad' --date=short | sort -u | wc -l # cel puțin 8 zile
git log --oneline | wc -l # cel puțin 25 de commit-uri
ls README.md SUBMISSION.md AI_LOG.md INTERVIEW.md docs/REQUIREMENTS.md
git ls-files | grep -E '(^|/)\.env$' && echo "ATENȚIE: .env în repo"
```


Dacă vreo comandă dă eroare, copiați mesajul exact și aduceți-l la laborator.

## Surse

- Catalog de proiecte · Web Avansat · Anul 3: secțiunile 2 (cerințe tehnice), 4 (politica AI), 5 (livrabile și SUBMISSION.md), 6 (grila și gate-urile), 7 (susținerea)

- Structura anului universitar 2026–2027, ULBS (Hotărârea Senatului nr. 2758 din 25.06.2026), pagina Facultății de Inginerie

- Lab 1, De la idee la plan: fluxul interviu → design → /plan → /build → review

- Rapoartele AI pentru Proiectul I (fiecare student îl are pe al lui)

- AWS Lightsail: documentația pentru instanțe și IP static

- Caddy: HTTPS automat

- GitHub Actions: service containers (Postgres)
