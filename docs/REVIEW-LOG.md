# Review log

Every push to `staging` gets an entry here, newest first. The reviewing session and Brahim check each entry on the test version (https://theeluvatar.github.io/ankaa-academy/staging/) before anything is published to `main`. Don't delete entries; the reviewer adds the status.

Template:

```
## YYYY-MM-DD: <short title>
Commit(s): <hash> <hash>
What changed: <2–4 sentences, plain words>
Why: <Brahim's request or the problem>
Where to look: <course id, lesson id, screen, what to tap; Profile > test area links if useful>
Tested: <commands run and results; screen sizes, FR/EN, day/night>
Uncertain / limits: <anything not verified, figures to check, known issues>
Status: waiting for review
```

---

## 2026-12-10: Handoff pack for the building session
Commit(s): see `git log -1 -- CLAUDE.md`
What changed: added `CLAUDE.md`, `docs/` (workflow, content, design, code, pending, this log), `tools/` test scripts, `.claude/settings.json` guard rules. No change to the app itself.
Why: Brahim is starting a second Claude Code session that builds on `staging`; this session reviews and publishes.
Where to look: repository files only.
Tested: `node tools/check-case-order.js` 0 problems; `node tools/test-lessons.js c1` OK; `node tools/check-fit.js` on all 50 courses: page never scrolls; 72 dense slides still overflow inside their card (listed as debt in `docs/PENDING.md`).
Uncertain / limits: `tools/check-content.js` reports 939 answer-length problems in older courses, listed in `docs/PENDING.md` (existing debt, not new).
Status: published with the handoff (documentation only)
