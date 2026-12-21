# Pending work

Updated 18 December 2026. Keep this file current: move items, mark them done, add what Brahim asks for.

**Every item carries one status. Only these words count:**

| Status | Meaning | Who may build it |
|---|---|---|
| **READY** | Brahim said go, in his own words, on the date given | Brahim's sessions; the contributor only if the item also says `for <name>` |
| **WAITING FOR BRAHIM** | A pilot to approve or a decision to make first | Nobody |
| **IN PROGRESS (<name>)** | Someone is building it | Only that person |
| **DONE (<date>)** | Built; see the review log | Nobody |

An item with no status, or one that says "only after X is approved", is **not ready**. Only Brahim's own sessions change a status to READY, and only after Brahim says so in chat; write the date. A course or pattern being on the live app does not mean its format is approved for other courses.

## 1. Published on 14 December 2026, formats still to be approved

Everything below went live with the 14 December release (pull request 1). Publishing them was not an approval of their format: **don't extend any of these patterns to other courses until Brahim validates it and the matching item in section 2 says READY.**

- Tester welcome letter and tester questionnaire (`tester.js`, admin "Tester feedback" section); table created by Brahim on 14 Dec.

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
- Carbon Accounting (c3) and Social Responsibility (c4) courses built from Brahim's scripts, with engravings: 7 drawings in c3, 7 drawings and 2 key figures in c4, plus cover motifs.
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

1. **Handed to Sicypher on 18 Dec 2026: the drawings for every course left are item 1b. Brahim's sessions no longer draw courses; they audit. Extend the visual upgrade to every course** (engraved drawing style approved by Brahim on 16 Dec 2026; match the courses already drawn, no new mockups needed): cover slides, one idea per slide, engravings for the key notions of each course (6–8 per course, B1 style), A3 key-figure screens, end-of-module and end-of-course screens. One course at a time, screenshots to Brahim.
1a. **DONE (Sicypher): all 10 merged into staging: i14 16 Dec (PR #4), i0 17 Dec (PR #5), i26, i28, i31, i37, i45, i50, i53, ic 18 Dec (PRs #6 to #13, labels enlarged and collisions fixed by Brahim's session); goes live with the next release; READY for Sicypher (16 Dec 2026, Brahim in chat: ISO track first, style approved, match it). Drawings for the 10 ISO-track courses with none yet**: i0, i14, i26, i28, i31, i37, i45, i50, i53, ic. Match the engraved navy-and-gold style of the ISO 9001 course (`courses/art-i9.js`, placements in `ACAD_ART_PLACE.i9`): 6–8 drawings per course on its key notions, plus key-figure screens where a number carries the lesson; English and French labels; checked at 411 x 760 in day and night. **Do i14 first and open its pull request alone**: Brahim's session audits it before the other nine start. Brahim's sessions do not touch these 10 courses' drawings meanwhile.
1b. **READY for Sicypher (18 Dec 2026, Brahim in chat: "add the full list of courses that he needs to do… in a way that he finishes all the illustrations"). Drawings for all 29 courses that have none yet.** Work down the list in this order without waiting for an answer between courses: finish one course, open its pull request, start the next. Brahim's session audits the pull requests in batches. Same style and rules as item 1a (match `courses/art-i9.js` and the 11 ISO courses).
   - Supply chain: `sc` Responsible Supply Chains, `so` Sourcing and Supplier Relationships, `sp` Sustainable Procurement for Buyers, `sd` Demand Planning and S&OP, `si` Inventory and Operations Planning, `sl` Logistics, Networks and Distribution, `sr` Risk, Resilience and Sustainability.
   - Lean: `lw` White Belt, `ly` Yellow Belt, `lg` Green Belt.
   - Climate and energy: `e2` Renewable Power, `e1` Climate Science and Scenarios, `e3` Storage, Grids and Hydrogen, `e4` Fuels and Low-Carbon Industry, `e5` Carbon Capture, Storage and Removal.
   - Reporting standards: `issb` IFRS S1 and S2, `sasb` SASB, `cdp` CDP, `aa1000` AA1000, `sa8000` SA8000.
   - Sustainability: `co` Becoming an ESG Consultant, `wa` Water Stewardship, `jt` Just Transition and Social Impact.
   - AI: `ai` AI for ESG Teams, `ai1` Working Professionally with LLMs, `ai2` RAG and MCP, `ai3` Automation and AI Agents, `ai4` AI-Assisted Development, `ai5` AI Visual Content.

   How:
   - One branch and one pull request per course: `work/sicypher-<course id>`, always branched from the latest `staging`. Push the same day.
   - 6–8 drawings per course on its key notions, plus key-figure screens where a real number from the lesson carries the point. Courses made mostly of text cards (`sp`, `wa`, `jt`) may have fewer (3–5); say so in the pull request.
   - Labels inside drawings: font size 10 at least (on the 300-wide canvas), short words, never crossing a line or another shape, never running past the frame. Check the French version especially: it is longer. Split a long label on two lines rather than shrinking it.
   - Every figure in a drawing comes from the lesson text; no invented numbers.
   - Before each push: `check-content`, `test-lessons <id>`, `check-case-order`, `check-fit <id>` in EN and FR, all at 0 problems; look at every drawing at 411 x 760, English day and French night.
   - Each pull request adds only `courses/art-<id>.js`, one script line in `index.html`, its review-log entry and the regenerated `docs/COURSES.md`.
   - When the whole list is done, add one line under this item: "1b finished <date>, waiting for audit". Nothing else to ask.
   - 1b finished 2026-12-19. Audited 19 Dec: 23 courses merged into staging (#18 to #23, #25 to #41); #42 to #47 closed because those AI courses are being replaced (drawings for the new AI courses will follow once Brahim approves them).
1c. **READY for Sicypher (19 Dec 2026, Brahim approved the course text: "Approved"). Drawings for `aif` AI Fundamentals for Professionals**, same style and rules as 1b, one pull request `work/sicypher-aif`. Eight drawings, one per idea below, placed on the slide named:
   - next-token prediction (aifm1l1, "How an answer is produced");
   - the context window as a desk that fills up (aifm1l2, "What fills the context window");
   - the four model types as a family tree (aifm1l3, "Three common types");
   - a cost meter: tokens in, tokens out, price (aifm1l4, "What a task really costs" key figure: $6.60 a month);
   - personal account versus business plan (aifm2l1, "Personal account or business plan");
   - the prompt as a brief with four parts (aifm3l1, "The four parts of a brief");
   - the verification funnel: locate, compare, recompute, record (aifm4l2, "Tracing a claim");
   - the four data classes (aifm5l1, "Four classes, four rules").
   The old AI courses (`ai`, `ai1` to `ai5`) are being rebuilt one by one (see "AI track rebuild"); do not start new drawings for them.

2. **DONE (14 Dec). New reporting-standards courses**: ISSB (IFRS S1/S2), SASB, SA8000, CDP, AA1000 (principles, stakeholder engagement, assurance). Same standard as the GRI and ISO tracks (serious simulation, exam). Plan agreed (Dec 2026): five standalone courses in the order ISSB, SASB, CDP, AA1000, SA8000; ISSB deep (16 lessons), the others about 11; one shared case company, Alvorada Foods. **ISSB done (14 Dec, `issb`). SASB done (14 Dec, `sasb`). CDP done (14 Dec, `cdp`). AA1000 done (14 Dec, `aa1000`). SA8000 done (14 Dec, `sa8000`).** All five built; engravings still to do for them.
3. **DONE (14 Dec). Bring the four climate and energy courses (e1, e3, e4, e5, 6 lessons each) up to the level of the renewables course (e2, 21 lessons)**: depth, hand calculations, worked examples, exam. Done 14 Dec 2026: e1, e3, e4, e5 each at 18 lessons, 6 modules, exam 30 (`e1-b.js`, `e3-b.js`, `e4-b.js`, `e5-b.js`). Engravings for the new lessons still to do.
4. **DONE (14 Dec; approved by Brahim on 14 Dec after audit, "adjust then and correct what should be corrected"). Sober dialogue format everywhere**: the ISO 9001 transcript format on 28 courses (i9 plus 27 by Sicypher, 95 scenes), each with a learner job title in `SOBER_ROLE`. ISO-track titles changed to in-house roles after audit. Pull request 2.

## 2a. WAITING FOR BRAHIM: requested on 14 December 2026, do nothing before he says go

Rule 7 applies to all three: show Brahim 2 to 3 rendered mockups before building. Pilot first.

### Badges (achievements)

A full set of badges users unlock by using the app, each shown with a short celebration animation in the spirit of Duolingo: a medal that pops in, a light burst, a haptic tap on Android, the badge name and one line. Engraved navy-and-gold style, not cartoon.

**Not annoying (hard rules):**
- At most one badge animation per screen change, and never in the middle of a lesson, quiz or exam: they wait for the end screen.
- Several badges earned at once: one animation for the best, the others in a single "and 2 more" line.
- Animation under 2 seconds, skippable with one tap, and a setting to turn animations off (reduced motion is respected by default).
- Old progress counts: on first launch after release, badges already earned are granted silently and shown once in a summary, not one by one.

**Where users see them:** Account > a "Badges" subsection with a grid of all badges, earned in colour, locked ones greyed with what is needed ("3 of 10 modules"), and the date each was earned.

**Badge list (draft; tiers in brackets):**

| Family | Badges |
|---|---|
| Streaks (days in a row with at least one lesson or card) | 3, 7, 14, 30, 60, 100, 200, 365 days; "Comeback": restart a streak after a break of 7+ days |
| Lessons finished | 1 (first lesson), 10, 25, 50, 100, 250, 500, all lessons of the catalogue |
| Modules finished | 1, 5, 10, 25, 50, 100 |
| Module quizzes | First quiz passed; 10, 25, 50 quizzes passed; "Clean sheet": a quiz with every answer right first time (1, 10, 25) |
| Final exams and certificates | First certificate; 3, 5, 10, 20, 30 certificates; "Top mark": an exam passed with 100 %; "Mock master": all GRI 5 mock exams passed in time |
| Specialisations | First specialisation earned; one badge per specialisation (sustainability, GRI, ISO, supply chain, Lean Six Sigma, climate and energy, AI, reporting standards when its track exists); "Polymath": specialisations in 3 different domains |
| Domains explored | First course started in each domain; "Explorer": a lesson finished in every domain |
| Accuracy | 10, 50, 200 exercises right first time in a row (across sessions); "Number cruncher": 25, 100 calculation exercises right |
| Leaves | 100, 500, 1 000, 5 000, 10 000 leaves earned; first course unlocked with leaves |
| Card of the day and garden | 7, 30, 100 cards collected; a full card set of one domain; garden fully grown |
| Habits | "Early bird" (a lesson before 7:00), "Night owl" (after 22:00), "Weekend learner" (4 weekends in a row), "Full week" (a lesson each day Monday to Sunday) |
| Courses | Each course finished gets its own small badge shown in that course's colour (57 today, grows with the catalogue) |
| Bilingual | A lesson finished in each language |
| Profile and first steps | Onboarding finished, guided tour finished, profile picture or path set |

To decide with Brahim: final list and tiers, names in English and French, whether badges show on the public certificate page, whether leaves are awarded for badges (probably not, to keep leaves tied to learning).

### Specialisations page in Account

A full, browsable list of all specialisations, reachable from Account (a section already exists on another screen; make it reachable here too). For each: the courses it requires, which are done, which are left, and a "next course to take" button, so a learner can plan a path.

### Domains page in the introduction

One page in the onboarding presentation listing the domains the app covers (sustainability, reporting standards, ISO management systems, supply chain, operational excellence and Lean Six Sigma, climate and energy, AI), each with an engraved icon and the number of courses, read from the catalogue so it stays current.

### Course recommendation questionnaire (parked 18 Dec 2026)

Brahim, 18 Dec: "Let's park the questionnaire for later". Proposed approach when it comes back: about 2 minutes, 4 direct questions (role, goal, sector, time per week) plus 3 short scenario questions to judge level; result = a starting course and a path of 3 to 4 courses; reuse the answers already given in the intro. Mockups first.

### People and human rights section (plan under review)

Five new courses proposed on 18 Dec 2026 in the Claude doc "Ankaa Academy: People and human rights section, course plan". Do not build before Brahim approves the plan.

### AI track rebuild (approved 19 Dec 2026)

Brahim, 19 Dec, after the review in the Claude doc "Ankaa Academy: AI courses review and rebuild plan": "Okay, proceed." Seven courses replace the six current ones (about 106 lessons): AI Fundamentals for Professionals, AI for ESG and Sustainability Work, AI Governance, Risk and Regulation (new), Connected AI (RAG and MCP), Automation and AI Agents, AI-Assisted Development, AI Visual Content. One case company per course; the current AI courses stay visible until each replacement is live.
- **DONE (19 Dec 2026, Brahim: "Approved"):** AI Fundamentals for Professionals (`aif`) live: 5 modules, 17 lessons, 30-question exam, case company Orvella Foods. `ai1` retired (hidden from Explore and search, still open to learners who started it); `aif` replaces `ai1` in the AI specialisation, and an `ai1` certificate still counts (`CERT_EQUIV` in `index.html`). Drawings: item 1c.
- **BUILT, ON THE TEST VERSION ONLY (19 Dec 2026, Brahim: "Approved! Do all remaining courses"):** course 2, AI for ESG and Sustainability Work (`aie`): 5 modules, 18 lessons, 30-question exam, case company Norvia Building Materials. Shown only on /staging/ (`TEST_ONLY` in `index.html`). Waiting for Brahim's phone review. On approval: remove it from `TEST_ONLY`, retire `ai` (add to `RETIRED` and `CERT_EQUIV`), drawings item for Sicypher.
- **BUILT, ON THE TEST VERSION ONLY (19 Dec 2026):** course 3, AI Governance, Risk and Regulation (`aig`, new): 5 modules, 19 lessons, 30-question exam, case company Talmar Logistics. Outline: `docs/outline-aig.md`. Waiting for Brahim's phone review; on approval remove it from `TEST_ONLY`.
- **BUILT, ON THE TEST VERSION ONLY (19 Dec 2026, Brahim: "Build them"):** course 4, Connected AI (`aic`): 4 modules, 15 lessons, 30-question exam, case Veltis Packaging. Outline: `docs/outline-aic.md`. On approval: remove from `TEST_ONLY`, retire `ai2`.
- **BUILT, ON THE TEST VERSION ONLY (19 Dec 2026):** course 5, Automation and AI Agents (`aia`): 4 modules, 13 lessons, 30-question exam, case Solenne Hotels. Outline: `docs/outline-aia.md`. On approval: remove from `TEST_ONLY`, retire `ai3`.
- **BUILT, ON THE TEST VERSION ONLY (19 Dec 2026):** course 6, AI-Assisted Development for Professionals (`aid`): 4 modules, 13 lessons, 30-question exam, case Arganis Cooperative. Outline: `docs/outline-aid.md`. On approval: remove from `TEST_ONLY`, retire `ai4`.
- **BUILT, ON THE TEST VERSION ONLY (19 Dec 2026):** course 7, AI Visual Content (`aiv`): 4 modules, 12 lessons, 30-question exam, case Soltana Solar. Outline: `docs/outline-aiv.md`. On approval: remove from `TEST_ONLY`, retire `ai5`.
- **All seven AI track courses are built.** Waiting for Brahim's phone review of courses 2 to 7. Each approval: remove the course from `TEST_ONLY`, add the old course to `RETIRED` and `CERT_EQUIV`, update `tr_ai` in `courses/certs.js`, then drawings for Sicypher.

## 3. Content debt

- ~~**Answer length rule**~~ Done 11 Dec 2026: `node tools/check-content.js` reports 0 problems on all 50 courses (about 490 questions rewritten, EN and FR). Keep it at zero: run check-content before every push.
- ~~GRI 4 and ISO 45001 below target depth~~ Done 13 Dec 2026 (staging): GRI 4 now 16 lessons and 5 modules (`g4-c.js`: CDP, sector lenses, GRI 102/103 and the 2026–27 changes, one content index, reporting calendar); ISO 45001 now 21 lessons and 5 modules (`i45-c.js`: context and climate amendment, psychosocial risk with ISO 45003 and NOM-035, heat, return to work, preparing for the 2027 edition). Final exams extended 14 Dec 2026: 6 new questions each (36 per exam).
- ~~GRI 5 mock exams have no timer~~ Done 13 Dec 2026 (staging): 90 seconds a question (60:00 for 40), floating timer, paper marked at zero.
- ~~Engraving labels inside the c1 drawings are French only~~ Done (art-esg.js EN map, 12–14 Dec 2026); no drawing is left in one language only.
- Long course names are truncated on garden labels; Brahim may want a short name per course.
- Lesson covers sometimes name the case company in a goal before the in-lesson introduction (it is introduced on the course page). Brahim to decide whether to add a short mention.
- **No-scroll and dense slides** (fixed 13 Dec 2026, staging): earlier checks ran without the real web fonts and did not count slides that the app shrank to fit, so they reported zero while about 100 EN and more FR slides showed reduced text on phones. Now `check-fit.js` uses the real fonts and flags any slide shrunk below 90 %; over-budget slides are split into parts automatically (`SLIDE_BUDGET` in index.html); bar values sit on the label line; simulator explanations get their own slide; the shrink is recomputed once web fonts load. Keep `check-fit.js` at 0 in EN and FR (`LANG_=fr`).
- Exercises (not decks) may still scroll on small phones; Brahim to decide.

- **Lesson objectives missing** (found 18 Dec 2026): `ai` fixed 18 Dec. Still without the 3 goals per lesson: `gw` 16 lessons, `sc` 15, `co` 15 of 19, `ce` 15 of 16, `wa` 13, `sp` 12, `jt` 11. Waiting for Brahim's go.

## 4. Later (Brahim said "after")

- Supabase scripts, run by Brahim on his PC with guidance: `progress-safety.sql`, then `admin-setup.sql`.
- SMTP sender for about 50 testers (Supabase default sender for the pre-test).
- Serving the app at ankaapartners.com/ankaa-academy (rewrite in the website repo `Theeluvatar/ankaa-website`).
- **Google Play release.** Done in the app (Dec 2026): account deletion (Profile → Delete my account, public page `delete-account.html`, SQL `account-delete.sql` that Brahim must run in Supabase), installable app (`manifest.webmanifest`, icons in `assets/icon-*.png`), offline use (`sw.js`), accessibility pass. Still to do: (1) DONE 20 Dec 2026: `account-delete.sql` run in Supabase (Success); test with a throwaway account still to do. (2) DONE 21 Dec 2026: the app's address is https://academy.ankaapartners.com (CNAME `academy` → theeluvatar.github.io in Cloudflare, account h.elouarrak@hepmac.com, which also holds the ankaapartners.com registration, renewal due 1 Feb 2027; GitHub Pages custom domain set, certificate issued; Supabase Site URL and redirect list updated, old github.io entries kept). Earlier note:  the Android wrapper (Trusted Web Activity) needs `/.well-known/assetlinks.json` at the root of the domain, which a `github.io/ankaa-academy/` project site cannot serve; use a subdomain such as academy.ankaapartners.com pointed at GitHub Pages, or a `theeluvatar.github.io` user-site repo. (3) Build the Android package (PWABuilder or Bubblewrap, target API 36), app ID `com.ankaapartners.academy` (confirmed by Brahim 21 Dec 2026, cannot change after the first upload) and put its signing fingerprint in assetlinks.json; the signing key stays with Brahim. (4) Play Console: developer account is an organisation account in Ankaa Partners' name, so no 12-tester closed test is required; public contact contact@ankaapartners.com. Store texts EN/FR, data safety answers and content declarations drafted in the Claude Doc "Ankaa Academy: Google Play listing and forms"; banner and 12 screenshots ready in `docs/play-store/` (21 Dec 2026). Brahim creates a reviewer account for Google and enters its password in Play Console himself. Google sign-in still optional.

## 5. Reviews by people (not Claude)

- Written exams global review; a Lean Black Belt for the Lean track (Green Belt project rubric); a lawyer for certificate wording; an ISO auditor and a GRI-certified reviewer. Optionally reword certificate "sub" lines to speak of knowledge rather than competence.
