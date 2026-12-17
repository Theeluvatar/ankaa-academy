# Workflow

## Branches and sites

| Branch | Site | Who changes it |
|---|---|---|
| `staging` | https://theeluvatar.github.io/ankaa-academy/staging/ (red "TEST VERSION" badge) | Brahim's building sessions; the contributor only through an audited pull request |
| `work/<first-name>-<task>` | None (test locally) | The contributor's sessions (see `docs/ONBOARDING.md`) |
| `main` | https://theeluvatar.github.io/ankaa-academy/ (live, real learners) | Only the reviewing session, with Brahim's approval |

Deployment: `.github/workflows/pages.yml` (on `main`) builds both branches into one Pages site; `staging/` is a subfolder. A push to `staging` triggers `staging.yml`, which asks the Pages workflow on `main` to run. Check a deploy with `gh run list -L 3`. The sandbox usually cannot open github.io, so don't try to fetch the deployed page; test locally (below).

**You never touch `main`.** No `git push origin main`, no `git merge` into main, no `git checkout main` followed by commits, no PR merges, no `gh api` calls that move refs. `.claude/settings.json` denies these commands, and a GitHub rule on `main` blocks force-push and deletion. If you think something must go live, write it in `docs/REVIEW-LOG.md` and tell Brahim.

## Daily routine (Brahim's sessions; contributors follow `docs/ONBOARDING.md`)

1. `git fetch origin && git checkout staging && git pull --rebase origin staging` before starting. Another session may have pushed.
2. Work in small, coherent commits. One subject per commit, message in English, imperative, explaining the change ("Lesson decks fit the screen: no page scroll").
3. Run the checks (below). Look at the result at phone size.
4. `git pull --rebase origin staging && git push origin staging`.
5. Add an entry to `docs/REVIEW-LOG.md` (template inside), commit and push it.
6. Tell Brahim in English what changed, where to see it on the test version, and send screenshots. Remind him to refresh once.

## Before you push

From the repo root (first time: `cd tools && npm install && cd ..`; Chrome must be at `/usr/bin/google-chrome` or set `CHROME=/path`):

| Check | Command | Must be |
|---|---|---|
| Lesson flow: every lesson, quiz and exam playable through the real tap UI | `node tools/test-lessons.js <courseId> ...` | `OK` for each course touched |
| Content rules (answer length 1.45x, bilingual, icons, no `undefined`) | `node tools/check-content.js <courseId> ...` | 0 problems for courses you touched. Older courses still carry debt (see `PENDING.md`); never add to it |
| No-scroll rule for slide decks | `node tools/check-fit.js <courseId> ...` | 0 problems at 411 x 760 |
| Android accessibility (text 4.5:1, edges of cells 3:1, touch targets 48 x 48), dark and light | `node tools/check-contrast.js` | Only the known false positives: white text on the course photo banners, the staging-only test label, the light-mode "Correct" popup edge (the dimmed screen behind it does the job). Run it after any change to colours or controls |
| Case company introduced before it is mentioned | `node tools/check-case-order.js` | 0 problems |

Then open the change in headless Chrome at 411 x 760 (phone), in night and day themes, and in FR and EN, and look at the screenshots yourself. `tools/lib.js` has `openApp()` for this. Check also a desktop width (1280 x 800) when you touched layout.

If a script cannot run in your environment (no Chrome, no network for npm), say so to Brahim and in the review log. Never report a check you did not run.

## Testing tips

- Fresh profile: `localStorage.clear()`, then set `ankaaAcad_welcomed=true` to skip the onboarding, `ankaaAcad_lang="fr"`.
- Remove the login overlay in tests: `document.querySelector('#acadAuth')?.remove()`.
- Open a lesson: `S.course='c1'; openSub({type:'lesson',m:'c1m1',l:'c1m1l1'}); LS.started=true; LS.step=0; initStep(curStep().st); render();` then `deckMove(1)` to go to the next slide.
- Theme: `S.theme='day'|'night'`. Progress: set `S.done[lessonId]=1`, then `save(); render()`.
- The test version has a **test area** in Profile (staging only) and `?demo=intro|tour|tips|endm|endc|esg` links, so Brahim can replay the onboarding, tour, tips, end screens and the ESG pilot.

## Two people on one repo

- Every commit carries its author's name (`git config user.name`), so `git log` shows who changed what and when.
- The contributor never pushes to `staging`: they push one branch per course or task (`work/<first-name>-<task>`, for example `work/sicypher-i26`) and open one pull request per branch into `staging`, so each piece is audited and merged on its own. Brahim's session audits it with `docs/AUDIT.md`; Brahim merges it on GitHub.
- Before starting, check `docs/PENDING.md` and the newest review-log entries so two people never build the same thing. Shared files (`index.html`, `courses/certs.js`, `tools/`) are where work collides: keep edits there small and say so in the log.

## Review handoff

The reviewing session (and Brahim) read `docs/REVIEW-LOG.md`, check each entry on the test version, and only then publish to `main`. Write entries so a reviewer can verify them in five minutes: exact screens, course and lesson ids, what to tap, what was tested, known limits. Keep entries newest first. Don't delete entries; the reviewer marks them "published" or "changes requested".

## Things Brahim does himself

- Signing in to any service, passwords, Supabase dashboard, running SQL (`progress-safety.sql`, `admin-setup.sql`).
- Approving what goes live.
- Contacting testers.
