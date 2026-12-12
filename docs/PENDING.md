# Pending work

Updated 10 December 2026. Keep this file current: move items, mark them done, add what Brahim asks for.

## 1. On the test version, waiting for Brahim's approval before going live

These are built on `staging` and not yet on `main`. Don't extend them to other courses until Brahim validates.

- ESG Fundamentals (c1) visual pilot: cover slides, one idea per slide, 8 engravings, 3 key-figure screens, end-of-module and end-of-course screens.
- ESG Standards and Reporting (c2) visual extension, built on the c1 pattern: cover slides, 8 engravings (landscape of standards, who feeds whom, four gates, GRI layers, TCFD compass, CSRD funnel, double materiality, one source/four outlets), 3 key-figure screens (130,000 t Scope 3, 61 %, 77 SASB industries), end screens. Drawing labels are bilingual from now on.
- Corporate Governance (c5) visual extension, same pattern: 7 engravings (chain of accountability, board table, two gears, shield, one scale, three lines of defence, four dials), 3 key-figure screens (20–25 %, 43 %, 20 %), end screens.
- Materiality and ESG Strategy (c6) visual extension: 8 engravings, 3 key-figure screens (400, 23 000, 60).
- ESG Data and KPIs (c7) visual extension: 8 engravings, 2 key-figure screens (34,5 and 35).
- Practical ESG Reporting (c8) visual extension: 7 engravings, 3 key-figure screens (1 420, 75–95 M£, 2,1).
- Sustainable Finance (c9) and Greenwashing (gw) visual extensions: 7 engravings each, 3 key figures in c9.
- The other 40 courses have the structure of the upgrade (cover slides, split lists, end screens) but not yet their engravings: to be drawn course by course.
- GRI 1 (g1) engravings done: 7 drawings, 2 key figures.
- GRI 2 (g2, human rights) engravings done: 7 drawings, 2 key figures.
- GRI 3 (g3, sector standards) engravings done: 6 drawings, 2 key figures.
- GRI 4 (g4, the landscape) engravings done: 6 drawings.
- GRI 5 (g5, exam preparation) engravings done: 2 drawings, 2 key figures. The GRI track (g1 to g5) is complete.
- Carbon accounting (ghg) engravings done: 5 drawings, 2 key figures.
- Circular economy (ce) engravings done: 3 drawings. Fourteen remaining courses are mostly plain text cards (wa, jt, sp: one deck each), so engravings have little room there.
- ISO 9001 (i9) engravings done: 9 drawings, approved in principle by Brahim on three samples.
- Sober dialogue transcript on ISO 9001 (i9).
- Certificate renaming for ISO courses ("Standard knowledge certificate", track "ISO Management Systems Specialist, attested by Ankaa Academy").
- Onboarding (presentation, 3 questions, personal path), guided tour, first-time tips, test area in Profile.
- Illustrated engraved garden on the home screen.
- Card of the day on a signpost in the garden, with full-screen 3D flip.
- No-scroll slide decks (all courses).
- Case company introduced before its first mention (all courses).

## 2. Priorities chosen by Brahim (in this order)

1. **Extend the visual upgrade to every course** (after the c1 pilot is approved): cover slides, one idea per slide, engravings for the key notions of each course (6–8 per course, B1 style), A3 key-figure screens, end-of-module and end-of-course screens. One course at a time, screenshots to Brahim.
2. **New reporting-standards courses**: ISSB (IFRS S1/S2), SASB, SA8000, CDP, AA1000 (principles, stakeholder engagement, assurance). Same standard as the GRI and ISO tracks (serious simulation, exam). Discuss the content plan with Brahim before writing.
3. **Bring the four climate and energy courses (e1, e3, e4, e5, 6 lessons each) up to the level of the renewables course (e2, 21 lessons)**: depth, hand calculations, worked examples, exam.
4. **Sober dialogue format everywhere**: extend the i9 transcript format to the other courses with scenes (21 courses, about 81 scenes), each with its own learner role in `SOBER_ROLE`. Only after the i9 format is approved.

## 3. Content debt

- ~~**Answer length rule**~~ Done 11 Dec 2026: `node tools/check-content.js` reports 0 problems on all 50 courses (about 490 questions rewritten, EN and FR). Keep it at zero: run check-content before every push.
- GRI 4 (11 lessons) and ISO 45001 (16 lessons) are below target depth.
- GRI 5 mock exams have no timer.
- Engraving labels inside the c1 drawings are French only; translate when the style is approved.
- Long course names are truncated on garden labels; Brahim may want a short name per course.
- Lesson covers sometimes name the case company in a goal before the in-lesson introduction (it is introduced on the course page). Brahim to decide whether to add a short mention.
- **No-scroll debt:** at 411 x 760, 72 slides out of 603 decks still overflow inside their card (by 5 to 250 px) even after the automatic shrink, mostly first lessons of the supply chain, GHG, ISO, GRI, energy and AI courses. The page itself never scrolls. Fix by splitting the slide in two or tightening the text. List: `node tools/check-fit.js`.
- Exercises (not decks) may still scroll on small phones; Brahim to decide.

## 4. Later (Brahim said "after")

- Supabase scripts, run by Brahim on his PC with guidance: `progress-safety.sql`, then `admin-setup.sql`.
- SMTP sender for about 50 testers (Supabase default sender for the pre-test).
- Serving the app at ankaapartners.com/ankaa-academy (rewrite in the website repo `Theeluvatar/ankaa-website`).
- **Google Play release.** Done in the app (Dec 2026): account deletion (Profile → Delete my account, public page `delete-account.html`, SQL `account-delete.sql` that Brahim must run in Supabase), installable app (`manifest.webmanifest`, icons in `assets/icon-*.png`), offline use (`sw.js`), accessibility pass. Still to do: (1) Brahim runs `account-delete.sql`. (2) Decide the web address: the Android wrapper (Trusted Web Activity) needs `/.well-known/assetlinks.json` at the root of the domain, which a `github.io/ankaa-academy/` project site cannot serve; use a subdomain such as academy.ankaapartners.com pointed at GitHub Pages, or a `theeluvatar.github.io` user-site repo. (3) Build the Android package (PWABuilder or Bubblewrap, target API 36) and put its signing fingerprint in assetlinks.json; the signing key stays with Brahim. (4) Play Console: data safety form (email, first name, learning progress; deletion link), content rating, store listing, closed test with 12 testers for 14 days if the account is personal. Google sign-in still optional.

## 5. Reviews by people (not Claude)

- Written exams global review; a Lean Black Belt for the Lean track (Green Belt project rubric); a lawyer for certificate wording; an ISO auditor and a GRI-certified reviewer. Optionally reword certificate "sub" lines to speak of knowledge rather than competence.
