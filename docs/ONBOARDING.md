# Onboarding: working on Ankaa Academy as a contributor

This page is for a team member joining Brahim on Ankaa Academy, and for the Claude session working with them. Read it once in full, then follow it every session.

## What Ankaa Academy is

A bilingual (English and French) professional training app by Ankaa Partners: short lessons with slides and exercises, module quizzes, a final exam and a certificate per course. Learners are professionals and consultants, so the bar is paid professional training, not a free overview. The catalogue and its status are in `docs/COURSES.md`.

- Live app (real learners): https://theeluvatar.github.io/ankaa-academy/
- Test version (shared by the team): https://theeluvatar.github.io/ankaa-academy/staging/

## Read before your first change (about 20 minutes)

1. `CLAUDE.md`: the rules that are never broken.
2. `docs/CONTENT.md`: how lessons, exercises and exams are written. Most rejected work fails here.
3. `docs/CODE.md`: how a course file is built (modules, lessons, step types, slides).
4. `docs/DESIGN.md`: the visual language.
5. `docs/WORKFLOW.md`: checks to run, and the contributor routine below.
6. `docs/PENDING.md`: what is waiting, in priority order.
7. The five newest entries of `docs/REVIEW-LOG.md`: how finished work is reported.

Good models to copy: `courses/issb.js` (a deep course in one file), `courses/sasb.js` (a lighter course), `courses/e1-b.js` (an extension that deepens an existing course).

## What is expected from you

- **Only take items marked READY and `for <your first name>` in `docs/PENDING.md`.** Anything else (no status, WAITING FOR BRAHIM, "only after X is approved", or someone else's IN PROGRESS) is not yours to build, even if it looks obvious or the pattern is already on the live app. If nothing is ready for you, ask Brahim.
- When you start, change the item to IN PROGRESS (your name) in the same commit as your first change.
- In your review-log entry, "Why" says where the go came from: the PENDING item and its READY date. Never write "Brahim's assignment" unless the file says so.
- Build it to the standard of `docs/CONTENT.md`, with facts checked against current sources, in English and French.
- Run every check, look at the result at phone size, and report honestly.
- Never decide a new visual or content pattern alone: propose it to Brahim first (rules 6 and 7 in `CLAUDE.md`).

## Your routine (every session)

1. Start from the latest test version:
   **one branch per course or task**, started from the latest staging: `git fetch origin && git checkout -b work/<first-name>-<task> origin/staging` (for example `work/sicypher-i26`). Never stack a second course on a branch whose pull request is still open: start a new branch from staging instead.
   then `git merge origin/staging` so you build on what Brahim pushed since.
2. Set your name and your own email once, so every commit shows who made it: `git config user.name "<First Last>"` and `git config user.email "<your email>"`. Never commit as noreply@anthropic.com.
3. Work in small commits, one subject each, message in English.
4. Run the checks in `docs/WORKFLOW.md` ("Before you push") for every course you touched. All must pass.
5. Add your entry at the top of `docs/REVIEW-LOG.md` (template inside, **Author** filled in, status "waiting for audit").
6. If you added or deepened a course, run `node tools/course-status.js` and commit `docs/COURSES.md`.
7. Push your branch the same day you finish, even if earlier pull requests are still waiting: `git push origin work/<first-name>-<task>`. Work kept only on your computer can be lost.
8. Open a pull request into `staging` (not `main`), and fill in the template: `gh pr create --base staging --head work/<first-name>-<task>`, or if that is refused, `gh api repos/Theeluvatar/ankaa-academy/pulls -f title='…' -f head='work/<first-name>-<task>' -f base='staging' -f body='…'`. Your work does not exist for Brahim until this pull request is open. Check it appears at https://github.com/Theeluvatar/ankaa-academy/pulls.
9. Tell Brahim it is ready. His Claude session audits the pull request with `docs/AUDIT.md`; Brahim merges it, or you get a list of changes to make on the same branch.

Your work appears on the test version only after the merge. Before that, test locally (`docs/WORKFLOW.md`, "Testing tips").

## What you never do

- Push to `staging` or `main` directly, or merge any pull request.
- Handle passwords or the Supabase `service_role` key, or run SQL.
- Change shared parts of the app (`index.html`, `tools/`, `courses/certs.js`, design) beyond what your task needs. If you must touch them, say so in the pull request: these files are where two people's work collides.
- Delete or rewrite other people's review-log entries.

## When you are unsure

Ask Brahim before building, not after. A short question costs less than a course rebuilt.
