# AI Log — Jurnal de interacțiune cu asistentul AI

Acest fișier documentează folosirea asistenților AI în proiectul P32 (Școala de șoferi: ședințe, instructori, mașini, examene): Claude Code în terminal, pentru plan, build și review, și Claude în chat, pentru pregătirea pașilor și verificarea documentelor. Conform politicii AI din catalogul cursului (`docs/catalog-rules.md`, secțiunea 4).

---

## Sesiunea 1 — 16 decembrie 2026 · Setup-ul proiectului

- **Data:** 2026-12-16
- **Ce am cerut:** Setup-ul agentic Graffino pentru P32, pe baza stack-ului descris de mine, și adăugarea fișei proiectului în `docs/brief.md`. Am răspuns la Q-001 (unde este fișa) și la Q-005 (pe ce runner rulează CI-ul) și am aprobat propunerea pentru D-010, CI-ul ca o condiție pentru merge.
- **Ce am primit:** `AGENTS.md`, `CLAUDE.md`, `CONTEXT.md`, skill-urile `/plan` și `/build` și registrul din `docs/agents/`, cu deciziile D-001 – D-010 și întrebările Q-001 – Q-008. Q-001 și Q-005 au fost marcate ca răspunse, iar D-009 a fost restrânsă la mediul local cu Docker Compose. Repo-ul public a fost creat pe GitHub în aceeași zi.
- **Ce am respins sau corectat și de ce:** Am păstrat stack-ul de la P08 (TypeScript, Fastify, Postgres, React), pe care îl cunosc deja, ca să pot explica și modifica singură codul la susținere. Am scos ce nu se potrivește la P32 (PostGIS, Leaflet, procesarea pozelor) și am adăugat btree_gist pentru ședințe care nu se pot suprapune. La Q-005 am ales ubuntu-latest, pentru că runner-ul self-hosted Graffino nu există pe contul meu și CI-ul n-ar fi rulat niciodată. Am cerut ca CI-ul să fie decizie (D-010), pentru că la P1 l-am ratat și am picat gate-ul.

---

## Sesiunea 2 — 16 decembrie 2026 · Scheletul aplicației și CI-ul

- **Data:** 2026-12-16
- **Ce am cerut:** `/plan` și `/build` pentru scheletul aplicației și pentru CI-ul din D-010. Am cerut o bază de date separată pentru teste, type-check și build în CI și amânarea MinIO. Dockerfile-ul aplicației a rămas pentru planul de deploy.
- **Ce am primit:** PR #1, cu serverul Fastify, clientul React + Vite cu o pagină provizorie, Docker Compose cu Postgres 16 și Mailpit și migrarea `btree_gist`. Serverul are ruta `GET /health`, care verifică și baza de date, și nu pornește dacă lipsește o variabilă obligatorie. Cele 11 teste au fost scrise înaintea codului; 9 dintre ele picau la început, pentru că lipsea comportamentul. PR-ul conține și `.github/workflows/ci.yml` și `README.md`, iar CI-ul a fost verde.
- **Ce am respins sau corectat și de ce:** Am refuzat imaginea pgsty/minio propusă de agent: e un fork neoficial pe care nu îl pot verifica, iar codul pentru documente nici nu era în pasul ăsta, așa că am amânat MinIO până la deploy (Q-009). Am cerut o bază separată pentru teste (app_test), ca testele să nu-mi șteargă datele locale, și typecheck + build în CI. Am ales numele „Start Auto”; numele școlii va veni din configurare, după acordul ei. Am verificat că testul /health a picat întâi (404) și abia apoi a trecut.

---

## Sesiunea 3 — 17 decembrie 2026 · Protecția branch-ului main

- **Data:** 2026-12-17
- **Ce am cerut:** Protecția branch-ului `main` și merge-ul PR #1. Conform D-010, protecția este setată de mine, nu de agent.
- **Ce am primit:** Ruleset-ul `main-ci` este activ pe `main`: cere pull request și check-ul `check` verde și blochează ștergerea branch-ului și force push-ul. PR #1 a fost integrat după activarea lui, cu merge commit. CI-ul de pe `main` a fost verde.
- **Ce am respins sau corectat și de ce:** Am creat eu ruleset-ul main-ci în GitHub (PR obligatoriu, check „check” obligatoriu, 0 aprobări, pentru că lucrez singură), ca un CI roșu să nu poată ajunge în main. Am cerut merge commit, nu squash, ca să păstrez commit-urile separate (am nevoie de minim 25 pe 8 zile, iar la P1 mi s-au reproșat commit-urile înghesuite).

---

## Sesiunea 4 — 17 decembrie 2026 · Regulile cursului și review-ul P1

- **Data:** 2026-12-17
- **Ce am cerut:** Adăugarea regulilor cursului în repo, ca agentul să le citească la fiecare `/plan` și `/build`. Apoi, adăugarea review-ului raportului de la Proiectul I.
- **Ce am primit:** PR #2, cu `docs/catalog-rules.md`, `docs/lab2.md` și `docs/LESSONS-P1.md`, plus secțiunea „Reguli de curs” din `AGENTS.md`, care le dă prioritate la livrabile, nume de fișiere și formate. PR #3, cu `docs/REVIEW-P1.md`: constatările raportului, verificate în codul P1, și regulile pentru Proiectul II. Ambele conțin doar documentație, iar CI-ul a fost verde.
- **Ce am respins sau corectat și de ce:** Am pus în repo regulile cursului (catalogul, secțiunile 1–8, și Lab 2), pentru că la P1 agentul nu le avea și așa s-au ratat CI-ul și SUBMISSION.md. Lab 1 nu l-am pus: e ghidul meu, iar exemplele lui sunt pentru alt proiect. Review-ul raportului P1 l-am făcut în proiect_web1, cu promptul din Lab 2: raportul era corect aproape peste tot, cu două cifre greșite (22 de PR-uri, nu 26; 52 de capturi, nu 56). Am refuzat ca agentul de acolo să modifice P1 sau să adauge CI-ul lui în P2; regulile le-am adus eu în P2. Fișierele cu regulile (și `docs/brief.md`) le-am pregătit cu Claude în chat, din documentele cursului, și le-am verificat înainte să le pun în repo.

---

## Sesiunea 5 — 17 decembrie 2026 · Livrabilele obligatorii în CI

- **Data:** 2026-12-17
- **Ce am cerut:** Livrabilele obligatorii și verificarea lor în CI: `docs/REQUIREMENTS.md`, `SUBMISSION.md` și, doar cu titluri, `INTERVIEW.md`, `WEEK.md` și `AI_LOG.md`. Am cerut și o limită de 500 kB pentru bundle-ul principal al clientului. Am aprobat modificarea lui D-010, ca să includă cele două verificări noi.
- **Ce am primit:** PR #4, cu toate fișierele cerute, scriptul `scripts/check-deliverables.sh` și doi pași noi în CI. `docs/REQUIREMENTS.md` are 44 de rânduri din fișă și catalog și 26 de reguli din review-ul Proiectului I; toate rândurile de must, twist și Definition of Done sunt TODO. Bundle-ul are acum 219 kB. CI-ul a fost verde pe PR și pe `main`.
- **Ce am respins sau corectat și de ce:** Agentul spunea că main nu e protejat; am verificat în Settings → Rules → Rulesets că main-ci e activ și i-am cerut să corecteze planul și D-010. Am verificat cu Claude (chat) că docs/brief.md e identic, cuvânt cu cuvânt, cu fișa P32 din catalog; rezumatul cerințelor comune de la final era incomplet (lipseau UI-ul responsive și conținutul README), așa că l-am înlocuit cu trimiterea la catalog-rules.md și am cerut cele două rânduri T- lipsă. Am cerut ca verificarea linkurilor locale să nu pice pe fișierele care doar descriu regula.

---

## Sesiunea 6 — 17 decembrie 2026 · Unde găzduiesc aplicația

- **Data:** 2026-12-17
- **Ce am cerut:** Să compar Render cu un VPS pentru deploy, gratuit, după tabelul din Lab 2 A.
- **Ce am primit:** Render gratuit are baza de date care expiră după 30 de zile, serviciul adoarme și nu are worker; un VM Azure for Students cu Docker Compose și Caddy nu are aceste probleme.
- **Ce am respins sau corectat și de ce:** Am renunțat la Render, deși la P1 îl folosisem, pentru că baza ar fi expirat înainte de susținere și reminder-ul din twist trebuie să ruleze pe server. Mi-am făcut contul Azure for Students, un buget cu alertă și domeniul startauto.duckdns.org.
- **Ce am învățat:** Un plan gratuit trebuie verificat după cât timp ține, nu doar după cât costă.

---

## Sesiunea 7 — 18 decembrie 2026 · Planul de deploy

- **Data:** 2026-12-18
- **Ce am cerut:** Un `/plan` pentru deploy după rețeta VPS din Lab 2 A, cu HTTPS, secrete doar pe server, migrații la deploy și deploy automat după CI.
- **Ce am primit:** Un plan cu Dockerfile, docker-compose.prod.yml, Caddyfile, deploy prin SSH și trei decizii de luat.
- **Ce am respins sau corectat și de ce:** Am ales să pun pe live întâi scheletul fără login, iar login-ul să vină în planul următor, ca problemele de deploy să nu se amestece cu cele de autentificare. Am cerut ca DEPLOY.md să spună că seed-ul de producție și smoke.sh vin cu login-ul.
- **Ce am învățat:** O decizie amânată trebuie scrisă undeva, altfel se pierde.

---

## Sesiunea 8 — 18 decembrie 2026 · Build-ul pornit fără /build

- **Data:** 2026-12-18
- **Ce am cerut:** Aprobarea planului. Textul de aprobare spunea însă și ce să facă, așa că agentul a construit fără să-i dau `/build`.
- **Ce am primit:** Codul și un raport cu toate verificările trecute.
- **Ce am respins sau corectat și de ce:** Nu m-am bazat pe raport. L-am pus să compare ce a făcut cu pașii din skill-ul /build. A recunoscut că două teste treceau înainte de cod, că a adăugat trei lucruri care nu erau în plan, că README-ul scria „Live” deși nu era nimic live și că lipseau întrebările Q- deschise. Am cerut să le repare, plus CSP și HSTS cu helmet, pe care checklist-ul de securitate le cere înainte de merge.
- **Ce am învățat:** Un raport cu toate verificările verzi nu înseamnă că s-a respectat procesul. Trebuie cerută dovada pas cu pas.

---

## Sesiunea 9 — 18 decembrie 2026 · Diff-ul înainte de push

- **Data:** 2026-12-18
- **Ce am cerut:** Să repare riscurile de pe live găsite la întrebarea „ce ar putea pica pe server și nu local”.
- **Ce am primit:** Reparațiile și întrebarea dacă să facă push.
- **Ce am respins sau corectat și de ce:** N-am lăsat push-ul în același prompt cu reparațiile. Am citit eu diff-ul fișier cu fișier (compose, Caddyfile, Dockerfile, workflow, configurarea serverului) și am verificat că nu sunt secrete sau valori de rezervă. La push, agentul a rulat comenzile fără să mi le arate, deși îi cerusem. L-am corectat și a salvat regula să arate comanda și să aștepte.
- **Ce am învățat:** Verific eu diff-ul înainte de push, nu după.

---

## Sesiunea 10 — 21 decembrie 2026 · Review pe PR-ul de deploy

- **Data:** 2026-12-21
- **Ce am cerut:** Trei sub-agenți care doar citesc (producție, securitate, teste), pe diff-ul PR-ului.
- **Ce am primit:** Șapte probleme. Cea mai importantă: secretele de deploy erau accesibile de pe orice branch.
- **Ce am respins sau corectat și de ce:** Am ales să repar șase și am lăsat una ca întrebare deschisă, pentru că fac oricum câte un merge pe rând. Testele le-am rulat și eu pe laptop, cu baza pornită, pentru că la sub-agent picaseră doar fiindcă baza era oprită.
- **Ce am învățat:** Nu repar tot ce găsește review-ul. Aleg după cât de probabil e și cât costă reparația.

---

## Sesiunea 11 — 23 decembrie 2026 · VM-ul în Azure și primul deploy

- **Data:** 2026-12-23
- **Ce am cerut:** Pașii pentru VM, Docker, utilizatorul deploy, .env și secretele, din DEPLOY.md.
- **Ce am primit:** Pașii, iar comenzile le-am rulat eu pe server.
- **Ce am respins sau corectat și de ce:** Azure a refuzat Sweden Central din cauza politicii abonamentului de student. Am căutat regiunile permise și am ales Austria East. Amprenta serverului am citit-o din portalul Azure și am comparat-o cu cea din terminal înainte să accept conexiunea. Primul deploy a picat la urcarea imaginii în GHCR, nu unde anunța documentul, așa că am cerut ca DEPLOY.md să fie corectat cu ce s-a întâmplat de fapt. A mers la re-run.
- **Ce am învățat:** Documentația scrisă înainte de primul deploy trebuie corectată după, cu ce s-a întâmplat de fapt.

---

## Sesiunea 12 — 26 decembrie 2026 · Documentația după primul deploy

- **Data:** 2026-12-26
- **Ce am cerut:** Să pun URL-ul live în README și să corecteze DEPLOY.md cu ce s-a întâmplat la primul deploy.
- **Ce am primit:** PR #7, cu URL-ul în README, cerințele de deploy pe OK și DEPLOY.md corectat: primul deploy a picat la urcarea imaginii, nu la pull.
- **Ce am respins sau corectat și de ce:** Agentul a găsit rânduri vechi în REQUIREMENTS.md. L-am lăsat să le treacă pe OK doar unde avea dovadă de pe live. T-11 a rămas PARTIAL, pentru că twist-ul nu are încă teste. Deploy #2 a mers din prima.
- **Ce am învățat:** Trebuie verificată și dovada, nu doar statusul.

---

## Sesiunea 13 — 26 decembrie 2026 · Interviul și săptămâna reală

- **Data:** 2026-12-26
- **Ce am cerut:** Să pun în formă de fișier conversațiile mele cu școala, pentru INTERVIEW.md și WEEK.md.
- **Ce am primit:** O structură în care citatele din WhatsApp erau copiate exact și orele din capturile ARR numărate. Interviul, acordul și alegerea a ce intră în fișiere au fost ale mele.
- **Ce am respins sau corectat și de ce:** Am verificat citatele cu conversația. Din capturile ARR am acoperit CNP-ul, numele cursantei și al profesorului.Doar școala și proprietarul apar cu nume, pentru că doar el și-a dat acordul. Ceilalți sunt C1–C8 și P1.
- **Ce am învățat:** Ce urc într-un repo public rămâne în istoric, deci verific înainte de commit.

---

## Sesiunea 14 — 28 decembrie 2026 · Răspunsurile școlii și deciziile

- **Data:** 2026-12-28
- **Ce am cerut:** Am adăugat eu în INTERVIEW.md răspunsurile școlii pentru twist și i-am cerut agentului să verifice să nu fie nume sau CNP-uri, apoi să facă din interviu propuneri de decizii și întrebări deschise.
- **Ce am primit:** Verificarea datelor personale și PR #8 cu interviul, PR #9 cu deciziile D-013–D-024 și „doar categoria B” în README, PR #10 cu deciziile mele pentru ce n-a spus școala.
- **Ce am respins sau corectat și de ce:** Am schimbat săptămâna de seed pe cea mai plină. La observații am ales ca elevul să le vadă pe ale lui, cum a zis școala. Am corectat sursele la trei decizii, ca să nu pară că vin de la școală când vin din fișă.
- **Ce am învățat:** Pot decide eu o regulă, dar trebuie să scriu că e decizia mea, nu a școlii.