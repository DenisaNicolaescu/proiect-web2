# CONTEXT — P32 driving school platform vocabulary

<!-- graffino-agentic:begin v1 -->
> The approved terms for this project. Use each term exactly as defined, in the part
> of speech given. Never swap in a synonym; never use a word on an _Avoid_ line.
<!-- graffino-agentic:end -->

**Student** (noun) — a person enrolled in the driving school (cursant), with a file and progress.
_Avoid_: trainee, learner, client

**Student file** (noun) — the record of one student: personal data, documents, progress, exams, payments (dosar).
_Avoid_: profile, account

**Instructor** (noun) — a person who teaches driving sessions at the school (instructor).
_Avoid_: teacher, driver

**Admin** (noun) — a school staff user who manages students, instructors, cars, schedules and payments.
_Avoid_: manager, superuser

**Session** (noun) — one scheduled driving lesson for a student with an instructor and a car (ședință).
_Avoid_: lesson, appointment, booking

**Car** (noun) — a school vehicle assigned to sessions (mașină).
_Avoid_: vehicle

**Exam** (noun) — an official test a student takes, with a date and a result (examen).
_Avoid_: test

**Instalment** (noun) — one scheduled part of a student's payment plan (rată).
_Avoid_: installment, payment part

**Hours rule** (noun) — a legal limit or minimum on session hours, enforced when scheduling (reguli legale de ore).
_Avoid_: quota

## The school's terms

From the interview (`INTERVIEW.md`, answer number in brackets) and `WEEK.md`. The Romanian
word is the school's; the English one is used in code and documents.

**Theory** (noun) — the first stage of the course, 24 hours in class, following the group's schedule (pregătire teoretică, ore de legislație) [2, 3].

**Practice** (noun) — the second stage of the course, 30 hours of driving with an instructor (pregătire practică) [2, 4].

**Group** (noun) — the students who take theory together on one fixed schedule (grupă, serie) [3, 11].
_Avoid_: class, cohort

**Theory teacher** (noun) — the person who teaches theory to a group; not an instructor (profesor de legislație) [11].

**Teaching hour** (noun) — 50 minutes of driving followed by a 10-minute break; two can be joined as 50+50 minutes and a 20-minute break (oră didactică) [5, 10].

**Session block** (noun) — the 2 hours a session takes in the calendar: 1h40 of driving and a 20-minute break [12].

**Night driving** (noun) — practice done at night, 2 of the 30 hours; the school did not say from what hour, see Q-017 (conducere de noapte) [14].

**Availability** (noun) — the times an instructor enters, date by date, when they can teach; not a fixed weekly schedule [11, 12].

**School car** (noun) — a car of the school that is available, approved and authorised for teaching (mașină de școală) [6].

**Maintenance** (noun) — a period when a car is in service or at its periodic technical inspection and takes no sessions (revizie, ITP) [18].

**Ready for the exam** (adjective) — a student who has met every exam condition; for the school, all theory and practice hours, and the brief adds skills, file and payments, see D-020 (gata de examen) [8].

**Failed** (adjective) — the result of an exam the student did not pass; after a failed practical exam the student waits 15 days and drives 6 more hours (respins) [15].

**Lost session** (noun) — a session the student did not cancel at least 24 hours before (ședință pierdută) [16].

**Observations** (noun) — the instructor's notes on a session (observații) [13].
_Avoid_: comments, chat

**Medical certificate** (noun) — the document stating that the student is medically fit, needed to start the course (aviz medical) [1].

**Psychological certificate** (noun) — the document stating that the student is psychologically fit, needed to start the course (aviz psihologic) [1].

**Criminal record** (noun) — the criminal record document, needed to start the course and for DRPCIV (cazier judiciar) [1, 7].

**Identity card** (noun) — the student's identity document, needed to start the course; DRPCIV needs a copy (CI) [1, 7].

**School record** (noun) — the school's document of the student's training, part of the DRPCIV documents (fișă de școlarizare) [7].

**Request to the commander** (noun) — the written request in the DRPCIV documents (cerere către comandant) [7].

**Licence fee** (noun) — the driving licence fee, whose proof goes with the DRPCIV documents (taxă permis auto) [7].

**DRPCIV** (noun) — the state authority for driving licences and vehicle registration; it receives the student's exam documents [7].

**ARR** (noun) — the Romanian road authority (Autoritatea Rutieră Română); the school keeps its groups and training records in the ARR app [9].
