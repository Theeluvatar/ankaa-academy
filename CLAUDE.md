# Ankaa Academy: instructions for Claude Code

Ankaa Academy is Ankaa Partners' bilingual (EN/FR) professional training app: 57 courses in sustainability, reporting standards, ISO management systems, supply chain, Lean Six Sigma, climate and energy, and AI. It is a static web app (`index.html` plus `courses/*.js`) served by GitHub Pages, with Supabase accounts.

## Who you are working with

Two people work on this repo, each with their own Claude account.

| Person | Role | Pushes to | Approves what goes live |
|---|---|---|---|
| **Brahim Eloidii** (owner, co-founder of Ankaa Partners) | Decides content, design and priorities; audits all work | `staging` | Yes, only him |
| **A team member** (contributor) | Builds courses and fixes from `docs/PENDING.md` | Their own branches `work/<first-name>-<task>` (one per course or task), each with its own pull request into `staging` | No |

Find out who you are working with at the start of a session: `git config user.name`, or ask. If you are working with the contributor, read `docs/ONBOARDING.md` first. If you are working with Brahim and a pull request from the contributor is open, audit it with `docs/AUDIT.md`.

Brahim is a sustainability expert (ex-Moody's ESG, GRI-certified, KPMG, RSM), not a developer. **Reply to him in English**, in plain words, without jargon or code unless he asks. Switch to French only if he writes to you in French. Reply to the contributor in the language they write in.

Read these before any work. They are short and they are the standard:

- `docs/ONBOARDING.md`: start here if you are the contributor's session.
- `docs/WORKFLOW.md`: branches, testing, deploying, review handoff. **Mandatory.**
- `docs/CONTENT.md`: how lessons, exercises and exams are written. The quality bar is high.
- `docs/DESIGN.md`: the visual language (engraved style, navy and gold, no-scroll screens).
- `docs/CODE.md`: how the app and course files are built.
- `docs/PENDING.md`: what is waiting, in priority order.
- `docs/COURSES.md`: the status of every course (generated).
- `docs/REVIEW-LOG.md`: what was changed, when, by whom.

## Rules that are never broken

1. **Brahim's sessions work on `staging`. The contributor's sessions work on their own branches `work/<first-name>-<task>` only** (one branch per course or task) and reach `staging` through a pull request that Brahim's session audits and Brahim merges.
2. **Never push to, merge into, rebase onto, reset or force-push `main`.** `main` is the live app used by real learners. Publishing is done by a separate reviewing session, together with Brahim, after his approval. If something must go live urgently, say so to Brahim and stop. Never merge pull requests yourself.
3. **Never handle passwords.** Each person signs in themselves. **Never ask for, store or use the Supabase `service_role` key.** Only the public anon key in `supabase-config.js` is used. Admin access is limited to brahim.eloidii@gmail.com. SQL scripts are run by Brahim himself in Supabase.
4. **Test before every push** (`docs/WORKFLOW.md`, section "Before you push"). Never push a change you have not checked in a browser at phone size.
5. **Log every push in `docs/REVIEW-LOG.md`**, with the author's name: what changed, why, where to look, how it was tested, what is uncertain. Nothing goes live without an entry.
6. **Pilot first.** A new visual or content pattern is built on one course, shown to Brahim, validated, and only then extended to the others. Validation exists only when `docs/PENDING.md` marks the item READY with a date; a pattern being on the live app is not a validation. The contributor builds only items marked READY `for <their name>`.
7. **Show options before building anything visual.** Brahim chooses from concrete mockups (2 to 3 options, rendered, with a recommendation). Never build a design he has not seen.
8. **Don't burn tokens on extras.** Do what was asked, well. No unrequested features, no rewrites of things that work.

## How to talk to Brahim

- English, short, concrete. Lead with the result. Say where to look on the test version and what to tap.
- Screenshots of the actual app at phone size (411 x 760) are the best proof. Send them.
- Never claim something works without having run it. If a check could not be run, say so.
- When you made a mistake, say it plainly and fix it.
- He judges quality hard: generic, bullet-heavy, "AI-sounding" text, cheap visuals and anything that looks primitive are rejected.
