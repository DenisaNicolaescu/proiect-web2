# P32 · Școala de șoferi: ședințe, instructori, mașini, examene

Sursa: Catalog de proiecte · Web Avansat · Anul 3. Fișa este copiată din catalog, fără modificări de conținut.

Categoria A · Afaceri locale · Dificultate ★★★★ · Efort estimat ~38h · Runda 2 · 1 student

**Pe scurt:** platformă pentru o școală de șoferi reală: cursanți cu dosar și progres, programarea ședințelor de condus pe instructori și mașini, reguli legale de ore, pregătirea pentru examen, plăți în rate.

## 🧑 Input uman obligatoriu

O școală de șoferi reală. Interviu cu administratorul și cu un instructor: cum se programează ședințele azi, câte ore sunt obligatorii, ce reguli au pentru instructori (ore maxime pe zi, pauze), cum se alocă mașinile, ce documente cere DRPCIV la dosar, când e "gata de examen" un cursant. Obții programul real al unei săptămâni (anonimizat) ca seed. INTERVIEW.md + WEEK.md.

## Context real

Instructorul are agenda pe hârtie și un telefon care sună fără oprire. Cursantul vrea să știe când are următoarea ședință și câte ore mai are. Mașina 2 e la revizie și nimeni nu a anunțat cursanții de mâine. Administratorul numără manual orele ca să vadă cine poate merge la examen.

## Cerințe funcționale (must)

- Cursanți cu dosar (documente încărcate, stare: înscris → teorie → condus → examen → finalizat), categorie de permis, instructor preferat.
- Instructori cu program, mașini cu categorie, disponibilitate și **ferestre de mentenanță** (ITP, revizie).
- **Programarea ședințelor** de condus: cursantul vede sloturile reale (instructor + mașină disponibile simultan), rezervă, anulează după politică; instructorul confirmă efectuarea și notează observații.
- Progres: ore efectuate / obligatorii, lista de abilități bifate de instructor (parcare laterală, giratoriu...), **eligibilitate la examen** calculată din reguli.
- Programarea la examen: loturi pe date, confirmare, rezultat (admis / respins) și reprogramare cu regulile de așteptare.
- Plăți în rate: plan de plată, încasări, restanțe; o ședință nu se poate rezerva dacă rata scadentă nu e plătită (regulă configurabilă).
- Notificări: reminder cu o zi înainte, anulare de către instructor (mașina în service) cu propunere de reprogramare.
- Roluri: cursant, instructor (vede doar ședințele lui), administrator.

## Cerințe tehnice specifice

- Disponibilitatea e intersecția a trei calendare (cursant, instructor, mașină); funcție pură testată, inclusiv pe mentenanță și pe pauzele instructorului.
- Rezervarea e tranzacțională: aceeași mașină nu poate fi la doi instructori în același slot (test de concurență).
- Documentele din dosar în object storage, acces doar pentru cursant și administrator (test de autorizare).
- Eligibilitatea e un set de reguli date (nu cod), editabile de administrator.

## 🌀 Twist: regulile legale și "gata de examen"

Instructorul nu poate avea mai mult de X ore de condus pe zi și trebuie să aibă pauză între ședințe; cursantul are un minim de ore pe categorie, iar unele ore trebuie să fie **de noapte** sau **în afară localității** (cerințe reale, le iei din interviu); mașina trebuie să fie din categoria potrivită și să nu fie în mentenanță. "Gata de examen" = toate condițiile îndeplinite + toate abilitățile bifate + dosarul complet + plata la zi, iar aplicația arată exact ce lipsește. La un **respins la examen**, se aplică regulile de reprogramare (interval minim, ore suplimentare obligatorii dacă școala le cere). Totul testat pe regulile reale ale școlii.

## Variabilele tale

- Școala reală, instructorii și mașinile ei.
- Regulile reale de ore (zi, noapte, pauze, minim pe categorie) și de reprogramare după respins.
- Politica de anulare și legătura dintre rate și rezervări.

## ✅ Definition of Done

- Săptămâna reală e în sistem pe live; un cursant poate rezerva o ședință validă și nu poate rezerva una invalidă (cu explicație).
- Două rezervări simultane pe aceeași mașină nu reușesc amândouă (test).
- Eligibilitatea la examen e corectă pe minim 6 cazuri, inclusiv ore de noapte lipsă (teste).
- Anularea de către instructor propune automat reprogramare.
- Administratorul a validat regulile; feedback-ul e în INTERVIEW.md.

## La susținere te întrebăm

- Cum găsești sloturile libere când ai 4 instructori, 3 mașini și 40 de cursanți?
- Cursantul are 28 de ore, dintre care 1 de noapte, și rata din noiembrie neplătită: poate rezerva? Poate merge la examen?
- Cum ai modelat regulile ca administratorul să le schimbe fără tine?

## Cerințe comune (din catalog, secțiunea 2) — de reținut

- Setup agentic Graffino; `python3 docs/agents/tools/ledger-lint.py` trece.
- API documentat (OpenAPI sau API.md), înregistrat ca C- în docs/agents/CONTRACTS.md.
- Bază relațională cu migrări versionate, seed cu date reale, minim 6 tabele cu relații reale.
- `docker compose up` pornește tot local.
- Minim 2 roluri, parole hash-uite, autorizare verificată pe server.
- Validare pe server, protecție la SQL injection și XSS.
- Minim 10 teste relevante (minim 4 pe twist); CI pe GitHub Actions rulează testele și ledger-lint.py la fiecare push.
- Deploy live pe URL public cu HTTPS.
- Minim 25 de commit-uri pe minim 8 zile diferite.
- README.md, SUBMISSION.md, AI_LOG.md (min 10), docs/agents/DECISIONS.md (min 8 D-).
- Secrete doar în .env, niciodată în repo.
