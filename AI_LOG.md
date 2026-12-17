# AI Log — Jurnal de interacțiune cu asistentul AI

Acest fișier documentează folosirea asistenților AI în proiectul P32 (Școala de șoferi: ședințe, instructori, mașini, examene): Claude Code în terminal, pentru plan, build și review, și Claude în chat, pentru pregătirea pașilor și verificarea documentelor. Conform politicii AI din catalogul cursului (`docs/catalog-rules.md`, secțiunea 4).

---

## Sesiunea 1 — 16 decembrie 2026

- **Data:** 2026-12-16
- **Ce am cerut (What I asked):**  
  Setup-ul agentic Graffino pentru P32, pe baza stack-ului descris de mine, și adăugarea fișei proiectului în `docs/brief.md`. Am răspuns la Q-001 (unde este fișa) și la Q-005 (pe ce runner rulează CI-ul) și am aprobat propunerea pentru D-010, CI-ul ca o condiție pentru merge.

- **Ce am primit (What I received):**  
  `AGENTS.md`, `CLAUDE.md`, `CONTEXT.md`, skill-urile `/plan` și `/build` și registrul din `docs/agents/`, cu deciziile D-001 – D-010 și întrebările Q-001 – Q-008. Q-001 și Q-005 au fost marcate ca răspunse, iar D-009 a fost restrânsă la mediul local cu Docker Compose. Repo-ul public a fost creat pe GitHub în aceeași zi.

- **Ce am făcut cu răspunsul (What I did with the response):**  
  Am păstrat stack-ul de la P08 (TypeScript, Fastify, Postgres, React), pe care îl cunosc deja, ca să pot explica și modifica singură codul la susținere. Am scos ce nu se potrivește la P32 (PostGIS, Leaflet, procesarea pozelor) și am adăugat btree_gist pentru ședințe care nu se pot suprapune. La Q-005 am ales ubuntu-latest, pentru că runner-ul self-hosted Graffino nu există pe contul meu și CI-ul n-ar fi rulat niciodată. Am cerut ca CI-ul să fie decizie (D-010), pentru că la P1 l-am ratat și am picat gate-ul.

---

## Sesiunea 2 — 16 decembrie 2026

- **Data:** 2026-12-16
- **Ce am cerut (What I asked):**  
  `/plan` și `/build` pentru scheletul aplicației și pentru CI-ul din D-010. Am cerut o bază de date separată pentru teste, type-check și build în CI și amânarea MinIO. Dockerfile-ul aplicației a rămas pentru planul de deploy.

- **Ce am primit (What I received):**  
  PR #1, cu serverul Fastify, clientul React + Vite cu o pagină provizorie, Docker Compose cu Postgres 16 și Mailpit și migrarea `btree_gist`. Serverul are ruta `GET /health`, care verifică și baza de date, și nu pornește dacă lipsește o variabilă obligatorie. Cele 11 teste au fost scrise înaintea codului; 9 dintre ele picau la început, pentru că lipsea comportamentul. PR-ul conține și `.github/workflows/ci.yml` și `README.md`, iar CI-ul a fost verde.

- **Ce am făcut cu răspunsul (What I did with the response):**  
  Am refuzat imaginea pgsty/minio propusă de agent: e un fork neoficial pe care nu îl pot verifica, iar codul pentru documente nici nu era în pasul ăsta, așa că am amânat MinIO până la deploy (Q-009). Am cerut o bază separată pentru teste (app_test), ca testele să nu-mi șteargă datele locale, și typecheck + build în CI. Am ales numele „Start Auto”; numele școlii va veni din configurare, după acordul ei. Am verificat că testul /health a picat întâi (404) și abia apoi a trecut.

---

## Sesiunea 3 — 17 decembrie 2026

- **Data:** 2026-12-17
- **Ce am cerut (What I asked):**  
  Protecția branch-ului `main` și merge-ul PR #1. Conform D-010, protecția este setată de mine, nu de agent.

- **Ce am primit (What I received):**  
  Ruleset-ul `main-ci` este activ pe `main`: cere pull request și check-ul `check` verde și blochează ștergerea branch-ului și force push-ul. PR #1 a fost integrat după activarea lui, cu merge commit. CI-ul de pe `main` a fost verde.

- **Ce am făcut cu răspunsul (What I did with the response):**  
  Am creat eu ruleset-ul main-ci în GitHub (PR obligatoriu, check „check” obligatoriu, 0 aprobări, pentru că lucrez singură), ca un CI roșu să nu poată ajunge în main. Am cerut merge commit, nu squash, ca să păstrez commit-urile separate (am nevoie de minim 25 pe 8 zile, iar la P1 mi s-au reproșat commit-urile înghesuite).

---

## Sesiunea 4 — 17 decembrie 2026

- **Data:** 2026-12-17
- **Ce am cerut (What I asked):**  
  Adăugarea regulilor cursului în repo, ca agentul să le citească la fiecare `/plan` și `/build`. Apoi, adăugarea review-ului raportului de la Proiectul I.

- **Ce am primit (What I received):**  
  PR #2, cu `docs/catalog-rules.md`, `docs/lab2.md` și `docs/LESSONS-P1.md`, plus secțiunea „Reguli de curs” din `AGENTS.md`, care le dă prioritate la livrabile, nume de fișiere și formate. PR #3, cu `docs/REVIEW-P1.md`: constatările raportului, verificate în codul P1, și regulile pentru Proiectul II. Ambele conțin doar documentație, iar CI-ul a fost verde.

- **Ce am făcut cu răspunsul (What I did with the response):**  
  Am pus în repo regulile cursului (catalogul, secțiunile 1–8, și Lab 2), pentru că la P1 agentul nu le avea și așa s-au ratat CI-ul și SUBMISSION.md. Lab 1 nu l-am pus: e ghidul meu, iar exemplele lui sunt pentru alt proiect. Review-ul raportului P1 l-am făcut în proiect_web1, cu promptul din Lab 2: raportul era corect aproape peste tot, cu două cifre greșite (22 de PR-uri, nu 26; 52 de capturi, nu 56). Am refuzat ca agentul de acolo să modifice P1 sau să adauge CI-ul lui în P2; regulile le-am adus eu în P2. Fișierele cu regulile (și `docs/brief.md`) le-am pregătit cu Claude în chat, din documentele cursului, și le-am verificat înainte să le pun în repo.

---

## Sesiunea 5 — 17 decembrie 2026

- **Data:** 2026-12-17
- **Ce am cerut (What I asked):**  
  Livrabilele obligatorii și verificarea lor în CI: `docs/REQUIREMENTS.md`, `SUBMISSION.md` și, doar cu titluri, `INTERVIEW.md`, `WEEK.md` și `AI_LOG.md`. Am cerut și o limită de 500 kB pentru bundle-ul principal al clientului. Am aprobat modificarea lui D-010, ca să includă cele două verificări noi.

- **Ce am primit (What I received):**  
  PR #4, cu toate fișierele cerute, scriptul `scripts/check-deliverables.sh` și doi pași noi în CI. `docs/REQUIREMENTS.md` are 44 de rânduri din fișă și catalog și 26 de reguli din review-ul Proiectului I; toate rândurile de must, twist și Definition of Done sunt TODO. Bundle-ul are acum 219 kB. CI-ul a fost verde pe PR și pe `main`.

- **Ce am făcut cu răspunsul (What I did with the response):**  
  Agentul spunea că main nu e protejat; am verificat în Settings → Rules → Rulesets că main-ci e activ și i-am cerut să corecteze planul și D-010. Am verificat cu Claude (chat) că docs/brief.md e identic, cuvânt cu cuvânt, cu fișa P32 din catalog; rezumatul cerințelor comune de la final era incomplet (lipseau UI-ul responsive și conținutul README), așa că l-am înlocuit cu trimiterea la catalog-rules.md și am cerut cele două rânduri T- lipsă. Am cerut ca verificarea linkurilor locale să nu pice pe fișierele care doar descriu regula.
