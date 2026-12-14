# Auditing a contributor's pull request

Used by Brahim's Claude session before Brahim merges a contributor's work into `staging`. The goal: nothing reaches the test version, and later the live app, unless it meets the same standard as Brahim's own work.

## 1. See what changed

```
gh pr list --base staging
gh pr view <number>
gh pr diff <number> --name-only
git fetch origin && git log --format='%h %an %ad %s' --date=short origin/staging..origin/work/<first-name>
```

Check the pull request against its review-log entry: every changed file, and every course touched, should be explained there.

Then check it was allowed: the matching item in `docs/PENDING.md` must have been READY `for <their name>` before the work started (`git log` on `docs/PENDING.md`). Work built on an item that was not ready is reported to Brahim as such, whatever its quality; he decides whether to keep it.

## 2. Test it yourself

Never trust a reported check: run it on the contributor's branch.

```
git fetch origin && git checkout -B audit origin/work/<first-name>
node tools/check-content.js <ids>
node tools/test-lessons.js <ids>
node tools/check-case-order.js
LANG_=en node tools/check-fit.js <ids>
LANG_=fr node tools/check-fit.js <ids>
```

Then open the changed lessons at 411 x 760, in English and French, day and night, and look at them.

## 3. Read the content

| Check | Standard |
|---|---|
| Facts | Current, checked against a source; dates, versions and figures right |
| Voice | `docs/CONTENT.md`: sober, precise, no AI tells, no generic filler |
| Bilingual | French is natural French, not a word-for-word translation |
| Exercises | One clearly right answer; the right option not the longest (1.45x rule) |
| Case company | Introduced before it is used; consistent figures across lessons |
| Scope | Only what was asked; no unrequested features; shared files touched only if needed |
| Log | Review-log entry complete, author named, uncertainties stated |

## 4. Report to Brahim

In English, short: what the pull request does, what you tested, and a verdict.

- **Ready to merge**: say so; Brahim merges it on GitHub.
- **Changes requested**: list each problem with the file and lesson id, and post the same list on the pull request (`gh pr review <number> --request-changes --body "..."`). The contributor fixes it on the same branch.

Never merge the pull request yourself, and never push to the contributor's branch unless Brahim asks.

After the merge, mark the review-log entry "audited, merged into staging" and continue the usual go-live process.
