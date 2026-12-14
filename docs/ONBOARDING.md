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

- Take work from `docs/PENDING.md`, or what Brahim assigns. Say which item you are taking in your first log entry, so two people never build the same thing.
- Build it to the standard of `docs/CONTENT.md`, with facts checked against current sources, in English and French.
- Run every check, look at the result at phone size, and report honestly.
- Never decide a new visual or content pattern alone: propose it to Brahim first (rules 6 and 7 in `CLAUDE.md`).

## Your routine (every session)

1. Start from the latest test version:
   `git fetch origin && git checkout work/<first-name> 2>/dev/null || git checkout -b work/<first-name> origin/staging`
   then `git merge origin/staging` so you build on what Brahim pushed since.
2. Set your name once, so every commit shows who made it: `git config user.name "<First Last>"` and `git config user.email "<your email>"`.
3. Work in small commits, one subject each, message in English.
4. Run the checks in `docs/WORKFLOW.md` ("Before you push") for every course you touched. All must pass.
5. Add your entry at the top of `docs/REVIEW-LOG.md` (template inside, **Author** filled in, status "waiting for audit").
6. If you added or deepened a course, run `node tools/course-status.js` and commit `docs/COURSES.md`.
7. Push your branch: `git push origin work/<first-name>`.
8. Open a pull request into `staging` (not `main`): `gh pr create --base staging --head work/<first-name>`, and fill in the template.
9. Tell Brahim it is ready. His Claude session audits the pull request with `docs/AUDIT.md`; Brahim merges it, or you get a list of changes to make on the same branch.

Your work appears on the test version only after the merge. Before that, test locally (`docs/WORKFLOW.md`, "Testing tips").

## What you never do

- Push to `staging` or `main` directly, or merge any pull request.
- Handle passwords or the Supabase `service_role` key, or run SQL.
- Change shared parts of the app (`index.html`, `tools/`, `courses/certs.js`, design) beyond what your task needs. If you must touch them, say so in the pull request: these files are where two people's work collides.
- Delete or rewrite other people's review-log entries.

## When you are unsure

Ask Brahim before building, not after. A short question costs less than a course rebuilt.
