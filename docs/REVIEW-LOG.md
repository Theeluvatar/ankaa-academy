# Review log

Every push to `staging` gets an entry here, newest first. The reviewing session and Brahim check each entry on the test version (https://theeluvatar.github.io/ankaa-academy/staging/) before anything is published to `main`. Don't delete entries; the reviewer adds the status.

Template:

```



## 2026-12-31 · Leaf unlocking: server step done
Author: Brahim (Claude session, in Brahim's Chrome at his request)
What changed: ran leaf-unlocks.sql in Supabase (table leaf_unlocks, 0 rows, read-own policy). Deployed Edge Function leaf-unlock (Verify JWT on); CORS also allows x-client-info (repo copy updated to match).
How tested: call from academy.ankaapartners.com/staging/ without a signed-in learner returns 401 "not signed in" (function runs, CORS OK). A signed-in unlock and undo not tested yet.
Uncertain: live app still has leavesUnlock: false until a signed-in test passes.

---

## 2026-12-31 · Release: subscriptions and new screens on the live app
Author: Brahim (Claude session), at Brahim's request ("Put them on the live")
What changed: `live: true` in pay-config.js (launch 2027-01-05, founding offer until 2027-01-19, Brahim 31 Dec). Carries everything on staging since 30 Dec: SPECIMEN certificates, paywall with 14-day trial, plans screen, live Stripe links, tester programme removed, neutral Android screens, padlocks and plan line, leaf earning. Leaf unlocking stays off on live (`leavesUnlock: false`). The rebuilt AI courses stay test-only.
Where to look: any course module 2 after the trial; Profile > Subscription; the plan line under the logo.
How tested: live-like copy at 411x760 and 1280x800: payments on, trial until 14 days after launch, plans screen in CAD, Subscribe opens buy.stripe.com/dRm14odkp64pcW5fO49sk07 (live, no test_), no errors.
Uncertain: live webhook untested until the first real payment.

---

## 2026-12-31 · Leaf unlocking switch for the live app
Author: Brahim (Claude session)
What changed: `leavesUnlock: false` in `pay-config.js`; `leaves.js` shows the Unlock part of the locked-course card only when it is true (always on the test version). Release note updated.
Why: Brahim wants the paywall and the new screens released; the unlock server step (table and Edge Function) is not done yet, so the live app must not offer a button that cannot work.
Where to look: a locked course on the free plan, bottom card.
How tested: a live-like copy (live: true, trial over) at 411x760 and 1280, EN/FR, day/night, Android: card says "Module 1 is free…" with See plans (none on Android), 17 padlocks, no Unlock, no errors. Test version unchanged.
Uncertain: nothing new.

---

## YYYY-MM-DD: <short title>
Author: <first name> (Brahim, or the contributor)
Commit(s): <hash> <hash>
What changed: <2–4 sentences, plain words>
Why: <Brahim's request or the problem>
Where to look: <course id, lesson id, screen, what to tap; Profile > test area links if useful>
Tested: <commands run and results; screen sizes, FR/EN, day/night>
Uncertain / limits: <anything not verified, figures to check, known issues>
Status: waiting for review (contributor work: waiting for audit, then audited, merged into staging)
```

---

## 2026-12-31 · Claude (Brahim's session) · Plans easier to find, and courses unlocked with leaves

- What:
  - Plans: on the free plan, locked lessons carry a gold padlock and locked modules a "FULL PLAN" tag; a slim line under the logo says "Free plan · module 1 of every course · See plans" (during the trial: "Full access · N days left"); on the garden it sits on the edge of the next-step card. Tapping it opens the plans. Not shown to subscribers; in the Android app it has no See plans button.
  - Leaves (docs/LEAVES.md): new earning rules (5 first try, 2 second try, the missing 3 won back once; lesson repeats now give the recovered leaves). On a locked course, the bottom panel shows the leaf balance against the course price (2 × the leaves the course can give) with "Unlock" and "See plans" (Android: Unlock only). Confirmation sheet, then the course opens for good, exam and certificate included; "x of y leaves" counter and "Undo · get N back" until a lesson of it is finished. At most 19 courses. Unlocks are recorded on the server: new `leaf-unlocks.sql` (Brahim runs it) and Edge Function `supabase/functions/leaf-unlock` (checks saved leaves, the 19-course ceiling and the undo rule). `tools/leaf-prices.js` regenerates the price list. New file `leaves.js`; `auth.js` exposes `push()` so progress is saved before an unlock.
- Why: Brahim, 31 Dec 2026: plans were buried in Profile; leaf system agreed (price 2 ×, unlocks for good with exam and certificate, undo until started, proportional price). He approved the recommended mockups (padlocks + ribbon, leaf card).
- Where to look: test version on the free plan (Profile › Subscription › Test area › Free plan): garden, Explore, a course page.
- Tested: headless Chrome, 411 x 760 (EN day, FR night, Android) and 1280 x 800: padlocks on 17 locked nodes of course 1, ribbon on garden/Explore/My courses/Profile, leaf panel with disabled Unlock below the price and enabled above it, confirmation, unlock (server replaced by a stand-in), counter and Undo afterwards, module 2 lesson then opens; locked module 2 lesson still opens the plans; no page errors. Earning rules checked on a real exercise: wrong then right gives 2, later right first time gives 3, then 0. check-contrast: 26 screens, 2 known small-label problems (unchanged).
- Uncertain / limits: the real unlock needs leaf-unlocks.sql run and the function deployed; leaves are still counted on the device and only checked against saved progress, so a technical user could inflate them (the 19-course ceiling limits it). On some gardens the plan chip touches the "Card of the day" label.
- Status: waiting for review

---

## 2026-12-31 · Claude (Brahim's session) · Android app: no selling inside the app

- What: inside the Android app (Google Play) the app no longer shows prices, a Subscribe button or a "coming soon, through Google Play" line. Locked content opens a neutral screen "Part of the full plan": what is free, what the full plan includes, "Already on the full plan? Sign in with the same account and everything opens here.", and a "Keep learning for free" button. Same neutral wording for the trial-ended screen, the course notice (no "See plans" button) and the Profile subscription card (no prices). People who subscribe on the website get everything in the app through their account. On the website nothing changes.
- Why: the CEO refuses Google Play billing (15% fee), and outside the US, EEA and Japan Google does not allow an Android app to send people to pay elsewhere. Brahim agreed on 31 Dec 2026 that the app sells nothing and the website is promoted outside the app (emails, videos, LinkedIn).
- Where to look: on the test version, open it from the Android app (or set sessionStorage ankaaTWA=1 in a browser), then tap a module 2 lesson, Profile › Subscription, a course page.
- Tested: headless Chrome 411 x 760 (EN night, FR day) and 1280 x 800: plans, trial-ended, subscription and course screens contain no price, no Subscribe, no "See plans", no mention of the website or Stripe; no page errors. Website flow unchanged: test links (4 zones/plans) and live links (3) still open correctly.
- Uncertain / limits: detection of the Android app relies on the app's opening address (android-app:// referrer kept for the session), as before.
- Status: waiting for review

---

## 2026-12-31 · Claude (Brahim's session) · Tester programme removed

- What: removed the tester welcome letter, the "Tester questionnaire" card in Profile and its screen (`tester.js` deleted; hooks removed from index.html, ui2.js, auth.js). The admin page still shows the answers already collected, and the Supabase table `tester_feedback` is untouched (no data deleted). Also fixed the "58 courses, A to Z" line on the All courses tile in Explore, which was white on cream in day mode and could not be read.
- Why: Brahim, 31 Dec 2026: there are no testers any more, nothing related to them should stay in the app.
- Where to look: test version › Profile (no tester card, no welcome letter on first open); Explore in day mode › All courses tile.
- Tested: headless Chrome 411 x 760 (EN, FR) and 1280 x 800: Profile has no tester text, no welcome letter, no page errors. check-contrast: the welcome letter used to cover every screen during the check; with it gone, it found the All courses line (fixed) and one remaining small grey "15 lessons" / "0 earned" label at 4.31:1 in day mode (needs 4.5:1), not changed here.
- Uncertain / limits: none known.
- Status: waiting for review

---

## 2026-12-31 · Claude (Brahim's session) · Stripe live account ready (paywall still off on the live app)

- What: Brahim activated the live Stripe account "Ankaa Academy" (HEPM Agile Consulting Inc. details, CAD payouts) and chose to handle sales tax himself (no Stripe Tax). Copied the product and 9 payment links from the sandbox to live, set every live link to return to https://academy.ankaapartners.com/?paid=1, archived two leftover test products, set the live customer portal to cancel at period end with no survey, and added a live webhook pointing to a new function `stripe-webhook-live`. Code: `pay-config.js` gains `linksLive` (the test version keeps the test links; the live app uses the live ones), `pay.js` picks by site, new `supabase/functions/stripe-webhook-live` (same logic, live secrets), `stripe-cancel` now tries the live account first and falls back to the sandbox. `live:` is still false, so nothing changes on the live app yet. Prices stay in CAD (Brahim, 31 Dec).
- Why: Brahim's go-ahead to prepare going live (31 Dec 2026).
- Where to look: Stripe › Ankaa Academy (live) › Payment links; test version behaves exactly as before.
- Tested: each live link read in the Stripe dashboard (amount, plan and zone metadata, return address). Headless Chrome 411 x 760 with live mode forced on a local copy: Toronto annual → live A founding link, Casablanca monthly → live C monthly, São Paulo annual → live B founding; test version still sends to the test links; no page errors. Functions compile (esbuild).
- Uncertain / limits: live webhook and live cancel untested until Brahim adds STRIPE_SECRET_KEY_LIVE and STRIPE_WEBHOOK_SECRET_LIVE and the new function is deployed. The live product shows 17 prices (the copy created duplicates); the 9 used by the links are correct, the rest are unused. Switching the live app on (`live: true` on main) is for the reviewing session with Brahim.
- Status: waiting for review

---

## 2026-12-30 · Claude (Brahim's session) · Stripe test links in the plans screen

- What: `pay-config.js` now holds the 9 Stripe TEST payment links (zones A, B, C × monthly, annual, founding annual) from the new Stripe sandbox "Ankaa Academy". Tapping Subscribe on the test version now opens Stripe's test checkout; after paying, Stripe sends the learner back to /staging/?paid=1. Script version bumped (pay-config.js?v=2).
- Why: Brahim started the Stripe setup (30 Dec 2026). He chose a new, separate Stripe account named "Ankaa Academy" (Canada) so learners see that name on checkout.
- Where to look: test version › Profile › Plans › Subscribe (you are taken to a Stripe page marked Sandbox; no real money moves, test card 4242 4242 4242 4242).
- Tested: each of the 9 links opened in Chrome shows the right price (shown in MAD from a Moroccan connection; converted back: 15, 150, 90, 9, 90, 54, 6, 60, 36 CAD). Headless Chrome 411 x 760: Subscribe sends Toronto to zone A (founding annual and monthly), Casablanca to zone C, São Paulo to zone B, each with the user id and email attached; no page errors.
- Uncertain / limits: access does not unlock after a test payment until Brahim runs subscriptions.sql, deploys the two Edge Functions and adds the two secrets (docs/PAYMENTS.md steps 1, 4, 5). The sandbox webhook already points to the stripe-webhook function. Sales tax/VAT choice (Stripe as seller of record, +3.5%, or self-managed) left open by Brahim. Live account not activated: business verification and bank details are Brahim's to enter.
- Update 31 Dec 2026: Brahim ran subscriptions.sql (complimentary access for brahim.eloidii@gmail.com; later the same day also ankaapartners+review@gmail.com, the Google Play reviewer, and h.elouarrak@gmail.com), Claude deployed stripe-webhook (Verify JWT off) and stripe-cancel (Verify JWT on), Brahim added STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET (sandbox). End-to-end test by Brahim on the test version with a spare account and the 4242 test card: Zone C monthly (6 CAD) subscription created in Stripe, row written in public.subscriptions (active, paid until 31 Jan 2027); then Cancel in Profile › Subscription set cancel_at_period_end = true with access kept until 31 Jan 2027. A `stripe trigger` test left sample objects in the sandbox (product "myproduct"); harmless, sandbox only.
- Status: waiting for review

---

## 2026-12-30 · Claude (Brahim's session) · Subscriptions: free plan, 14-day trial, plans screen (option A), cancel flow

- What: new `pay.js` + `pay-config.js`, active on the test version only (`live: false`). Free plan = module 1 of every course (plus daily card, garden, games); modules 2+ and exams open the plans screen. 14-day trial with full access (older accounts start it on 5 Jan 2027). Plans screen = approved option A (annual card on top with the founding price, monthly below), trial-ended screen, Profile › Subscription with cancel in one button and one confirmation, no questions. Zone prices from the device time zone. A note at the bottom of a course page tells free learners that module 1 is free. Test area on the Subscription screen to see the app as: real account, in trial, free plan, trial just ended, subscriber. `auth.js` now exposes the signed-in user and client to `pay.js`. Server side ready to deploy: `subscriptions.sql`, `supabase/functions/stripe-webhook`, `supabase/functions/stripe-cancel`; steps in `docs/PAYMENTS.md`.
- Why: Brahim approved the freemium model, prices, zones, founding offer and option A (30 Dec 2026), and asked for easy cancelling without questions.
- Where to look: Profile › Plans tile (new look) or "My subscription" (classic) → Subscription screen; use the TEST AREA chips, then open a course and tap a lesson in module 2.
- Tested: headless Chrome 411 x 760 and 1280 x 800, EN and FR, day and night: plans, subscription, cancel sheet, cancelled, trial ended; module 2 lesson and final exam blocked on the free plan, module 1 lesson opens; no page errors. check-contrast: 26 screens, 0 problems.
- Uncertain / limits: no payment possible yet (Stripe links empty: the button says payments open soon). Google Play billing not built; in the Android app the plans screen says it is coming soon. Leaf-unlocked courses not built. Zone detection by time zone is approximate. Edge Functions not deployed or tested against Stripe yet.
- Status: waiting for review

---

## 2026-12-30 · Claude (Brahim's session) · Certificates: one SPECIMEN example, no previews of unearned certificates

- What: a learner who has not earned a certificate no longer sees that course's own certificate. The certificate screen shows one fixed example instead (the ESG Fundamentals certificate, or the first specialisation diploma for a specialisation), with "Your Name", "Date earned" and ID "SPECIMEN", and a large red "SPECIMEN" watermark across it. The name field is hidden until the certificate is earned. Earned certificates are unchanged (no watermark, real name, date and ID, PDF download).
- Why: Brahim asked that example certificates always carry "SPECIMEN" so nobody can screenshot one, edit it and post it as their own, and that the other certificates stay hidden until earned.
- Where to look: open any course you have not finished, tap "Open the certificate" (or a specialisation in Explore). Check the banner reads "Example only…" and the sheet carries SPECIMEN.
- Tested: headless Chrome at 411 x 760 and 1280 x 800, EN and FR, night: course c2 shows the c1 example with SPECIMEN and no name field; specialisation shows the example diploma with SPECIMEN; no page errors. check-contrast: 26 screens, 0 problems. test-lessons not run (jsdom missing here); lesson content is untouched.
- Uncertain / limits: Play Store screenshots (docs/play-store/*-5-cert.png) and the YouTube promo video still show certificates without the SPECIMEN mark; to be redone separately.
- Status: waiting for review

---

## 2026-12-24 · Claude (Brahim's session) · Privacy page: draft wording removed

- What: removed "draft pending legal review" (EN) and "projet en attente de relecture juridique" (FR) from the date line of `privacy.html`.
- Why: Brahim asked, before the Google Play review (reviewers read this page).
- Tested: page text checked in EN and FR; nothing else changed.

---

## 2026-12-21 · Claude (Brahim's session) · Android app: opening hand-off from the loading screen

- What: in the Android app only (detected by the `android-app://` referrer, set in `<head>` so nothing animates early), the opening animation waits for the page to load plus 0.4 s, starts with the phoenix emblem centred at 96 px on #0B1430 (matching the new Android loading screen), glides it into place, then "ANKAA", ACADEMY, the gold line, the tagline and the hill follow. The logo is now drawn from two images (emblem + wordmark: `assets/splash-emblem.png`, `splash-word-light.png`, `splash-word-dark.png`); the website opening looks the same as before.
- New `assets/android-splash.png` (emblem small, centred, transparent) and `docs/play-store/twa-manifest.json` now uses it as the icon source for the Android loading screen, background #0B1430, version 1.0.1 (code 2).
- Why: Brahim saw a stretched icon, then an animation that had already finished. Approved from frame-by-frame captures on 21 Dec.
- Tested: app mode and web mode captured at 411 x 867 (night), day/night wordmark switch checked, live-address simulation 57 courses and no errors, contrast 0 problems on 26 screens.
- Uncertain: the exact vertical match with Android's loading screen (12 px status-bar allowance) can only be checked on the phone. Legacy launcher icons for Android 7 now come from the splash image (small emblem); Android 8+ uses the maskable icon as before.

---

## 2026-12-21 · Claude (Brahim's session) · assetlinks: Google Play app signing key

- What: added Google's app signing key fingerprint (A1:09:…:CB:B4, from Play Console > App signing) to `.well-known/assetlinks.json`, next to the upload key (9D:B5:…:F0:C7).
- Why: copies installed from the Play Store are signed by Google's key; without it Android shows a browser bar.
- Tested: JSON validated. Nothing in the app changed.

---

## 2026-12-21 · Claude (Brahim's session) · Android app link file and Bubblewrap settings

- What: `.well-known/assetlinks.json` (package com.ankaapartners.academy, fingerprint of the upload key Brahim keeps) and `docs/play-store/twa-manifest.json` (Bubblewrap settings: app ID, icons from the new night-garden set, colours, start URL).
- Why: PWABuilder forces a ".twa" suffix on the app ID; Brahim chose to build with Bubblewrap on his laptop to keep com.ankaapartners.academy. Android only opens the app full-screen if assetlinks.json is served at the live root, so it must reach `main` before the app is tested on a phone.
- Tested: JSON validated; twa-manifest built and validated with @bubblewrap/core (target SDK 36). Nothing in the app changed.
- Uncertain: Google's own app-signing fingerprint must be added after the first upload to Play Console.

---

## 2026-12-21 · Claude (Brahim's session) · PENDING: Google Play details

- What: Google Play item records the app ID com.ankaapartners.academy, the organisation account (no closed test needed), the contact email and where the listing drafts and graphics are.
- Why: Brahim's answers today. Docs only, nothing in the app changed.

---

## 2026-12-21 · Claude (Brahim's session) · Google Play store graphics

- What: `docs/play-store/` gets the store banner (feature-graphic-en/fr.png, 1024 x 500, option A "night garden" chosen by Brahim) and 6 phone screenshots per language (en-1…6, fr-1…6, 1080 x 1920).
- Why: required for the Play Console store listing.
- How made: real app screens captured at the Galaxy S26 Ultra screen size (412 x 891 CSS px, status bar 24 px), course count from a live-address simulation (57), placed in a generic phone frame with the S26 Ultra's shape and no brand name or logo, as Brahim asked.
- Where to look: docs/play-store/.
- Uncertain: nothing in the app changed. Learner name "Salma" and progress are sample data.

---

## 2026-12-21: Reverted: AI track release (misread instruction)
Author: Brahim (Claude session)
What changed: reverted commit 3463d52. The six rebuilt AI courses are test-only again; old AI courses stay live; release PR #52 closed without merging.
Why: Brahim's "you can update the ai domain" was about the Android app ID, not the AI courses. My mistake.
How tested: revert of a single commit; staging back to its previous state.

---

## 2026-12-21: New address academy.ankaapartners.com
Author: Brahim (Claude session, in Brahim's Chrome with him)
What changed: DNS record `academy` CNAME theeluvatar.github.io (DNS only) added in Cloudflare (the ankaapartners.com zone lives in the Cloudflare account h.elouarrak@hepmac.com, which is also the registrar; renewal due 1 Feb 2027). GitHub Pages custom domain set to academy.ankaapartners.com (DNS check passed, certificate issued). Supabase Auth: Site URL https://academy.ankaapartners.com/, redirect https://academy.ankaapartners.com/** added; old entries kept. No app code change (no hard-coded addresses).
Why: Google Play needs the app at the root of a domain it controls (assetlinks.json).
How tested: https://academy.ankaapartners.com/ opens the app over HTTPS; theeluvatar.github.io/ankaa-academy/staging/ redirects to academy.ankaapartners.com/staging/.
Uncertain: learners not signed in start fresh on the new address (local data is per address); signed-in learners keep their progress.

---

## 2026-12-20: account-delete.sql made safe to run in any order
Author: Brahim (Claude session)
What changed: `delete_my_account()` now clears each table (progress_history, progress, tester_feedback, admin_log, admins) only if it exists, so deletion does not fail if `progress-safety.sql` or `admin-setup.sql` has not been run yet. tester_feedback added explicitly (it was already removed by cascade).
Why: Brahim is about to run the script for the Google Play release.
How tested: read through; the script is run by Brahim in Supabase, then checked with a throwaway account.
## 2026-12-19 · AI Fundamentals for Professionals (aif): engraved drawings: 8 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-aif.js` with 8 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.aif`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the aif lesson text (Orvella Foods case).
**Why**: `docs/PENDING.md` item 1c (drawings for `aif`, READY for Sicypher 19 Dec 2026, eight drawings named in the item). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course aif, slide number in the deck):
- aifm1l1 slide 5: next-token prediction: pieces ranked, one picked and added, the loop repeats
- aifm1l2 slide 4: the context window as a desk: files, the whole conversation and the answer share one limit
- aifm1l3 slide 3: the four model types as a family tree: chat, reasoning, small, multimodal
- aifm1l4 slide 4: cost meter: 3,000 tokens in at $3, 500 out at $15 per million, 400 replies = $6.60 a month
- aifm2l1 slide 4: personal accounts versus one business plan (contract terms, single sign-on, usage logs)
- aifm3l1 slide 4: the prompt as a brief in four parts: goal and audience, context and sources, format, limits
- aifm4l2 slide 3: the verification funnel: locate, compare, recompute, record
- aifm5l1 slide 4: the four data classes and their rules: public, internal, confidential, personal
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content aif`: 0 problem(s). `check-fit aif`: 0 problems in EN and FR (17 decks). `test-lessons aif`: OK (17 lessons, 64 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Placed as listed in item 1c. The $6.60 is the lesson's own answer (aifm1l4); no other figure is new.
**Status**: waiting for audit

---

## 2026-12-19: Audit of Sicypher's drawings, item 1b (merged into staging)
Author: Brahim (Claude session), auditing Sicypher's work
What changed: Merged into staging, audited: #18 to #23, #25 to #41 (drawings for sc, so, sp, sd, si, sl, sr, lw, ly, lg, e1 to e5, issb, sasb, cdp, aa1000, sa8000, co, wa, jt) and #48 (finished note). Sicypher's entries below are audited, merged into staging. Closed without merging: #42 to #47 (drawings for ai, ai1 to ai5), because those courses are retired or replaced by the rebuilt AI track. Overlaps in this log and in COURSES.md combined; COURSES.md regenerated.
How tested: each PR touches only its art file, one script line, its log entry and COURSES.md. On the combined branch: check-content 0 problems on 23 courses; test-lessons 23 courses OK; check-case-order 0; check-fit EN and FR 277 decks each, 0 problems; all 154 drawing slides looked at, at 411x760 in English; figures in drawings spot-checked against slide text (HHI, customs value, hydropower, PV temperature loss, diagnostic fee and others), all matching.
Uncertain: French drawings checked by the fit check only, not looked at slide by slide.

---

## 2026-12-19: Progress carry-over from old AI courses to their replacements
Author: Brahim (Claude session)
Commit(s): see git log
What changed: `index.html` now credits learners who started an old course with the same share of the replacement course (Brahim's choice: "same percentage"). Pairs: ai1→aif (everywhere, once released) and, on the test version only for now, ai→aie, ai2→aic, ai3→aia, ai4→aid, ai5→aiv. No extra points; module quizzes and the exam still apply; certificates of old courses keep counting. Unfinished old courses are hidden from My courses; certified ones stay visible so the certificate is reachable. The current course switches to the new one. New course names kept (Brahim's choice).
Why: Brahim, 19 Dec: preserve the advancement of users who started the equivalent course.
Where to look: test version, a learner who started an old AI course.
How tested: local copy with a fake learner: ai2 3/6 lessons gave aic 8/15; ai3 1/6 gave aia 2/13; points unchanged at 120; second load changed nothing; AI section shows the 7 new courses; no page errors.
Uncertain: credit is by share, so learners may get lessons marked done that they never opened (accepted by Brahim). The live app gets this only with the next release.

---

## 2026-12-19: Test version shows only the rebuilt AI courses
Author: Brahim (Claude session)
Commit(s): see git log
What changed: On the test version only, the old AI courses `ai`, `ai2`, `ai3`, `ai4`, `ai5` are hidden (added to `RETIRED`), their certificates count for the new ones (`CERT_EQUIV`), and the Applied AI track lists `aif`, `aic`, `aia`, `aid`, `aiv`. The AI section now shows 7 courses instead of 12. The live app is unchanged. `certs.js` loaded with `?v=2`.
Why: Brahim, 19 Dec: "Why is there 12 courses? I thought we were modifying the old ones."
Where to look: test version, Explore, AI: 7 courses.
How tested: local copy, `browseCourses()` AI list = aif, aie, aig, aic, aia, aid, aiv; track = aif, aic, aia, aid, aiv.
Uncertain: an old course you already started still appears for you (by design, so progress is not lost).

---

## 2026-12-19: AI Visual Content (`aiv`), test version only
Author: Brahim (Claude session)
Commit(s): see git log
What changed: New course 7 of the AI track (replaces `ai5` once approved): 4 modules (images that serve the message, avatars voices and video, honest and lawful, a production workflow), 12 lessons, 61 slides, 24 exercises, 16 quiz questions, 30-question exam, about 3,200 EN / 3,500 FR words. Case Soltana Solar (Ouarzazate, Montpellier, Ottawa). Test version only (`TEST_ONLY`). Outline: `docs/outline-aiv.md`.
Why: Brahim, 19 Dec: "Build them".
Where to look: test version, Explore, AI, "AI Visual Content". Good slides: 1.4 charts from data, 2.3 voice-cloning fraud rule, 3.3 green imagery.
How tested: check-content 0; test-lessons 12 lessons 36 steps OK; check-case-order 0; check-fit EN and FR 0 at 411x760; slide screenshots.
Uncertain: copyright point cites the U.S. Copyright Office report (29 Jan 2025); EU and Moroccan copyright rules on AI output are not settled, so the course stays general and says it is not legal advice. No drawings yet.

---

## 2026-12-19: AI-Assisted Development for Professionals (`aid`), test version only
Author: Brahim (Claude session)
Commit(s): see git log
What changed: New course 6 of the AI track (replaces `ai4` once approved): 4 modules (what you can build, working with a coding assistant, safe and sound, shipping and keeping it alive), 13 lessons, 67 slides, 26 exercises, 18 quiz questions, 30-question exam, about 3,600 EN / 3,800 FR words. Case Arganis Cooperative (argan oil, Essaouira; buyers in France and Canada). Test version only (`TEST_ONLY`). Outline: `docs/outline-aid.md`.
Why: Brahim, 19 Dec: "Build them".
Where to look: test version, Explore, AI, "AI-Assisted Development for Professionals". Good slides: 1.3 vague or precise spec, 2.2 test and live versions, 3.1 public and secret keys.
How tested: check-content 0; test-lessons 13 lessons 39 steps OK; check-case-order 0; check-fit EN and FR 0 at 411x760; slide screenshots.
Uncertain: no dated facts beyond data protection laws already used elsewhere. No drawings yet.

---

## 2026-12-19: Automation and AI Agents (`aia`), test version only
Author: Brahim (Claude session)
Commit(s): see git log
What changed: New course 5 of the AI track (replaces `ai3` once approved): 4 modules (from chat to agents, designing automations, running agents safely, rolling out), 13 lessons, 66 slides, 26 exercises, 18 quiz questions, 30-question exam, about 3,300 EN / 3,500 FR words. Case company Solenne Hotels (Marrakech, Nice, Quebec City). Test version only (`TEST_ONLY`). Outline: `docs/outline-aia.md`.
Why: Brahim, 19 Dec: "Build them".
Where to look: test version, Explore, AI, "Automation and AI Agents". Good slides: 1.3 time-saved simulator, 2.1 where an invoice spends 9 days, 4.2 consulting staff by country.
How tested: check-content 0; test-lessons 13 lessons 39 steps OK; check-case-order 0; check-fit EN and FR 0 at 411x760; slide screenshots.
Uncertain: all figures are illustrative and labelled. The CSE point refers to French Labour Code art. L2312-8 (firms with 50+ staff). No drawings yet.

---

## 2026-12-19: Connected AI (`aic`), test version only
Author: Brahim (Claude session)
Commit(s): see git log
What changed: New course 4 of the AI track (replaces `ai2` once approved): 4 modules (why connect AI, answers from your documents, connecting tools with MCP, testing and running it), 15 lessons, 77 slides, 30 exercises, 19 quiz questions, 30-question exam, about 4,100 EN / 4,500 FR words. Case company Veltis Packaging (Agadir, Lille, Montreal). Test version only (`TEST_ONLY`). Outline: `docs/outline-aic.md`.
Why: Brahim, 19 Dec: "Build them".
Where to look: test version, Explore, AI, "Connected AI". Good slides: 3.1 MCP timeline, 3.4 the risky combination, 4.2 error simulator.
How tested: check-content 0; test-lessons 15 lessons 45 steps OK; check-case-order 0; check-fit EN and FR 0 at 411x760; slide screenshots.
Uncertain: MCP facts as of the 2026-07-28 specification, checked 19 Dec 2026. Pilot figures are illustrative and labelled. No drawings yet.

---

## 2026-12-19: AI Governance, Risk and Regulation (`aig`), test version only
Author: Brahim (Claude session)
Commit(s): see git log
What changed: New course 3 of the AI track: 5 modules (why AI governance, the EU AI Act, beyond the EU, frameworks and ISO/IEC 42001, running it), 19 lessons, 96 slides, 38 exercises, 24 quiz questions, 30-question exam, about 5,300 EN / 5,900 FR words. Case company Talmar Logistics (Tangier, Lyon, Montreal). Shown only on the test version (`TEST_ONLY`). Outline in `docs/outline-aig.md`.
Why: Brahim, 19 Dec: "Approved! Do all remaining courses" (AI track rebuild).
Where to look: test version, Explore, AI, "AI Governance, Risk and Regulation". Good slides to check: 2.1 timeline, 2.5 fines, 4.4 risk simulator.
How tested: check-content 0; test-lessons 19 lessons 57 steps OK; check-case-order 0; check-fit EN and FR 0 at 411x760; slide screenshots.
Uncertain: AI Act dates reflect the Digital Omnibus (Regulation 2026/1744, in force 27 Jul 2026), checked 19 Dec 2026. Override rates in 5.2 are illustrative and labelled. Not legal advice (stated on the certificate). No drawings yet.

---

## 2026-12-19: AI for ESG and Sustainability Work (`aie`), test version only
Author: Brahim (Claude session)
Commit(s): see git log
What changed: New course 2 of the AI track: 5 modules (regulatory watch, data collection, analysis, reporting and assurance, AI's own footprint), 18 lessons, 91 slides, 37 exercises, 25 quiz questions, 30-question exam, about 5,200 EN / 5,600 FR words. Case company Norvia Building Materials (cement; Settat, Valence, Quebec quarry). It appears only on the test version (`TEST_ONLY` gate in `index.html`); the live app does not show it.
Why: Brahim, 19 Dec: "Approved! Do all remaining courses" (AI track rebuild).
Where to look: test version, Explore, AI section, "AI for ESG and Sustainability Work". Good slides to check: 3.3 peer bars, 4.2 green-claims sort, 5.1 energy simulator.
How tested: check-content 0 problems; test-lessons 18 lessons 55 steps OK; check-case-order 0; check-fit EN and FR 0 problems at 411x760; slide screenshots at phone size.
Uncertain: peer figures in 3.3 are illustrative and labelled so; per-prompt energy figures are taught as a published range (Google Aug 2025: 0.24 Wh; independent estimates several Wh). No drawings yet.

---

## 2026-12-19 · AI Fundamentals approved and published; Working Professionally with LLMs retired

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `index.html`: `aif` added to `SPEC` for everyone (test-only gate removed); new `RETIRED=["ai1"]` and `browseCourses()`: a retired course is hidden from Explore (classic and new look) and search unless the learner has started it; `CERT_EQUIV={aif:"ai1"}` so an earned ai1 certificate still counts in the AI specialisation. `ui2.js` (v=22) uses `browseCourses()` in Explore and search. `courses/certs.js`: AI specialisation now `aif, ai2, ai3, ai4, ai5`, description updated. `docs/PENDING.md`: item 1c (8 drawings for `aif`, READY for Sicypher), AI rebuild status.
**Why**: Brahim, 19 Dec: "Approved".
**Where to look**: Explore, AI: "AI Fundamentals for Professionals" first, "Working Professionally with LLMs" gone for new learners; Profile, specialisations, Applied AI.
**Tested**: at a live-style address (not /staging/): new learner sees aif and not ai1; a learner with ai1 progress still sees ai1; AI track lists aif first; check-content 0; test-lessons aif OK.
**Uncertain / limits**: none.
**Status**: on staging; release request opened.

## 2026-12-19 · AI Fundamentals for Professionals (aif): pilot of the rebuilt AI track

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: new course `aif` in `courses/aif-m1.js` to `aif-m4.js` (modules 1 to 5), `courses/aif-ex.js` (30-question exam) and `courses/aif.js` (course header, sources). 17 lessons: how models work (prediction, tokens and context, model families, settings and cost), choosing and setting up tools, prompting (anatomy, examples and sources, steps, structured outputs), verifying output, confidentiality and data protection (classification, GDPR / Law 09-08 / PIPEDA, EU AI literacy duty after the Digital Omnibus). Case company Orvella Foods with five recurring characters. Registered in `index.html` (scripts, `SOBER`, `SOBER_ROLE`, `VIS2`, `DOMAIN`, cover motif) and `courses/certs.js`. Shown on the test version only: `SPEC` gets `aif` only on `/staging/`, `file:` and `localhost`.
**Why**: Brahim, 19 Dec: AI courses below the level of the other domains; review approved ("Okay, proceed"), outline approved ("Sounds good. Continue").
**Where to look**: test version, Explore, AI, first course "AI Fundamentals for Professionals".
**Tested**: own checker: no slide split, no slide type twice in a row, every slide under its character budget, all icons exist; check-content 58 courses 0 problems; test-lessons aif OK; check-case-order 0; check-fit aif 0 EN and FR; all 86 slides looked at in EN and FR at 411 x 760.
**Uncertain / limits**: prices in the cost lessons are labelled examples; context-window sizes given "as of December 2026". Canada's Bill C-36 described as tabled, not passed. No drawings yet (8 planned). `aif` is not yet in the AI specialisation track.
**Status**: on staging, test version only; waiting for Brahim's review.

## 2026-12-19 · To-do list: AI track rebuild approved, pilot outline sent

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `docs/PENDING.md` records the approved rebuild of the AI track (7 courses) and the pilot status.
**Why**: Brahim, 19 Dec: the AI courses are below the level of the other domains; after the review: "Okay, proceed."
**Where to look**: `docs/PENDING.md`, section 2, "AI track rebuild".
**Tested**: documentation only.
**Uncertain / limits**: none.
**Status**: on staging (docs).

## 2026-12-18 · Profile and Games on desktop, AI course objectives, case-study title slide removed

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**:
- `ui2.js` (v=21), `ui2.css` (v=25), `games.js` (v=4): from 900 px, Profile uses the wide page (stats, badges, collection 4 per row); its sub-pages (badges, certificates, specialisations, plans, settings) use a 760 px page, badges 5 per row; Games uses the wide page with 6 games per row.
- `courses/ai.js`: 3 learning objectives (EN and FR) added to each of the 16 lessons of AI for ESG Teams; they show on the lesson start screen and feed the course skills list.
- `index.html` (`applyVis2`): a deck holding only the case-study card no longer gets a title slide saying "Course case study" in front of the card that already says it. 37 such decks across the app go from 2 slides to 1.
**Why**: Brahim, 18 Dec, with laptop photos: Games and Profile not desktop; AI for ESG Teams has no objectives; "Study case" then the case description is redundant.
**Where to look**: Profile and Games on a laptop; AI for ESG Teams, any lesson start screen; ai13 "Keeping data confidential", the case slide.
**Tested**: 1440 x 900 and 411 x 760, no sideways scroll; objectives on screen EN and FR; 0 case-only decks with a title slide; check-content 0; test-lessons ai, c1, g1 OK; check-case-order 0; check-fit ai 0 EN and FR.
**Uncertain / limits**: 7 other courses still lack objectives (listed in `docs/PENDING.md`).
**Status**: on staging; release request #17.

## 2026-12-18 · Explore and My courses laid out for desktop

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `ui2.js` (v=20), `ui2.css` (v=24). From 900 px wide, Explore and My courses use a 1,120 px page instead of the 460 px phone column: theme tiles 4 per row (2 rows for the 8 tiles), course lists in 2 columns (3 from 1,300 px), course cards in My courses 3 per row, search box capped at 560 px. Course lists are wrapped in `.u2rows` / `.u2minegrid` so the grid applies; phones unchanged.
**Why**: Brahim, 18 Dec: "fix the explore and my courses to be adapted to the desktop version as well".
**Where to look**: Explore (main, a theme, A to Z) and My courses on a laptop.
**Tested**: 1440 x 900 and 411 x 760 screenshots; no sideways scroll at either size; check-content 0.
**Uncertain / limits**: Garden, Games, Profile, lessons and games keep the phone-width column on desktop (not asked).
**Status**: on staging; release request #17.

## 2026-12-18 · Games on desktop: three tiles per row, games played in a phone-sized frame

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `games.js` (v=3). In the new look the game grid stays at 3 per row on wide screens (the 6-per-row rule was meant for the classic full-width page and crushed the tiles into the narrow column). From 700 px wide, a game opens in a 460 x up-to-900 px frame centred on a dimmed screen, instead of stretching a phone game across the whole monitor. Phones unchanged. Also parked the recommendation questionnaire and noted the People plan in `docs/PENDING.md`.
**Why**: Brahim, 18 Dec: "the games section is not adapted for desktops at all, address this".
**Where to look**: Games tab on a laptop; open any game.
**Tested**: 1440 x 900: hub, sheet, start screens of all 5 games, Cargo Rush and Sort It played; 411 x 760: frame fills the screen as before. check-content 0.
**Uncertain / limits**: the games themselves keep their phone layout inside the frame; mouse dragging works as touch in the two games played, not checked in the other three beyond their start screen.
**Status**: on staging; not live until the next release.

## 2026-12-18 · Explore: new "Reporting standards" section and "All courses A to Z" tile

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: Sustainability split in two. New domain `std` "Reporting standards" / "Normes de reporting" (burgundy tile, layers drawing) with 12 courses: c2, c8, g1 to g5, issb, sasb, cdp, aa1000, ghg; Sustainability keeps 13. The Explore grid ends with an "All courses, A to Z" tile listing all 57 courses alphabetically in the reader's language (option C of three mockups). Domain colours, garden species, collection-card sets (std counts as Sustainability) and the classic-look filters updated (`index.html`, `ui2.js` v=19, `ui2.css` v=23).
**Why**: Brahim, 18 Dec: split sustainability into sustainability and standards; chose option C.
**Where to look**: Explore tab, new look; classic look filter row.
**Tested**: 411 x 760 EN and FR: 8 tiles, counts 13 and 12, A to Z lists 57 courses sorted per language; check-content 0; test-lessons g1, c2, issb OK.
**Uncertain / limits**: none.
**Status**: on staging; not live until the next release.
## 2026-12-18 · Responsible Supply Chains (sc): 4 engravings and 2 key-figure screens

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-sc.js` with 4 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.sc`, plus 2 key-figure screens. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the sc lesson text (Merova case). The course is mostly text cards: drawings can only go into its three slide decks (sc11, sc21, sc51), so it has 4 drawings and 2 key-figure screens rather than 6 to 8.
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course sc, slide number in the deck):
- sc11 slide 3: tiers upstream: Merova, tier 1 factories (60), tier 2 mills, cotton; risk widens, visibility narrows
- sc11 slide 4: key figure 60 garment factories Merova knows well
- sc21 slide 3: CSDDD scope above 5,000 staff: EU retailers inside, Merova (3,200) outside, still asked
- sc21 slide 4: key figure 2029, companies apply the CSDDD from 26 July
- sc51 slide 3: dormitory bunks and a locked drawer of passports kept “for safety”
- sc51 slide 4: a recruitment fee turned into a chain: debt bondage
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content sc`: 0 problem(s). `check-fit sc`: 0 problems in EN and FR (3 decks). `test-lessons sc`: OK (15 lessons, 48 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The 11 ILO indicators were left as text: in the hero font, 11 reads like the Roman numeral II. Drawings are placed after the case card in each deck.
## 2026-12-18 · Sourcing and Supplier Relationships (so): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-so.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.so`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the so lesson text (Atlas Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course so, slide number in the deck):
- som1l1 slide 4: profit leverage: a 2 % saving on a lever lifts +24 % net profit
- som2l1 slide 3: the spend cube: category, supplier, site
- som2l2 slide 3: Kraljic matrix with leverage, strategic, non-critical and bottleneck quadrants
- som2l3 slide 5: should-cost of printed film: resin 55 % (index), inks 10 %, conversion 25 % and margin 10 % (negotiate)
- som3l3 slide 3: TCO iceberg: price above water; freight, duties, safety stock, defects below
- som4l1 slide 5: ZOPA on a price line: opening 3.55, target 3.70, supplier minimum 3.80, limit 3.95
- som5l2 slide 3: relationship pyramid: transactional, managed, strategic
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content so`: 0 problem(s). `check-fit so`: 0 problems in EN and FR (13 decks). `test-lessons so`: OK (13 lessons, 49 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: No key-figure screen: the lessons already show their numbers on worked-example slides. The cube label sizes look larger than in other drawings because the finish script fits each drawing to its content.
## 2026-12-18 · Sustainable Procurement for Buyers (sp): 3 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-sp.js` with 3 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.sp`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the sp lesson text (Medina Hotels case). The course is text cards with a single slide deck (sp11), so its 3 drawings all sit in that deck (the 3 to 5 allowed for text-card courses).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course sp, slide number in the deck):
- sp11 slide 3: a three-legged stool: value, risk, impact under a buying decision
- sp11 slide 4: the whole life cycle: made, moved, used, end of life
- sp11 slide 5: Medina buyer scorecard: price savings ticked; local sourcing, plastics, supplier staff empty
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content sp`: 0 problem(s). `check-fit sp`: 0 problems in EN and FR (1 decks). `test-lessons sp`: OK (12 lessons, 37 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: All three drawings are in lesson sp11, the only slide deck; the other lessons are text cards, which cannot hold a drawing.
## 2026-12-18 · Demand Planning and S&OP (sd): 7 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-sd.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.sd`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the sd lesson text (Atlas Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course sd, slide number in the deck):
- sdm1l1 slide 3: censored demand: sales bars stop at the stockout, lost demand dashed in gold
- sdm1l3 slide 5: bullwhip: a wave growing from shoppers to retailers, Atlas and the mills
- sdm2l2 slide 4: exponential smoothing: forecast 480, actual 520, new 488 with α = 0.2
- sdm2l3 slide 4: seasonal indices 0.6, 1.0, 1.4, 1.0 against an average of 500
- sdm3l2 slide 3: bias: four errors of 10 cancelling (sum 0) or piling up (sum +40)
- sdm4l1 slide 3: planning hierarchy: business plan, S&OP, master schedule, MRP, with horizons
- sdm4l2 slide 3: level vs chase on demand 900, 1,100, 1,300, 1,100: €800 vs €3,200
- sdm4l3 slide 2: key figure 200 t, Ramadan quarter demand 1,450 t above capacity 1,250 t
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content sd`: 0 problem(s). `check-fit sd`: 0 problems in EN and FR (14 decks). `test-lessons sd`: OK (12 lessons, 52 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The 200 t key figure is 1,450 − 1,250, both from the lesson. Lost-demand bars in the first drawing are illustrative heights, not data.
## 2026-12-18 · Inventory and Operations Planning (si): 8 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-si.js` with 8 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.si`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the si lesson text (Atlas Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course si, slide number in the deck):
- sim1l1 slide 4: three forms of stock: raw materials, work in progress, finished goods
- sim1l3 slide 4: ABC cumulative curve of ten raw materials: A 65 %, B to 91 %, C
- sim2l1 slide 4: EOQ: holding, ordering and total cost curves, lowest at 600 rolls
- sim2l2 slide 5: sawtooth stock: reorder point 549, safety stock 99, lead time 9 days
- sim3l1 slide 5: decoupling point: bulk couscous, packed for Morocco, France or Spain on order
- sim3l2 slide 6: kanban loop between oven and packing: 5 cards, 25 trays per container
- sim4l2 slide 4: bill of materials: gift box, 2 trays, 3 packs per tray
- sim5l3 slide 4: drum (oven), buffer, rope back to material release
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content si`: 0 problem(s). `check-fit si`: 0 problems in EN and FR (15 decks). `test-lessons si`: OK (14 lessons, 65 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The sawtooth teeth and the ABC curve shape follow the lesson figures; the peak stock level in the sawtooth is not given in the lesson and carries no number.
## 2026-12-18 · Logistics, Networks and Distribution (sl): 8 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-sl.js` with 8 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.sl`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the sl lesson text (Atlas Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course sl, slide number in the deck):
- slm1l1 slide 4: plant, two warehouses, customers: inbound legs (gold) and outbound legs
- slm1l2 slide 5: centre of gravity on a grid: Casablanca 500 t, Rabat 300 t, Marrakech and Fès 200 t
- slm2l2 slide 4: biscuits cube out: 33 pallets fill the trailer at 8.25 t of 24 t
- slm2l2 slide 7: Clarke–Wright: separate trips vs one route, distances 40, 30, 50, saving 60 km
- slm3l1 slide 7: FEFO: the pallet that expires sooner ships first
- slm4l1 slide 7: 20-foot (1 TEU, about 11 pallets) and 40-foot (2 TEU, about 23–24) containers
- slm4l2 slide 5: customs value: FOB €50,000 + freight €3,000 + insurance €200 = €53,200; duty 8 % €4,256
- slm5l2 slide 4: one-way carton €0.45 vs reusable crate, 40 trips, €0.23 a trip
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content sl`: 0 problem(s). `check-fit sl`: 0 problems in EN and FR (12 decks). `test-lessons sl`: OK (12 lessons, 47 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The 8 % duty is the lesson’s illustrative rate and is called illustrative on the slide. Circle sizes in the centre-of-gravity grid follow the square root of the tonnes.
## 2026-12-18 · Risk, Resilience and Sustainability (sr): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-sr.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.sr`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the sr lesson text (Atlas Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course sr, slide number in the deck):
- srm1l1 slide 5: three cocoa traders, three grinders, one shared port: hidden single point of failure
- srm1l2 slide 4: HHI as squares: 60² + 30² + 10² = 4,600
- srm2l1 slide 4: 5 × 5 heat map: rare disaster and frequent nuisance both score 5
- srm2l2 slide 4: time to survive 3 weeks vs time to recover 8 weeks; 5-week gap €750,000
- srm3l1 slide 5: dual sourcing: 70 % / 30 % split, second printer €40,000 a year
- srm3l2 slide 6: stress test: Tanger Med closed 10 days, reroute via Casablanca, 4 days to rebook
- srm5l2 slide 4: chain of custody: book and claim, mass balance, segregated, identity preserved
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content sr`: 0 problem(s). `check-fit sr`: 0 problems in EN and FR (12 decks). `test-lessons sr`: OK (12 lessons, 42 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The coastline in the stress-test drawing is schematic, not a map.
## 2026-12-18 · Lean Six Sigma White Belt (lw): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-lw.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.lw`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the lw lesson text (Harbourline Distribution case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course lw, slide number in the deck):
- lwm1l1 slide 3: waste (a wandering path) vs variation (shots scattered on a target)
- lwm1l2 slide 4: one order, five opportunities: item, quantity, address, label, packing
- lwm2l2 slide 5: process cycle efficiency: 12 minutes of value in 26 hours, under 1 %
- lwm2l3 slide 6: the hidden factory: rework corner in aisle 14, not on the process map
- lwm3l1 slide 4: CTQ tree: orders on time → same day, complete → by 16:00 on the evening truck
- lwm3l3 slide 3: takt line with one step slower than takt and work piling up
- lwm4l1 slide 4: DMAIC stepping stones; the leap from Define to Improve crossed out
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content lw`: 0 problem(s). `check-fit lw`: 0 problems in EN and FR (11 decks). `test-lessons lw`: OK (11 lessons, 32 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Column heights in the takt drawing are illustrative (the lesson gives no step times); no numbers are shown on them.
## 2026-12-18 · Lean Six Sigma Yellow Belt (ly): 7 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-ly.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.ly`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the ly lesson text (Harbourline Distribution case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course ly, slide number in the deck):
- lym2l1 slide 3: swimlanes: replenishment, picker, packer; handoffs marked in gold
- lym2l3 slide 3: five daily counts 34–45: mean 40, median 41, range 11
- lym3l1 slide 4: Pareto of 760 wrong picks: two types make 70 %, cumulative 85, 95, 100 %
- lym3l2 slide 4: fishbone with the 6M pointing to look-alike picks
- lym4l1 slide 4: impact-effort: re-slot (quick win), item scanning (major project), posters (low impact)
- lym4l2 slide 3: poka-yoke: the scanner will not confirm until the item barcode matches
- lym5l2 slide 5: individuals chart with UCL, mean, LCL and one special-cause point
- lym5l3 slide 3: key figure 0.3 % wrong-pick rate, down from 0.9 %
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content ly`: 0 problem(s). `check-fit ly`: 0 problems in EN and FR (16 decks). `test-lessons ly`: OK (15 lessons, 41 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Points on the control chart are illustrative (no values shown); they are not Harbourline data.
## 2026-12-19 · Lean Six Sigma Green Belt (lg): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-lg.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.lg`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the lg lesson text (Alvara Coffee and Meridian Lab case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course lg, slide number in the deck):
- lgm1l1 slide 4: bag weights centred at 506 g against 500 g declared: 6 g given away
- lgm2l2 slide 4: Cpk: mean 506 g, 9 g to the upper limit 515, 11 g to the lower 495
- lgm3l3 slide 4: regression of fill weight on bean density, R² = 0.72
- lgm4l1 slide 4: 2 × 2 experiment: 498, 504, 500, 506 g; effect of A 6 g, of B 2 g
- lgm4l2 slide 4: FMEA dials: severity 8 × occurrence 5 × detection 6 = RPN 240
- lgm5l1 slide 5: X-bar and R charts: read the R chart first
- lgm6l2 slide 3: Meridian Lab stages: 18 min waiting on the ward, 9 min analyser run
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content lg`: 0 problem(s). `check-fit lg`: 0 problems in EN and FR (16 decks). `test-lessons lg`: OK (16 lessons, 51 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Points in the regression and control-chart drawings are illustrative shapes, not the course data set. A key figure for Meridian’s 1 % was left out: in the hero font, 1 reads like the letter I.
## 2026-12-19 · Renewable Power (e2): 8 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-e2.js` with 8 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.e2`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the e2 lesson text (Ondra Engineering case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course e2, slide number in the deck):
- e2m1l1 slide 6: noon sun at 31° N: 82.45° (AM 1.01) on 21 June, 35.55° (AM 1.72) on 21 December
- e2m1l2 slide 3: GHI = direct beam (DNI) at θz + diffuse sky light (DHI)
- e2m2l1 slide 6: I–V curve: Isc 14.0 A, Voc 49.6 V, MPP 41.5 V × 13.25 A = 550 W
- e2m2l2 slide 4: key figure ≈ 470 W from a 550 W module at 66.3 °C cell temperature
- e2m3l2 slide 3: molten salt: cold tank 290 °C, hot tank 565 °C, ΔT 275 K
- e2m4l1 slide 5: Betz limit 16/27 ≈ 59.3 %; best rotors about 45–50 %
- e2m4l2 slide 3: wind shear: 6.0 m/s at 10 m, 8.5 m/s at a 120 m hub
- e2m4l3 slide 3: power curve: cut-in 3, rated 11–12, cut-out 25 m/s
- e2m5l1 slide 3: hydro: gross head 120 m, net 114 m, 25 m³/s, 24.6 MW
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content e2`: 0 problem(s). `check-fit e2`: 0 problems in EN and FR (21 decks). `test-lessons e2`: OK (21 lessons, 112 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The shapes of the I–V and power curves are drawn to pass through the lesson’s values; points between them are smoothed, not data.
## 2026-12-19 · Climate Science and Scenarios (e1): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-e1.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.e1`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the e1 lesson text (Ondra Engineering case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course e1, slide number in the deck):
- e1m1l1 slide 6: energy balance: 340 W/m² in, 100 reflected, 240 absorbed and emitted; −18 °C without greenhouse, 15 °C real
- e1m1l2 slide 3: CO₂ forcing is logarithmic: each doubling (280 → 560 → 1120 ppm) adds 3.7 W/m²
- e1m2l1 slide 5: remaining budget for 1.5 °C: 130 GtCO₂ from 2026, about 42 GtCO₂ a year out
- e1m4l1 slide 5: a small shift of the mean makes extremes beyond the old 100-year level far more frequent
- e1m4l2 slide 4: Clausius–Clapeyron: +7 % water vapour per °C; 10-year rain +14 % at 2 °C
- e1m5l1 slide 3: uncertainty fan: natural variability, model response, scenario dominating after 2050
- e1m6l2 slide 4: adaptive quay: crest for SSP2-4.5, foundations for +1 m, trigger >6 mm a year for 10 years
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content e1`: 0 problem(s). `check-fit e1`: 0 problems in EN and FR (19 decks). `test-lessons e1`: OK (18 lessons, 79 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The bell curves and the uncertainty fan are schematic shapes; they carry no data values.
## 2026-12-19 · Storage, Grids and Hydrogen (e3): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-e3.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.e3`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the e3 lesson text (Ondra Engineering (island utility) case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course e3, slide number in the deck):
- e3m1l1 slide 5: frequency after a 30 MW trip: inertia 0–2 s, primary 2–30 s, secondary in minutes, back to 50 Hz
- e3m1l1 slide 7: duck curve: net load 210, 120, 70, 170, 290 MW; evening ramp in gold
- e3m1l2 slide 3: same power at V and 2V: half the current, a quarter of the losses
- e3m2l2 slide 3: pumped hydro: 1 million m³ lifted 300 m, 817 MWh stored, 736 MWh back
- e3m3l1 slide 5: power to hydrogen to power: 30–40 % comes back
- e3m4l2 slide 3: arbitrage: buy 113.6 MWh at €30, sell 100 MWh at €120, 12 % lost
- e3m5l1 slide 3: firm vs installed at 7 p.m.: engines 240/240, battery 100/100, wind 12/80, solar 0/200
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content e3`: 0 problem(s). `check-fit e3`: 0 problems in EN and FR (18 decks). `test-lessons e3`: OK (18 lessons, 82 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The narrowing band in the hydrogen chain is drawn to scale only at its two ends (100 in, 30–40 out); the middle widths are approximate. The frequency curve is a shape, not a simulation.
## 2026-12-19 · Fuels and Low-Carbon Industry (e4): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-e4.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.e4`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the e4 lesson text (Ondra Engineering (industrial cluster) case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course e4, slide number in the deck):
- e4m1l1 slide 3: balance: 1 kg of methane gives 2.75 kg of CO₂
- e4m2l1 slide 3: calcination: 100 g limestone → 56 g lime + 44 g CO₂ from the rock
- e4m2l2 slide 5: hydrogen direct reduction: water vapour out, about 54 kg H₂ per tonne of iron
- e4m3l1 slide 3: heat pump: electricity plus ambient heat becomes delivered heat; COP
- e4m4l1 slide 3: waste heat: exhaust 10 kg/s from 350 to 150 °C, 2,200 kW
- e4m4l2 slide 3: affinity law: 80 % speed, 51 % power
- e4m6l2 slide 3: carbon contract for difference: strike €150, market €80, state pays €70
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content e4`: 0 problem(s). `check-fit e4`: 0 problems in EN and FR (18 decks). `test-lessons e4`: OK (18 lessons, 83 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The heat-pump drawing shows no COP value on purpose: the lesson gives none for that case. Stream widths are not to scale.
## 2026-12-19 · Carbon Capture, Storage and Removal (e5): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-e5.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.e5`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the e5 lesson text (Ondra Engineering (cement plant) case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course e5, slide number in the deck):
- e5m1l1 slide 4: amine unit: absorber, stripper, rich and lean solvent, steam, pure CO₂
- e5m1l2 slide 5: caprock dome and plume; structural, residual, solubility, mineral trapping
- e5m2l1 slide 3: capture reduces emissions, never below zero; removal takes CO₂ from the air
- e5m2l2 slide 3: CO₂ share: 0.04 % in air vs 20–30 % in kiln flue gas
- e5m4l1 slide 4: below about 800 m CO₂ stays dense: +10 MPa and +30 °C per km
- e5m4l2 slide 3: retention over 1,000 years: 99.0, 90.5 and 36.8 % for three leak rates
- e5m6l2 slide 3: removal portfolio for 60,000 t: biochar 50 %, BECCS 30 %, DAC 20 %
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content e5`: 0 problem(s). `check-fit e5`: 0 problems in EN and FR (18 decks). `test-lessons e5`: OK (18 lessons, 79 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Dot counts in the air and flue-gas circles are illustrative, not to scale (to scale, the air circle would hold no visible dot).
## 2026-12-19 · IFRS S1 and S2 in Practice (ISSB) (issb): 7 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-issb.js` with 7 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.issb`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the issb lesson text (Alvorada Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course issb, slide number in the deck):
- issbm1l1 slide 5: building blocks: ISSB global baseline with jurisdiction requirements on top (EU ESRS adds impact materiality)
- issbm1l2 slide 4: materiality funnel: cash flows, access to finance, cost of capital
- issbm1l3 slide 4: SASB Processed Foods topics, each considered and judged one by one
- issbm2l1 slide 4: four pillars: governance, strategy, risk management, metrics and targets
- issbm2l2 slide 5: financial statements and sustainability report share the same assumptions
- issbm4l1 slide 5: 100 squares: scope 1 about 7, scope 2 about 2, scope 3 91
- issbm5l1 slide 6: value chain map: farms, mills, factories, retailers, consumers
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content issb`: 0 problem(s). `check-fit issb`: 0 problems in EN and FR (16 decks). `test-lessons issb`: OK (16 lessons, 50 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The 7 and 2 squares for scopes 1 and 2 are rounded from 180,000 and 60,000 of 2,640,000 t (6.8 % and 2.3 %); the lesson states only the 91 %. The SASB drawing deliberately marks no topic as material: the course does not say which ones Alvorada retained.
## 2026-12-19 · SASB Standards in Practice (sasb): 6 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-sasb.js` with 6 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.sasb`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the sasb lesson text (Alvorada Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course sasb, slide number in the deck):
- sasbm1l1 slide 5: SICS: 11 sectors, 77 industry standards; Food & Beverage branch in gold
- sasbm1l2 slide 5: the metric code FB-PF-140a.1 read part by part
- sasbm2l1 slide 4: water withdrawn by site: Campinas 820 and Recife 510 (high stress), 7 other sites 700, Portugal 170
- sasbm2l2 slide 4: recall: undeclared hazelnut, 410 t withdrawn, R$ 18 m direct cost
- sasbm3l2 slide 5: water per tonne: Alvorada 2.75, peer A 4.0, peer B 2.2 m³/t
- sasbm3l3 slide 4: a SASB index: code, value or page, omissions explained
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content sasb`: 0 problem(s). `check-fit sasb`: 0 problems in EN and FR (11 decks). `test-lessons sasb`: OK (11 lessons, 33 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The index drawing uses three SASB codes that appear in the course; its cells describe what goes in each column, not Alvorada’s actual figures. 1,330 thousand m³ is 820 + 510, both from the lesson.
## 2026-12-19 · CDP Disclosure in Practice (cdp): 6 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-cdp.js` with 6 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.cdp`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the cdp lesson text (Alvorada Foods case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course cdp, slide number in the deck):
- cdpm1l1 slide 5: no answer to a CDP request leads to an F
- cdpm1l3 slide 4: one boundary: ISSB 180,000 t vs CDP draft 172,000 t without the Portugal plant
- cdpm2l1 slide 3: four levels D to A: disclosure, awareness, management, leadership
- cdpm2l2 slide 3: essential criteria locking A: verified emissions, credible target, transition plan
- cdpm3l2 slide 5: cocoa 60,000 t: 42,000 traceable, 27,000 verified, 15,000 unverified, 18,000 unknown
- cdpm3l3 slide 4: Campinas: 37 % of group water, 11 days of rationing, recycling −30 %
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content cdp`: 0 problem(s). `check-fit cdp`: 0 problems in EN and FR (11 decks). `test-lessons cdp`: OK (11 lessons, 32 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: 15,000 t is stated in the lesson note (traced but not verified). The three essential criteria are the lesson’s typical climate examples, not CDP’s full list.
## 2026-12-19 · AA1000 in Practice (aa1000): 6 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-aa1000.js` with 6 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.aa1000`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the aa1000 lesson text (Alvorada Foods (cocoa) case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course aa1000, slide number in the deck):
- aam1l1 slide 4: inclusivity as the foundation under materiality, responsiveness and impact
- aam1l3 slide 4: activity (40 co-ops), output (3,200 trained), outcome, impact
- aam2l1 slide 5: stakeholder rings: Alvorada, three traders, farmers most affected
- aam2l2 slide 3: SES cycle: plan, prepare, implement, review
- aam2l3 slide 5: closing the loop: record, decide, report back
- aam3l1 slide 4: assurance types and levels; Alvorada’s Type 2 moderate in gold
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content aa1000`: 0 problem(s). `check-fit aa1000`: 0 problems in EN and FR (12 decks). `test-lessons aa1000`: OK (11 lessons, 34 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The stakeholder rings are schematic; the number of farmer figures carries no meaning.
## 2026-12-19 · SA8000:2026 in Practice (sa8000): 6 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-sa8000.js` with 6 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.sa8000`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the sa8000 lesson text (Alvorada Foods (Campinas) case).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course sa8000, slide number in the deck):
- sam1l1 slide 5: disclosure standards are read; SA8000 is checked on site with worker interviews
- sam1l2 slide 6: seven decent work criteria D1–D7 on the management system M1–M10
- sam2l1 slide 5: Campinas findings: 17-year-old apprentices on nights; R$ 350 recruitment fee
- sam2l2 slide 5: peak season calendar: 6 days × 10 hours for 3 months
- sam3l1 slide 4: worker representatives chosen by workers, not picked by HR
- sam3l2 slide 4: cause or contribute (own planning, agency rates) vs directly linked (supplier)
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content sa8000`: 0 problem(s). `check-fit sa8000`: 0 problems in EN and FR (12 decks). `test-lessons sa8000`: OK (11 lessons, 34 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: The calendar shows 12 weeks for “three months”; the lesson gives months, not weeks.
## 2026-12-19 · Becoming an ESG Consultant (co): 6 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-co.js` with 6 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.co`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the co lesson text (Yasmine and her first client, Dar Zitoun case). The course is mostly text cards: drawings go into its six slide decks (co11, co51, co61–co64).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course co, slide number in the deck):
- co11 slide 3: four kinds of ESG work: diagnose, build, report, train
- co51 slide 3: foundations: legal form, registration and tax ID, separate bank account, bookkeeping
- co61 slide 6: pricing: 8 days × €650 = €5,200, +15 % contingency → €5,980 fixed fee
- co62 slide 3: strong evidence (records, invoices, observation) vs weak (“we have always done it this way”)
- co63 slide 4: Dar Zitoun: olive mill wastewater in an unlined pond, no records, vs the customer code
- co64 slide 3: a short report: one-page summary on top, roadmap at 0–3, 3–6, 6–12 months
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content co`: 0 problem(s). `check-fit co`: 0 problems in EN and FR (6 decks). `test-lessons co`: OK (19 lessons, 59 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Text-card course: the six drawings sit in the six slide decks, one each.
## 2026-12-19 · Water Stewardship (wa): 3 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-wa.js` with 3 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.wa`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the wa lesson text (Sabra Foods case). The course is text cards with a single slide deck (wa11), so its 3 drawings all sit in that deck (the 3 to 5 allowed for text-card courses).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course wa, slide number in the deck):
- wa11 slide 3: carbon is global, water is local: the basin decides
- wa11 slide 4: Agadir (less water, more stress) vs Meknès (more water, less stress)
- wa11 slide 5: polluted discharge lost to users downstream
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content wa`: 0 problem(s). `check-fit wa`: 0 problems in EN and FR (1 decks). `test-lessons wa`: OK (13 lessons, 40 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: All three drawings are in lesson wa11, the only slide deck. Basin levels are illustrative: the lesson gives no volumes.
## 2026-12-19 · Just Transition and Social Impact (jt): 3 engravings

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-jt.js` with 3 engraved drawings in the style of the ISO courses, placed with `ACAD_ART_PLACE.jt`. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Every figure comes from the jt lesson text (Kasba Energy case). The course is text cards with a single slide deck (jt11), so its 3 drawings all sit in that deck (the 3 to 5 allowed for text-card courses).
**Why**: `docs/PENDING.md` item 1b (drawings for the 29 remaining courses, READY for Sicypher 18 Dec 2026). Labels: font size 10 or more, inside the frame, no label crossing a line or another label (checked by script and by eye, French first).
**Where to look** (course jt, slide number in the deck):
- jt11 slide 3: the coal unit, the town and its 900 employees
- jt11 slide 4: a balance: climate action and the workers and communities affected
- jt11 slide 5: timeline: North American unions (1990s), Paris Agreement and ILO Guidelines (2015)
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content jt`: 0 problem(s). `check-fit jt`: 0 problems in EN and FR (1 decks). `test-lessons jt`: OK (11 lessons, 34 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: All three drawings are in lesson jt11, the only slide deck; the dots stand for the 900 workers, not one each.
**Status**: waiting for audit

---

## 2026-12-19 · Item 1b marked finished (PENDING.md)

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: one line added under item 1b in `docs/PENDING.md`: "1b finished 2026-12-19, waiting for audit", with the list of pull requests (#18 to #23 and #25 to #47, one per course, 29 courses).
**Why**: item 1b asks for this line when the whole list is done.
**Where to look**: `docs/PENDING.md`, end of item 1b.
**Tested**: text only; no app file changed.
**Uncertain / limits**: the 29 course pull requests are still waiting for audit; this line does not mean they are approved.
**Status**: waiting for audit

## 2026-12-18 · Games page aligned with Explore in the new look

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `games.js` (v=2): in the new look the Games page now uses the same page frame as Explore (`u2page`): same title size and position, same small bold subtitle, same side margins, and "All games" uses Explore's section heading (`u2h`). The classic look keeps its old header.
**Why**: Brahim, 18 Dec, with phone screenshots of Explore and Games: "make sure the mini games section is fully aligned with the rest".
**Where to look**: Games tab next to Explore tab.
**Tested**: measured at 411 x 760: title, subtitle and section heading identical to Explore (x 18, same fonts and sizes); side-by-side screenshots night and day; check-content 0.
**Uncertain / limits**: none.
**Status**: on staging; release request opened.

## 2026-12-18 · Classic garden kept on the home screen inside the new look

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `ui2.js` (v=18): new flag `OLD_GARDEN=true` makes the home screen use the classic engraved garden (mountains, lake, card of the day) instead of the path garden; every other screen keeps the new look. `ui2.css` (v=22): the classic garden title moved below the new fixed top bar, and its duplicate leaves/plants counter hidden (the top bar already shows them).
**Why**: Brahim, 18 Dec: "keep the old garden look for the moment; for the rest of the app it is good as is now".
**Where to look**: Garden tab, live and test.
**Tested**: 411 x 760 screenshots EN and FR: classic garden drawn, title clear of the top bar, no sideways scroll; check-content 0; test-lessons c1 OK.
**Uncertain / limits**: the path garden is kept in the code; set `OLD_GARDEN=false` in `ui2.js` to bring it back.
**Status**: on staging; release request opened.

## 2026-12-18 · New look switched on for everyone (live too)

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `ui2.js` (v=17): the new look (garden path, new Explore/Profile/Badges, c1 lesson-screen pilot) is now the default on every address, not only `/staging/`. The "New look / Classic look" switch now shows on both looks (new look: Profile → Settings and account; classic: Profile), so anyone can go back to classic and return.
**Why**: Brahim, 18 Dec: "The new looks are only on the test version. Make them appear on online version as well".
**Where to look**: the live app after release PR #14 is merged.
**Tested**: served the app at a non-staging address: new look on by default; with "classic" chosen, the classic look loads and its Profile shows the switch. check-content 0.
**Uncertain / limits**: the new look has not been tried on a real phone (its first log entry says blur may stutter on old Android).
**Status**: on staging, goes live with release PR #14.

## 2026-12-18 · Tester questionnaire first on the Profile page in the new look

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `ui2.js` (v=16) looked for a `data-tsurvey` marker the questionnaire card does not carry, so in the new look the card fell into "Settings and account". It now matches the card's real marker (`data-tsv="open"`) and sits right under the leaves / streak / lessons row, above Badges. The classic look already showed it first.
**Why**: Brahim, 18 Dec: "make sure the tester survey is on the first page of the account section and not buried".
**Where to look**: Profile tab, new look and classic.
**Tested**: 411 x 760 screenshots of Profile in both looks (card first in both); tapping it opens the questionnaire (FR); test-lessons c1 OK; check-content 0.
**Uncertain / limits**: none.
**Status**: on staging, goes live with release PR #14.

## 2026-12-18 · Games tab: five mini-games in the app (bottom menu, between Explore and Profile)

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: a new Games tab (game-controller icon) sits between Explore and Profile, in the bottom menu on phones and in the top menu on desktop. It opens a hub: a "Game of the day" card (changes daily) and a grid of the five games with their icons, names and topic tags (Grid Keeper, Cargo Rush, Boardroom, Sort It / Tri Express, Pick & Pack), plus a locked "More soon" tile. Tapping a game opens a sheet from the bottom: what it practises, the player's best score, rounds played and recent rounds, Play and Back. Play opens the game full screen with a "← Games" bar on top (the phone's back button also returns). The games open in the app's language (EN/FR). New files: `games.js` (the tab, sheet and player) and `games/<name>/index.html` (the five games). `index.html`: menu buttons, `nav_games` strings, the `games` route and one click rule; shared file, small edits only.
**Why**: Brahim, 18 Dec: mini-games section in the bottom menu between Explore and Profile; chose icon A (game controller) and the grid layout from the mockups; no "Game of the day" card on the garden.
**Where to look**: test version, bottom menu → Games. Tap any icon, then Play. Try FR and day/night in Profile.
**Tested**: headless Chrome 411 x 760, EN night and FR day: hub fits the screen without scrolling, sheet and player open with no script errors; desktop 1280 x 800. Each of the five games loaded from `games/` and started with no errors. `check-contrast`: 26 screens, 0 problems (it does not cover the new tab; tag colours were chosen dark on day, light on night).
**Uncertain / limits**: scores stay on the device (the games save them in the browser, not in the Supabase account), so they don't follow a learner to another phone; games earn no leaves, as decided. The games use their own Nunito font from Google Fonts. Not tested on a real iPhone/Android.
**Status**: waiting for review

## 2026-12-18 · To-do list: all remaining course drawings handed to Sicypher (item 1b)

**Author**: Brahim's session
**Commit(s)**: the commit that adds this entry
**What changed**: `docs/PENDING.md` item 1b marks READY for Sicypher the drawings of the 29 courses that have none, in order (supply chain, Lean, climate and energy, reporting standards, sustainability, AI), with the label rules learned from the ISO audit (size 10 minimum, no collisions, French checked). Item 1 now says Brahim's sessions audit rather than draw.
**Why**: Brahim, 18 Dec: a full list so the contributor can finish all the illustrations without asking what is next.
**Where to look**: `docs/PENDING.md`, section 2, item 1b.
**Tested**: documentation only; no app file changed.
**Uncertain / limits**: none.
**Status**: merged into staging (docs).

## 2026-12-18 · ISO track drawings: 8 courses merged (PRs #6 to #13), labels enlarged

**Author**: Sicypher (drawings) and Brahim's session (audit, fixes, merge)
**Commit(s)**: the merges of `work/sicypher-i26`, `-i28`, `-i31`, `-i37`, `-i45`, `-i50`, `-i53`, `-ic`, plus the commit that adds this entry
**What changed**: the 8 remaining ISO-track courses get their engraved drawings and key-figure screens (i26 6+2, i28 7+1, i31 7+1, i37 6+1, i45 6+1, i50 6+2, i53 6+1, ic 6+2). Labels inside the drawings raised from 7 to 8.5 to 10 (about 10 px on a phone). Six drawings adjusted so the larger labels no longer collide: i31 register boxes wider; i37 top boxes wider, "direct access" moved off the dashed line; i45 curtain label stacked, "hand in die" moved clear of the hand; i50 "verified saving" moved inside the frame; i53 steps taller, "local incomes" on two lines; ic valve label moved off the stem, "factory gate" kept inside the frame, top block wider. All 8 script lines kept in `index.html` (the branches conflicted there and in this log).
**Why**: Brahim, 18 Dec: "Adjust and correct what should be then and once done you merge".
**Where to look**: any ISO course from i26 to ic; the drawings are on the slides of the first lesson of each module.
**Tested**: check-content 57 courses 0 problems; test-lessons all 8 OK; check-case-order 0; check-fit 0 problems EN and FR at 411 x 760; every drawing looked at on screen, EN day and FR night.
**Uncertain / limits**: i0 and i14 (merged earlier) still use the smaller labels; not changed here.
**Status**: merged into staging; not live until the next release.

## 2026-12-17 · Carbon standards (ISO 14064, 14067, 14068) (ic): 6 engravings and 2 key-figure screens

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-ic.js` with 6 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.ic`, plus 2 key-figure screens. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the ic course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course ic, slide number in the deck):
- icm1l1 slide 5: inventory categories: direct (chimney), imported electricity (pylon), transport (truck)
- icm1l1c slide 3: inventory total of 43,300 t kept apart from carbon credits: never netted
- icm1l1d slide 5: key figure 72 %: category 4 (purchased products) is 31,000 of 43,300 tCO2e
- icm4l1 slide 4: materiality: a 5 % slice of the GHG statement under a magnifying glass
- icm2l1 slide 6: one 4-inch gate valve, cradle to gate: steel, valve, factory gate
- icm2l3 slide 4: one gas meter, two products: allocation by mass, valves 60 % and brackets 40 %
- icm2l4 slide 4: key figure 46 kg CO2e per valve, cradle to gate, 82 % from steel
- icm3l1 slide 6: ISO 14068-1 order: reduce, remove, then offset what remains
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content ic`: 0 problem(s). `check-fit ic`: 0 problems in EN and FR (16 decks). `test-lessons ic`: OK (16 lessons, 57 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Facts reused from the ic course. 72 % is my arithmetic (31,000 / 43,300 from the course's category chart). The 60 / 40 % allocation split follows the course's tonnages (1,800 / 1,200); the lesson's own exercise remains the reference.
**Status**: waiting for audit

---
## 2026-12-17 · ISO/UNDP 53001 (i53): 6 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i53.js` with 6 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i53`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the i53 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course i53, slide number in the deck):
- i53m1l1 slide 5: a wall of eleven goal tiles beside an empty evidence folder (case: logos without evidence)
- i53m1l2 slide 4: value chain: steel and paint, Cordova, truck makers, end of life
- i53m1l4 slide 4: trade-off: air-dry washer saves water, uses 30 % more electricity
- i53m2l2 slide 3: input, output, outcome, impact as four steps (120,000 spent, 40 trained, 31 hired)
- i53m2l4 slide 4: data quality: water per part measured vs steel emissions estimated
- i53m2l5 slide 3: key figure −18 % water per part at Monterrey since 2024
- i53m3l2 slide 3: 53001 manages, GRI or ESRS disclose, assurance checks
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i53`: 0 problem(s). `check-fit i53`: 0 problems in EN and FR (13 decks). `test-lessons i53`: OK (13 lessons, 38 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Facts reused from the i53 course. The goal tiles are plain squares on purpose: no UN SDG icons are reproduced.
**Status**: waiting for audit

---
## 2026-12-17 · ISO 50001 (i50): 6 engravings and 2 key-figure screens

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i50.js` with 6 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i50`, plus 2 key-figure screens. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the i50 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course i50, slide number in the deck):
- i50m1l1 slide 4: energy streams from the site meters: ovens 41 %, air 22 %, motors 18 %, lighting 12 %
- i50m1l3 slide 4: Pareto of energy uses with the cumulative line crossing 80 %
- i50m1l4 slide 4: regression of cooling kWh on degree days, this month below the baseline model
- i50m4l2 slide 5: weekend air leak noticed by the security guard
- i50m2l2 slide 4: key figure 46,000 saved over ten years by the variable-speed compressor
- i50m3l1 slide 5: M&V: adjusted baseline vs actual, the gap is the verified saving
- i50m3l1b slide 4: correction (oven idling, put on standby) vs corrective action (automatic standby)
- i50m3l1c slide 4: key figure −10 % plant EnPI, 3.20 to 2.88 kWh per normalized part
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i50`: 0 problem(s). `check-fit i50`: 0 problems in EN and FR (15 decks). `test-lessons i50`: OK (14 lessons, 45 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Facts reused from the i50 course. My arithmetic: compressor ten-year totals 262,000 vs 216,000 (variable-speed energy 160,000 kWh × 0.11 × 10 = 176,000) and EnPI 2.88 / 3.20 = −10 %. The 7 % "other" energy use is not drawn in the flow picture.
**Status**: waiting for audit

---
## 2026-12-17 · ISO 45001 (i45): 6 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i45.js` with 6 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i45`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the i45 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course i45, slide number in the deck):
- i45m4l1 slide 3: zero-injury board and bonus, while an injury is kept quiet under the bench
- i45m4l1 slide 5: key figure 80 % near-miss actions closed within 30 days (112 of 140, target 90 %)
- i45m2l1 slide 5: contractor control: permit to work and lockout padlock
- i45m2l2 slide 3: lagging (footprints, after harm) vs leading (lantern, before harm) indicators
- i45m2l4 slide 3: three rings: bought on price, guard removed, crushed finger
- i45m3l1 slide 4: press 4 with the light curtain taped over, a hand in the die area
- i45m5l3 slide 3: heat controls: insulated furnace, extraction, shaded dock with WBGT
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i45`: 0 problem(s). `check-fit i45`: 0 problems in EN and FR (21 decks). `test-lessons i45`: OK (21 lessons, 68 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Facts reused from the i45 course. 80 % is 112 / 140 from the course's indicator chart; the 14-action gap to the 90 % target is my arithmetic (126 − 112).
**Status**: waiting for audit

---
## 2026-12-17 · ISO 37001 and ISO 37301 (i37): 6 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i37.js` with 6 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i37`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the i37 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course i37, slide number in the deck):
- i37m1l1 slide 5: border customs booth: facilitation fee offered through the window, refused
- i37m1l3 slide 4: organization chart: compliance function with direct access to the board
- i37m2l1 slide 6: gift with value limit and the gifts register
- i37m2l2 slide 4: unsigned report and a shield: reporter protected
- i37m2l3 slide 4: separation of duties: order, approve, pay at three desks
- i37m2l4 slide 5: key figure 39 / 46 high-risk business associates with due diligence completed
- i37m3l1c slide 3: sealed scrap-tender bids, one tied to the buyer: undeclared conflict of interest
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i37`: 0 problem(s). `check-fit i37`: 0 problems in EN and FR (14 decks). `test-lessons i37`: OK (14 lessons, 45 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Facts reused from the i37 course. The scrap-tender drawing shows an undeclared tie without naming its nature, which the course leaves to the lesson.
**Status**: waiting for audit

---
## 2026-12-17 · ISO 31000 (i31): 7 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i31.js` with 7 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i31`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the i31 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course i31, slide number in the deck):
- i31m1l1 slide 3: risk as the effect of uncertainty on an objective: arrow pushed off target, upside or downside
- i31m1l4 slide 4: risk appetite per objective: worker safety dial near zero, new markets higher
- i31m2l1 slide 5: bow-tie for the mill outage: causes, preventive and recovery barriers, consequences
- i31m2l3 slide 5: workshop bias: loudest voice vs scores written alone first
- i31m2l4 slide 3: key figure 66 k expected loss per year from steel supply (30 + 36)
- i31m3l1 slide 3: physical climate risks: heat over 42 °C, water rationing, flooded highway
- i31m3l1b slide 4: three registers (quality, environment, safety) merged into one against objectives
- i31m3l1c slide 5: three lines model under the governing body
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i31`: 0 problem(s). `check-fit i31`: 0 problems in EN and FR (14 decks). `test-lessons i31`: OK (13 lessons, 41 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Facts reused from the i31 course. The 66 k key figure adds the two scenario expected losses shown on the course's own bar chart (30 + 36).
**Status**: waiting for audit

---
## 2026-12-17 · ISO 28000 (i28): 7 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i28.js` with 7 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i28`, plus 1 key-figure screen. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the i28 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course i28, slide number in the deck):
- i28m1l1 slide 3: safety (unintended harm) vs security (intended harm)
- i28m1l3 slide 3: the chain from steel mill through plant and highway to Laredo
- i28m2l1 slide 6: trailer roof drilled and riveted back over a hidden package, seal intact
- i28m2l3 slide 3: bolt seal on the doors, VVTT: view, verify, tug, twist and turn
- i28m2l5 slide 3: shipment schedule (when, what, where) kept need-to-know
- i28m3l1 slide 4: geofence corridor on a map, truck off route at 2 a.m.
- i28m3l1b slide 4: key figure 55 min to inform the customer against a 30-minute target
- i28m3l2 slide 4: night audit: one loader alone, camera monitor off
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i28`: 0 problem(s). `check-fit i28`: 0 problems in EN and FR (14 decks). `test-lessons i28`: OK (14 lessons, 43 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Facts reused from the i28 course (seal case, exercise times, VVTT). The seal number shown in the drawing (448 217) is illustrative. Not re-checked against outside sources.
**Status**: waiting for audit

---
## 2026-12-17 · Brahim (Claude session) · tab bar still under phone toolbar: page no longer scrolls (test only)
- What: the 100svh fix did not work on Brahim's phone. Now the page itself never scrolls in the new look; the app area scrolls inside it (same condition as the Garden, where the bar was already correct). Removed the earlier lift code.
- Where: test version, new look, My courses / Explore / Profile / course path, scroll up and down, change screens.
- Tested: desktop browser 411x700: page height equals screen height on every tab, content scrolls inside, bar bottom 12px from edge; contrast, lessons and fit checks pass. Phone toolbar still not reproducible here: needs Brahim's check.
- Status: waiting for review.

## 2026-12-17 · Brahim (Claude session) · tab bar hidden under phone toolbar (test only)
- What: on Brahim's phone (Chrome with a bottom toolbar) the tab bar slid under the toolbar on every page except the Garden, because those pages scroll. Bars are now anchored to the small viewport (100svh) instead of the bottom edge.
- Where: test version, new look, any screen reached from the Garden, on a phone.
- Tested: desktop browser at 411x700: bars end 12px and 98px above the bottom, as before. The phone fault cannot be reproduced here: untested on the real device.
- Status: waiting for review.

## 2026-12-17 · Brahim (Claude session) · tab bar pushed off screen on phone (test only)
- What: on Brahim's phone the bottom tab bar sat below the visible screen on My courses. Added a correction that lifts the tab bar and the next-lesson card by the hidden height.
- Where: test version, new look, My courses on a phone.
- Tested: desktop browser at 411x650 (no change, lift is 0). The phone fault could not be reproduced here, so this is untested on the real device.
- Status: waiting for review.

## 2026-12-17 · Brahim (Claude session) · preview features brought into the app (test only)
- What: garden fits one screen (scene shrinks to fit, orchard from 2 finished courses), glass "next lesson" card, zoom from garden into a course, shake + buzz on locked stones, sticky glass course header with progress, plant on the path grows with progress, glass/glow lesson answers with shake on wrong, fade when switching day/night.
- Where: test version, new look: Garden, tap a plant, tap a locked stone, open a lesson.
- Tested: 411x650, 411x760, 360x640, day/night, EN/FR, no page errors, contrast 0 problems, c1 lessons and c1/gw fit OK, leaf flight still works. Not tried on a real phone.
- Uncertain: with an orchard plus several in-progress courses on a very short phone the garden still scrolls a little.
- Status: waiting for review.

## 2026-12-17 · Brahim (Claude session) · garden orchard for finished courses (test only)
- What: with 3 or more finished courses, they gather into one "Your orchard" (a small fruit tree each, up to 15); tap opens My courses. In-progress courses stay as plants.
- Where: test version, new look, Garden (needs 3+ completed courses).
- Tested: simulated 14 completed at 411x760 day EN and 360x640 night FR, no errors, tap opens My courses, garden height 2522 to 1020. Contrast 0 problems. Not tried on a real phone.
- Status: waiting for review.

## 2026-12-17 · Brahim (Claude session) · forest path, leaf flight, My courses, garden fix (test only)
- What: new-look course path is now a walk through the woods (as in the approved preview); leaves fly to the counter after a lesson; My courses in the new style; "Plant a course" no longer floats in the sky (one free plot, always on grass).
- Where: test version, new look: a course, then finish a lesson; My courses; Garden.
- Tested: browser at 411x760 day EN and 360x640 night FR, no page errors; leaf counter climbs 200 to 220; contrast 0 problems; c1 lessons and c1/gw fit OK. Not tried on a real phone.
- Open: the garden gets very long with many finished courses (about four screens with 15). Options to be shown to Brahim.
- Status: waiting for review.

## 2026-12-17: Path garden, lesson names on the course path, course drawings back

- Author: Claude (Brahim's session)
- What: in the switchable layer only. Garden is now one meadow growing upward along a path, with the daily card on a pole (mockup A). Each stone on the course path has its lesson name beside it. Explore shows each course's own drawing instead of the same pot; the course drawing is back on top of the course page.
- Why: Brahim chose A, asked for lesson names, and found the Explore icons repetitive.
- Where to look: test version, Garden, any course, Explore.
- How tested: phone size 411x760 and 360x640, day and night, EN and FR; lesson test c1, contrast, fit, case order. Not tried on a real phone.
- Uncertain: long course names are shortened with "…" under garden plants.
- Status: waiting for review

## 2026-12-17: New look for Explore, Profile and Badges (test version)

- Author: Claude (Brahim's session)
- What: in the switchable layer only. Explore shows six theme tiles, a suggestion list and search. Profile shows name, stats, badges, collection and a "Settings and account" page. Badges go from 4 to 8, all worked out from saved progress (nothing new stored).
- Why: Brahim chose Explore A, Profile A and Badges A from mockups.
- Where to look: test version, Explore and Profile tabs.
- How tested: phone size 411x760 and 360x640, day and night, EN and FR; lesson tests c1 and gw, contrast, fit, case order; classic look still switches back. Account deletion screens opened with a fake signed-in email, not a real account. Not tried on a real phone.
- Uncertain: the "coming soon" curriculum list is not shown in the new Explore. The new garden with the card pole is still a mockup awaiting Brahim's choice.
- Status: waiting for review

## 2026-12-17: New app look (switchable layer), first version

Author: Brahim (Claude session)
Commit(s): 1c3ab0b
What changed: New shell in `ui2.js` + `ui2.css`: flat full-screen garden home, lesson path climbing bottom to top, floating tab bar, gold glass buttons, new logo lockup, streak and leaf chips, screen transitions. On by default on the test version and local files, OFF by default on live, so publishing it changes nothing for learners until they switch or the default is changed. Profile > Design switches New / Classic. `tools/test-lessons.js` now runs on the classic course page.
Why: Brahim asked for a more app-like, high-end look, approved from mockups on 17 Dec, with a full way back.
Where to look: Garden; tap a plant; tap a stone; "Course details"; Profile > Design and Language.
Tested: test-lessons c1 gw OK; check-contrast 0 problems on 26 screens; check-fit c1 gw 0; check-case-order 0; screenshots at 411x760 and 360x640, night and day, EN and FR; tap-through of garden, path, sheet, lesson start, plots, card of the day; classic screen looked at with the switch.
Uncertain / limits: not tried on a real phone (blur may stutter on old Android). test-lessons does not exercise the new path. Lesson, quiz, Explore, My courses and Profile screens only got the new buttons, header and tab bar. New badges not built. Restore points: branches `backup/live-2026-12-17` and `backup/test-2026-12-17`.
Status: waiting for review

---

## 2026-12-17 · i0 merged; one branch and pull request per course for contributors

**Author**: Brahim (Claude session)
**What changed**: PR #5 (Sicypher, i0 drawings) audited and merged into staging on Brahim's word ("Merge", 17 Dec): checks rerun (check-content 0 on 57 courses, test-lessons i0 OK, case order 0, check-fit 0 EN and FR on 13 decks), all 8 slides looked at in EN day and FR night. Note for later: in the "one trunk, two crowns" drawing the ISO labels cross the crown outlines. Docs: contributors now use one branch per course or task (`work/<first-name>-<task>`) with its own pull request, start each from staging, and push the day they finish. `CLAUDE.md`, `WORKFLOW.md`, `ONBOARDING.md`, `AUDIT.md`, `PENDING.md` (1a) updated.
**Why**: with a single branch, Sicypher could not send the next 8 finished courses without mixing them into the open i0 request; they were kept only on his computer.
**Tested**: nothing to test for the docs; i0 checks as above.

---

## 2026-12-17 · ISO 26000 and ISO 20400 (i26): 6 engravings and 2 key-figure screens

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i26.js` with 6 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i26`, plus 2 key-figure screens. One line added to `index.html` to load it (shared file: that line only). `docs/COURSES.md` regenerated. No lesson text, exercise or exam changed. Figures come from the i26 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a (ISO-track drawings, READY for Sicypher 16 Dec 2026; pilot i14 audited and merged 16 Dec). Labels inside drawings: three words at most, 8.5 px or more (audit note on PR #4).
**Where to look** (course i26, slide number in the deck):
- i26m1l1 slide 4: an "ISO 26000 certificate" struck through, with a price tag (guidance, not certifiable)
- i26m1l2 slide 4: sphere of influence: rings around the plant, suppliers and wider society
- i26m1l4 slide 3: meaningful engagement (workers heard off site) vs cosmetic (email to managers)
- i26m2l1 slide 4: 820 suppliers through a risk × spend funnel, a few priorities
- i26m2l2 slide 5: key figure 5.20 vs 5.15 per kg, total cost of solvent vs powder paint
- i26m2l4 slide 3: tender weights 50 / 30 / 20 on a balance, set before bids
- i26m3l1 slide 4: key figure 90 × 3,500 pesos recruitment fees repaid
- i26m3l2 slide 4: four tools: ISO 26000 find, ISO 20400 buy, systems manage, GRI/ESRS report
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i26`: 0 problem(s). `check-fit i26`: 0 problems in EN and FR (14 decks). `test-lessons i26`: OK (14 lessons, 43 steps). `check-case-order`: 0 problem(s). `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: Figures are from the i26 course (paint costs, 90 workers × about 3,500 pesos; the 315,000 total is my multiplication, written as "some"). Not re-checked against outside sources.
**Status**: waiting for audit

---

## 2026-12-16 · Management Systems Foundations (i0): 7 engravings and 1 key-figure screen

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: the commit that adds this entry
**What changed**: new file `courses/art-i0.js` with 7 engraved drawings in the ISO 9001 style, placed with `ACAD_ART_PLACE.i0`, plus 1 key-figure screen. One line added to `index.html` to load it, after `art-i14.js` (shared file: that line only). `docs/PENDING.md` item 1a status updated; `docs/COURSES.md` regenerated (i0 shows 8). No lesson text, exercise or exam changed. Figures come from the i0 course itself (Cordova case).
**Why**: `docs/PENDING.md` item 1a, second course after i14. Applies the note from the audit of PR #4: labels inside the drawings are three words at most and 8.5 px or more.
**Where to look** (course i0, slide number in the deck):
- i0m1l1 slide 5: three gears (policy, processes, people) turning toward the objectives
- i0m1l3 slide 2: ISO, accreditation body, certification body, Cordova
- i0m2l1 slide 4: the Harmonized Structure as seven columns, clauses 4 to 10, with 9001, 14001, 45001 flags
- i0m2l2 slide 2: documents kept current (maintain) vs records kept unchanged (retain)
- i0m2l3 slide 3: key figure 120 → 60 PPM, Cordova's measurable objective
- i0m3l1 slide 2: evidence: pump part, caliper, signed record
- i0m3l2 slide 2: three seals for major, minor, opportunity for improvement
- i0m4l1 slide 4: one tree, two crowns: ISO 9001 and ISO 14001 on one shared core
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night. `check-content i0`: 0 problems. `check-fit i0`: 0 problems in EN and FR (13 decks). `test-lessons i0`: OK (12 lessons, 41 steps). `check-case-order`: 0 problems. `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: the slide texts state ISO's role and accreditation in the course's own words; I did not re-check them against outside sources. "One missed calibration is minor; no calibration process at all is major" is an example consistent with the grading slide, not a quote from a certification body's rules.
**Status**: waiting for audit

---

## 2026-12-16 · ISO 14001 (i14): 8 engravings and 2 key-figure screens

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: ee4f51f (drawings), and the commit that adds this entry
**What changed**: new file `courses/art-i14.js` with 8 engraved drawings in the ISO 9001 style (`art-i9.js`), placed with `ACAD_ART_PLACE.i14`, plus 2 key-figure screens. One line added to `index.html` to load it, right after `art-i9.js` (shared file: that line only). `docs/PENDING.md`: item 1a set to IN PROGRESS (Sicypher), i14 first. No lesson text, exercise or exam changed. All figures and facts on the new slides come from the i14 course itself (Cordova Components case); no new outside facts.
**Why**: `docs/PENDING.md` item 1a, READY for Sicypher on 16 Dec 2026 (Brahim in chat: "ISO track first, style approved, match it"). i14 first, its pull request alone, audited before the other nine.
**Where to look** (course i14, slide shown when you swipe the deck):
- i14m1l2 slide 5: site plan with the scope boundary around every building, paint line included
- i14m2l1 slide 2: aspect (solvent use) and impact (smog over the city)
- i14m2l3 slide 4: city water tank running low, washing line, risk 16 / 25
- i14m2l4 slide 5: key figure 80 L of water per part (2025 baseline)
- i14m3l1 slide 2: hierarchy of controls as four stone blocks
- i14m3l2 slide 5: waste drums, licensed carrier, final site unchecked
- i14m3l3 slide 5: 1,000-litre container in its bund, storm drain beside it
- i14m4l1 slide 2: key figure −34 % solvent purchased, year one
- i14m6l1 slide 4: treatment tank, pH probe, discharge stopped (correction vs corrective action)
- i14m7l2 slide 4: certification cycle, five standing stones, certificate valid 3 years
**Tested**: headless Chrome 411 x 760, every new slide in EN and FR, day and night, looked at each screenshot. `check-content i14`: 0 problems. `check-fit i14`: 0 problems in EN and FR (21 decks). `test-lessons i14`: OK (20 lessons, 84 steps). `check-case-order`: 0 problems. `check-contrast` not run: no colour or control changed.
**Uncertain / limits**: the course uses "ISO 14001:2026, published 15 April 2026"; I did not re-check that date, only reused the course's own facts. Drawing quality is matched to `art-i9.js`; Brahim to judge whether the control blocks and the standing stones read at first glance.
**Status**: waiting for audit

---

## 2026-12-16 · To-do list: ISO-track drawings assigned to Sicypher

**Author**: Brahim (Claude session)
**What changed**: docs only. `docs/PENDING.md`: new item 1a, READY for Sicypher: drawings for the 10 ISO-track courses that have none (i0, i14, i26, i28, i31, i37, i45, i50, i53, ic), matching the ISO 9001 style, i14 first and audited before the rest. Item 1 no longer waits for the c1 pilot: Brahim approved the engraved drawing style on 16 Dec.
**Why**: Sicypher asked for a READY item and the style decision; Brahim answered in chat on 16 Dec: "ISO track, 10 courses" and "Approved, match it".
**Tested**: nothing to test; no change to the app.

---

## 2026-12-15 · Fix: garden sometimes empty on the home screen

**Author**: Brahim (Claude session)
**What changed**: `garden.js` (v=9): once loaded, if the home screen's garden area is empty, the screen is drawn again. One line, plus the version bump in `index.html`.
**Why**: Brahim's phone (test version, app opened from Messenger) showed the home screen with no garden. Cause: the home screen is drawn by the main script before `garden.js` has loaded; when no later redraw happens (for example sign-in already done, letter closed), the garden area stays empty. Reproduced in headless Chrome on a normal open (garden area empty), fixed by this change. The same problem exists on the live app.
**Where to look**: staging, Garden tab, right after opening the app.
**Tested**: headless Chrome 411 x 760: garden drawn on first open, with and without the tester letter, 1 and 4 plants; test-lessons c1, i9 OK.
**Uncertain**: the round photo on Brahim's screenshot was a Messenger chat bubble, not the app.

---

## 2026-12-14 · Sober dialogue transcript extended to 27 courses (corrected after audit)

**Author**: Sicypher (contributor, Claude session)
**Commit(s)**: c3123a4 (format), 61d7b89 (log), 51f5cf5 (audit fixes), and the commit that records this update
**What changed**: the transcript format of ISO 9001 (names and job titles above each line, the learner speaking under a professional title instead of "You") is switched on for 27 more courses, 95 scenes in all, by adding them to `SOBER` and `SOBER_ROLE` in `index.html`. Scene texts are unchanged.
- **10 ISO-track courses, 43 scenes.** This part was missing from the first version of this entry; the audit caught it. Learner titles: i0 Management systems coordinator / Coordinateur systèmes de management; i14 Environmental consultant / Consultant environnement; i26 Sustainability consultant / Consultant développement durable; i28 Security management consultant / Consultant management de la sécurité; i31 Risk consultant / Consultant gestion des risques; i37 Compliance consultant / Consultant conformité; i45 Health and safety consultant / Consultant santé et sécurité au travail; i50 Energy consultant / Consultant énergie; i53 SDG management consultant / Consultant management des ODD; ic Carbon consultant / Consultant carbone.
- **17 other courses, 52 scenes.** issb Sustainability reporting lead / Responsable du reporting de durabilité; sasb Sustainability disclosure lead / Responsable des informations de durabilité (French changed after the audit: "publication extra-financière" is the outdated term); cdp CDP response lead / Responsable de la réponse CDP; aa1000 Stakeholder engagement manager / Responsable du dialogue avec les parties prenantes; sa8000 Social compliance manager / Responsable conformité sociale; g4 Sustainability reporting manager / Responsable du reporting de durabilité; ghg Carbon analyst / Analyste carbone; e1 Climate engineer / Ingénieur climat; e2 Renewable energy analyst / Analyste énergies renouvelables; e3 Power systems engineer / Ingénieur systèmes électriques; e4 Decarbonisation engineer / Ingénieur décarbonation; e5 Carbon capture engineer / Ingénieur captage du carbone; ai1 AI adoption lead / Responsable du déploiement de l’IA; ai2 AI project lead / Chef de projet IA; ai3 Automation consultant / Consultant en automatisation; ai4 Technical reviewer / Référent technique; ai5 Communications consultant / Consultant en communication.
**Why**: `docs/PENDING.md`, priority 4. The work was started before Brahim had approved the ISO 9001 format (he confirmed on 14 Dec he had not). After the audit, Brahim approved it with corrections on 14 Dec: "Adjust then and correct what should be corrected".
**Where to look**: any "Situation" slide in the 27 courses, for example issb, lesson issbm1l1, slides 5 and 6 ("Kick-off with the CFO"); ai4, lesson ai4m1l1, slides 2 and 3.
**Tested**: by this session, on all 27 courses: test-lessons all OK; check-content 0 problems on all 57 courses; check-case-order 0 problems; check-fit 0 problems at 411 x 760 in EN and FR (228 decks for the 17 non-ISO courses, 169 for the 10 ISO courses plus sasb after its French fix). The first version of this entry tested only the 17 non-ISO courses; the ISO tests were added after the audit. Looked at on screen at 411 x 760: one scene per course (the first with a learner line) for all 27 courses, in EN and FR, day and night (108 screens): transcript format, learner job title and no overflow in every one; 4 to 6 screens per set were caught mid-reveal (line fading in), which is the normal animation. Not looked at: the other scenes of each course (95 in all). check-contrast not run: no colour or control changed.
**Uncertain / limits**: all 27 titles are proposals for Brahim. In several ISO courses the learner says "our system", "our dock", "our gate" (i0, i28, ic, i50), which reads as an employee, while the title says "consultant"; Brahim may prefer in-house titles there. PENDING's estimate of "21 courses, about 81 scenes" does not match the 27 courses and 95 scenes found. g4, e3 and e4 each have a scene with no learner line, so no title shows there. The generic author email flagged by the audit is fixed: the commits were rewritten under Sicypher's own GitHub address, so their hashes changed.
**Audit corrections (Brahim's session, 14 Dec)**: the learner in every ISO-track course works for Cordova Components ("our system", "our dock"; each case says "You set Cordova's…"), so the "consultant" titles were replaced with in-house titles on 10 courses, and on the i9 pilot for consistency: i9 Quality manager / Responsable qualité; i14 Environmental manager / Responsable environnement; i26 Sustainability manager / Responsable développement durable; i28 Supply chain security manager / Responsable sûreté de la chaîne logistique; i31 Risk manager / Responsable des risques; i37 Compliance manager / Responsable conformité; i45 Health and safety manager / Responsable santé et sécurité au travail; i50 Energy manager / Responsable énergie; i53 Sustainable development manager / Responsable du développement durable et des ODD; ic Carbon manager / Responsable carbone. i0 (Management systems coordinator) and the 17 non-ISO titles kept. Branch brought up to date with staging. Checks rerun after the corrections (see the audit entry).
**Status**: audited and corrected; pull request 2 waiting for Brahim's merge

---

## 2026-12-14 · Rules tightened after the dialogue work was built without approval

**Author**: Brahim (Claude session)
**What changed**: docs only. `docs/PENDING.md` now gives every item a status (READY, WAITING FOR BRAHIM, IN PROGRESS, DONE) and only READY items may be built; section 1 renamed "Published on 14 December 2026, formats still to be approved"; the sober-dialogue item marked WAITING FOR BRAHIM, with the work on `work/sicypher` kept there. `docs/ONBOARDING.md`: the contributor takes only items READY for their name, says where the go came from, must open the pull request (with a fallback command) and commit with their own email. `docs/AUDIT.md`: audit checks the item was READY before the work started. `CLAUDE.md` rule 6: validation is recorded in PENDING; being live is not validation.
**Why**: the first contributor change (sober dialogue on 28 courses, `work/sicypher`) was built from an item that said "only after the i9 format is approved", which Brahim had not approved. The docs gave no way to tell an approved item from an unapproved one, and the 14 Dec release of the i9 pilot could be read as approval. Its log entry also claimed "Brahim's assignment", covered 17 of the 28 courses changed, and no pull request was opened.
**Tested**: nothing to test; no change to the app.

---

## 2026-12-14 · Tester welcome letter and tester questionnaire

**Author**: Brahim (Claude session)
**What changed**: new `tester.js`. (1) A one-time welcome letter, "Welcome, dear tester", shown to every signed-in user after the intro: thanks, the aim of Ankaa Academy, a pointer to the questionnaire, two buttons. Navy and gold, engraved double frame, short gold sparkle on opening (off with reduced motion), fits 411 x 760 without scrolling. (2) Profile now opens with a "Tester questionnaire" card (status: not started / in progress n of 13 / sent). (3) The questionnaire screen: 13 questions agreed with Brahim (choices, 1–5 and 0–10 scales, text boxes), missing required answers outlined in red, answers kept on the device while typing, sent to Supabase. `auth.js` gained `ACAD_AUTH.sendFeedback` (v=9). `admin.html` gained a "Tester feedback" section: number of testers, averages, net promoter score, answer counts, a full table and a CSV download. New `tester-feedback.sql` (table `tester_feedback`, each learner sends and reads only their own answers; admins read all).
**Why**: testers have started on the live app; Brahim asked for a welcome screen and a feedback questionnaire in the account section.
**Where to look**: staging. The letter appears once after sign-in; to see it again: Profile > test area is not wired for it, so clear the site data or run `localStorage.removeItem('ankaaAcad_testerWelV')`. Profile > Tester questionnaire.
**Tested**: headless Chrome 411 x 760, EN night and FR day, letter at 640, 760, 900 px high; questionnaire filled, missing-answer outline, send without sign-in (message shown, answers kept). test-lessons c1, issb OK; check-contrast 0 problems. Sending to Supabase not tested: the table does not exist until Brahim runs `tester-feedback.sql`.
**Uncertain**: French title uses "cher testeur" (generic masculine); on phones shorter than about 700 px the letter scrolls inside its card. To end the programme later, set `ON=false` in `tester.js`.
**Status**: waiting for Brahim's review; he asked for it to go live (testers are on the live app).

---

## 2026-12-14 · To-do list: badges, specialisations page, domains page

**Author**: Brahim (Claude session)
**What changed**: docs only. New section 2a in `docs/PENDING.md` with Brahim's three requests: a full badge system with a short celebration animation and anti-annoyance rules, a Badges subsection in Account, a specialisations page reachable from Account, and a domains page in the introduction. Nothing built.
**Why**: Brahim asked to record these on the to-do list without starting them.
**Where to look**: `docs/PENDING.md`, section 2a.
**Tested**: nothing to test; no change to the app.
**Uncertain**: the badge list and tiers are a draft for Brahim to cut or extend.

---

## 2026-12-14 · Team setup: onboarding, audit and catalogue status

**Author**: Brahim (Claude session)
**What changed**: docs only, no change to the app. `CLAUDE.md` now describes two people (Brahim and a contributor) and their branches. New `docs/ONBOARDING.md` (start-here page and routine for the contributor), `docs/AUDIT.md` (how Brahim's session audits a contributor's pull request), `.github/pull_request_template.md` (checklist), `tools/course-status.js` and the generated `docs/COURSES.md` (57 courses, 815 lessons, exam size and engravings per course). `WORKFLOW.md`, the review-log template (Author field) and `PENDING.md` (claim an item with your name) updated.
**Why**: Brahim is bringing a second person onto the project and wants their Claude sessions to understand the standards, the plan and the routine, and every change logged and audited before it goes live.
**Where to look**: the files above on the `staging` branch.
**Tested**: `node tools/course-status.js` runs and writes the table; nothing in the app changed.
**Uncertain**: to enforce "no direct push to staging" for the contributor, Brahim needs to add a GitHub rule on `staging` (require a pull request, with himself allowed to bypass). The contributor's first name is not known yet; branches are written `work/<first-name>`.

---

## 2026-12-14 · New course: SA8000:2026 in Practice, id `sa8000`

**What changed**: new standalone course `courses/sa8000.js` (4 modules, 11 lessons, 34 steps, 4-question quizzes, 25-question exam). Registered in `index.html` (script tag, VIS2, SPEC, DOMAIN "sus", cover `MOTIF.sa8000` / `CSHADE.sa8000`), certificate in `courses/certs.js`.
**Why**: last of the five reporting-standards courses, Alvorada Foods case (Campinas factory certification).
**Facts checked (Dec 2026)**: SA8000:2026 published 1 Jan 2026 replacing 2014; M1–M10 first, D1–D7 with new D7 Privacy; D4 merges hours and pay, D4.13 alternative employment models; scope through business relationships, UNGP cause/contribute/linked; transition dates 31 Dec 2026, 1 Jan 2027, 31 May 2029; SAAS accreditation.
**Where to look**: staging, Catalogue, "SA8000:2026 in Practice".
**Tested**: check-content 0 (all 57 courses); test-lessons 11 / 34 OK; check-case-order 0; check-fit EN 0 and FR 0 at 411×760; screenshots and the five new covers checked by eye.
**Uncertain**: the course avoids exact hour limits and clause numbers for forced labour, which the public summary of the 2026 edition does not state; wage figures are labelled illustrative. No engravings yet for any of the five new courses.

---

## 2026-12-14 · New course: AA1000 in Practice, id `aa1000`

**What changed**: new standalone course `courses/aa1000.js` (4 modules, 11 lessons, 34 steps, 4-question quizzes, 25-question exam). Registered in `index.html` (script tag, VIS2, SPEC, DOMAIN "sus", cover `MOTIF.aa1000` / `CSHADE.aa1000`), certificate in `courses/certs.js`.
**Why**: fourth of the five reporting-standards courses (principles, stakeholder engagement, assurance), Alvorada Foods case (cocoa, child labour).
**Facts checked (Dec 2026)**: AA1000AP 2018 four principles; AA1000AS v3 (2020) unchanged with updated application guidance; Type 1/Type 2, moderate/high; licensed providers; AA1000SES v2 (2015) in use, v3 consulted June 2026 with launch planned Q4 2026; SES identification attributes.
**Where to look**: staging, Catalogue, "AA1000 in Practice".
**Tested**: check-content 0 (all 56 courses); test-lessons 11 / 34 OK; check-case-order 0; check-fit EN 0 and FR 0 at 411×760.
**Uncertain**: if AA1000SES v3 is published before go-live, lesson aam1l1 and exam question 7 need a one-line update. The certificate says it is not an AccountAbility certification. No engravings yet.

---

## 2026-12-14 · New course: CDP Disclosure in Practice, id `cdp`

**What changed**: new standalone course `courses/cdp.js` (4 modules, 11 lessons, 33 steps, 4-question quizzes, 25-question exam). Registered in `index.html` (script tag, VIS2, SPEC, DOMAIN "sus", cover `MOTIF.cdp` / `CSHADE.cdp`), certificate in `courses/certs.js`.
**Why**: third of the five reporting-standards courses, Alvorada Foods case.
**Facts checked (Dec 2026)**: integrated questionnaire since 2024; 2026 cycle June–October, adaptation/resilience questions, revised plastics, first ocean datapoints, no new essential criteria, scoring on climate/forests/water; levels D- to A; F for non-response; alignment with IFRS S2; June 2026 split into CDP (Permira-backed) and CDP Foundation (shareholder); earlier, shorter 2027 cycle signalled.
**Where to look**: staging, Catalogue, "CDP Disclosure in Practice".
**Tested**: check-content 0 (all 55 courses); test-lessons 11 / 33 OK; check-case-order 0; check-fit EN 0 and FR 0 at 411×760; screenshots checked.
**Uncertain**: essential criteria are described as "typical examples" (verification, target, public transition plan, board oversight); CDP changes the exact list each cycle. No engravings yet.

---

## 2026-12-14 · New course: SASB Standards in Practice, id `sasb`

**What changed**: new standalone course `courses/sasb.js` (4 modules, 11 lessons, 34 steps, 4-question quizzes, 25-question exam). Registered in `index.html` (script tag, VIS2, SPEC, DOMAIN "sus", cover `MOTIF.sasb` / `CSHADE.sasb`), certificate in `courses/certs.js`. Added a `drop` (water) icon to `ICON`.
**Why**: second of the five reporting-standards courses, same case company (Alvorada Foods), lighter depth as agreed.
**Facts checked (Dec 2026)**: 77 industries / 11 SICS sectors; ISSB maintains SASB; S1 "refer to and consider"; 2023 international applicability amendments; July 2025 ED (9 standards incl. Processed Foods) and March 2026 ED (3 standards) still under discussion in Nov 2026, not final. Processed Foods topics follow the current standard.
**Where to look**: staging, Catalogue, "SASB Standards in Practice".
**Tested**: check-content 0 problems (all 54 courses); test-lessons 11 lessons / 34 steps OK; check-case-order 0; check-fit EN 0 and FR 0 at 411×760; French screenshots checked by eye.
**Uncertain**: SASB metric codes are quoted at topic level (e.g. FB-PF-140a.1); the course does not claim exact wording of each metric. No engravings yet.

---

## 2026-12-14 · New course: IFRS S1 and S2 in Practice (ISSB), id `issb`

**What changed**: new standalone course `courses/issb.js` (6 modules, 16 lessons, 50 steps, 4-question quizzes, 30-question exam). Registered in `index.html` (script tag after g4-c, VIS2, SPEC, DOMAIN "sus", cover `MOTIF.issb` / `CSHADE.issb`) and certificate in `courses/certs.js`.
**Why**: Brahim asked for five new reporting-standards courses (ISSB, SASB, CDP, AA1000, SA8000), standalone, ISSB deep, the rest lighter, one shared case company. The case company is fictional: Alvorada Foods (São Paulo-listed food maker). It will run through all five courses.
**Facts checked (Dec 2026)**: S1/S2 June 2023; IOSCO July 2023; TCFD disbanded Oct 2023; S1 materiality and "shall consider SASB"; first-year reliefs; seven cross-industry metric categories; amendments to IFRS S2 of 11 Dec 2025 (category 15, GICS, jurisdictional relief, effective 1 Jan 2027); Brazil CVM 244 (29 May 2026) made reporting voluntary with a three-year minimum once adopted.
**Where to look**: staging, Catalogue, "IFRS S1 and S2 in Practice (ISSB)".
**Tested**: check-content 0 problems; test-lessons 16 lessons / 50 steps OK; check-case-order 0; check-fit EN 0 and FR 0 at 411×760; screenshots of 5 slides checked by eye.
**Uncertain**: the certificate disclaimer says the course is not part of the ISSB Training Partner Programme. Wording to confirm with Brahim. No engravings yet for this course.

---

## 2026-12-14: Storage and grids (e3), Fuels and industry (e4), Capture and removal (e5) brought to the depth of e2
Commit(s): this push
What changed: e3-b.js, e4-b.js, e5-b.js. Each course now has:
- a problem set for each of its three original modules;
- three new modules (e3: batteries in depth, flexibility and adequacy, hydrogen cost/storage/safety; e4: efficiency and heat recovery, ammonia and aluminium, abatement costs and carbon contracts; e5: storage capacity and integrity, nature-based and hybrid removal, accounting/certification/portfolios);
- 18 lessons (from 6), a 4-question quiz per new module, and a final exam of 30 questions (from 20).
Teaching values and sources are in each file header. Prices are labelled as illustrative.
Why: Brahim's priority 3.
Where to look:
- e3: module 4 (LCOS and arbitrage) and module 6 (LCOH).
- e4: module 6 (abatement cost curve, carbon contract).
- e5: module 4 (storage capacity), module 6 (removal accounting and the EU claims ban).
Tested:
- check-content on 52 courses, 0 problems.
- test-lessons e3, e4, e5 OK (18 lessons each).
- check-fit EN and FR on e3, e4, e5, 0 problems (one FR slide shortened).
- Every numeric answer was recomputed by hand while writing.
Uncertain / limits:
- New lessons have no engravings yet.
- Teaching values (LFP cycle life, capacity credits, storage efficiency, removal prices) are typical, not site data.
- CBAM is deliberately not mentioned in e4.
Status: waiting for review

---

## 2026-12-14: Content gaps closed; Climate Science (e1) brought to the depth of e2
Commit(s): this push
What changed: g4 and i45 final exams +6 questions each (36), on the new module 5 lessons. Last single-language drawing label fixed (art-esg.js "Notation" → "Rating" in EN). e1 extension (e1-b.js): a problem set for each of the three existing modules and three new modules (sea level, heat and rain; models, uncertainty and downscaling; scenarios for disclosure and adaptive pathways), 6 to 18 lessons, 4 quiz questions per new module, exam 20 → 30. Figures from IPCC AR6 WGI SPM, IGCC 2025 (sources in the file header).
Why: Brahim asked to close the content gaps, then bring the four short climate and energy courses up to e2.
Where to look: e1 modules 4 to 6 and the three problem sets; g4/i45 final exams (last six questions).
Tested: check-content g4 i45 e1, 0 problems; test-lessons e1 OK (18 lessons, 79 steps); check-fit e1 EN and FR, 0 problems.
Uncertain / limits: no engravings yet for the new e1 lessons. Every calculation was checked by hand, and the exercise answers match those workings.
Status: waiting for review

---

## 2026-12-13: Drawings for Courses 3 and 4, deeper GRI 4 and ISO 45001, mock exam timer, dense slides fixed
Commit(s): this push
What changed:
- Courses 3 and 4: 7 engravings each (art-c3.js, art-c4.js), 2 key-figure screens in Course 4, cover motifs and catalogue titles. All drawing labels are bilingual and use French number formats.
- GRI 4: 5 new lessons and a fifth module (g4-c.js). ISO 45001: 5 new lessons in a fifth module (i45-c.js). Sources are in each file header.
- GRI 5 mock exams: a 90-second-per-question timer (60:00 for 40). It floats on screen while scrolling and marks the paper at zero; unanswered questions count as wrong.
- Dense slides: earlier fit checks ran without the real fonts and did not count slides the app had shrunk to fit, so "0 problems" hid about 100 EN slides (more in FR) shown with smaller text. Fixes:
  - tools/lib.js embeds the real fonts (npm @fontsource packages).
  - check-fit.js reports any slide shrunk below 90 % and runs in FR with LANG_=fr.
  - index.html splits slides over a text budget into numbered parts (SLIDE_BUDGET, splitDense); split bar charts keep one scale.
  - Bar values sit on the label line when they are short figures, and simulator explanations get their own slide.
  - Slides are refitted once web fonts load. On phones the first fit happened before the fonts arrived, which made slides spill out of their card.
  - Six FR labels were shortened in sr, sd, ai1 and c2.
Why: Brahim asked for the drawings, then for the three items in the pending list (GRI 4 and ISO 45001 depth, no mock timer, slides overflowing despite a claimed zero).
Where to look:
- Courses 3 and 4 decks (drawings), and both course pages (covers).
- GRI 4 module 5; ISO 45001 module 5 (heat lesson).
- GRI 5 > Mock exams (timer).
- c2m1l3 (a split slide, now "1/2" and "2/2").
Tested:
- check-fit EN and FR on all 52 courses at 411x760 with real fonts: 0 problems, no slide below 90 %.
- check-content: 0 problems on 52 courses.
- test-lessons OK for g4, i45, c3, c4, sr, sd, ai1, c2, g5. check-case-order: 0.
- Timer tested in EN and FR: countdown, floating pill, timeout marking, retry restart.
Uncertain / limits:
- The g4 and i45 final exams do not yet cover the new modules.
- ISO 45001:2027 details come from certification bodies' summaries of the draft and may change.
- Automatic splitting sometimes leaves a short second part.
- Day mode was not re-screenshotted.
Status: waiting for review

---

## 2026-12-13: Courses 3 and 4 built from Brahim's scripts
Commit(s): this push
What changed: two new courses in the sustainability track. Course 3, Carbon Accounting and Climate Strategy (case NovaCast Industries): 5 modules, 15 lessons, 5 module quizzes, 20-question final exam. Course 4, Social Responsibility and Supply Chain Due Diligence (case Cascade Consumer Group): 5 modules, 16 lessons, 5 quizzes, 20-question exam. Both have certificates in certs.js and sit after Course 2 in the list.
Why: Brahim sent Course3_Complete_Script and Course4_Complete_Script and asked to build them to the house standard and to double-check the quizzes and exams.
Where to look: staging, Explore > Course 3 and Course 4. Good samples: c3m2l3 (scope 2 location vs market), c3m4l1 (SBTi maths), c4m2l3 (LTIFR), c4m5l3 (SROI). Final exams via each course's end screen.
Quiz and exam corrections (each file's header lists sources): C3 — warming 1.44 °C (WMO 2025) not 1.1 °C; R-410A GWP 2,256 (AR6); NovaCast downstream is category 10 not 11; CSRD stays at limited assurance after the 2026 Omnibus; SBTi criteria as of V1.3 plus V2.0 (published June 2026, mandatory 2028); TCFD replaced by IFRS S2; CDP integrated questionnaire; EU ban on offset-based neutrality claims (Sept 2026); NovaCast target year moved 2030 → 2032 (2030 too close to a 2026 submission); exam Q15 marked a correct SBTi criterion as wrong. C4 — ILO now has five fundamental principles and ten instruments (2022); C190 is not fundamental; forced labour 27.6m; UK MSA threshold £36m not $; CSDDD after Omnibus I (EU civil liability regime deleted); McKinsey diversity figures replaced by a caveated statement; module 5 SROI answer in the script was wrong (2.1:1) — correct result with its own data is 0.76:1, now taught as an honest below-1 result; exam Q20 data contradicted the course baseline and was rewritten; script Q21 dropped to keep 20 questions. All multi-select quiz items became single-answer (the quiz format supports one answer).
Tested: check-content on all 52 courses, 0 problems (answer-length rule holds EN and FR); test-lessons c3 (15 lessons, 50 steps) and c4 (16 lessons, 49 steps) OK; check-case-order 0; check-fit 31 decks at 411x760, 0 problems; screenshots EN and FR at 411x760 of course page, a slide and an exercise for each, no page errors.
Uncertain / limits: no custom engravings yet (the course banners use the generic gradient); carbon prices, recycled-aluminium factor, wage ladder and Cascade figures are illustrative and labelled so; SBTi V2.0 details should be re-checked when the SBTi publishes its 2027 guidance. Day mode not screenshotted.
Status: waiting for review

---

## 2026-12-12: Account deletion made deliberate (reviewing session)
Commit(s): this push
What changed: the "Delete my account" button under the account card is gone. Deletion now sits at the very bottom of Profile: "Manage account" → "Delete account…" → a red card that offers the email route (contact@ankaapartners.com) and, to delete at once, asks the learner to type DELETE (SUPPRIMER in French) before "Delete permanently" becomes active. `delete-account.html` no longer has the email-and-password form: it explains the in-app path and the email route only. Privacy notice updated to the new path.
Why: Brahim: deletion must not be one tap away; keep it in the options, keep the email option.
Where to look: Profile, scroll to the bottom (signed in), Manage account.
Tested: at 411x760 in both modes: Manage account → Delete account… → button stays disabled until DELETE is typed (any case), then enabled; error message shown with a stubbed failure. Real deletion still needs account-delete.sql run in Supabase.
Status: on the test version, waiting for Brahim's go to publish

## 2026-12-12: Google Play readiness: account deletion, installable app, offline use (reviewing session)
Commit(s): this push
What changed: (1) Account deletion, required by Google Play: Profile now has "Delete my account" under the account card; it opens a red confirmation card (Cancel / Delete permanently). It calls `delete_my_account()` (new `account-delete.sql`, security definer, deletes the learner's own progress, history, admin rows and auth user, logs only the date), then clears the device and lands on `delete-account.html?done=1`. If the call fails, the card says to write to contact@ankaapartners.com. New public page `delete-account.html` (EN/FR) for the Play listing: what is deleted, the in-app path, deletion with email + password on the page, or by email within 30 days; linked from privacy.html. (2) Installable app: `manifest.webmanifest`, theme colour, icons 192/512/maskable and an Apple touch icon made from the Ankaa emblem. (3) Offline use: `sw.js` (pages network-first with cached fallback; scripts, drawings, fonts and icons cached and refreshed in the background; Supabase never cached; the live worker ignores /staging/ and admin.html), registered on https only. (4) Links inside cards now use gold (dark) or dark gold (light) instead of default blue, which failed contrast in dark mode.
Why: Brahim asked to build what the app still lacked for Google Play.
Where to look: Profile → Delete my account (do not confirm on a real account); delete-account.html; on Android Chrome, the menu should offer "Install app".
Tested: delete flow rendered at 411x760 in both modes with a stubbed deletion (confirm card, busy state, error message); public page rendered in EN and in the FR "done" state; manifest parses; sw.js and auth.js pass a syntax check; check-content 0 problems; test-lessons c1 OK.
Uncertain / limits: the real deletion has not run: it needs `account-delete.sql` in Supabase first, then a test with a throwaway account. The offline worker has not been exercised in a browser here (an automatic safety check blocked the local test server I wanted to use); check on the test version: open it once online, then in airplane mode reload and open a lesson. The emblem source is 256 px, so the 512 px icon is upscaled and slightly soft; a larger emblem file would fix it.
Status: on the test version, waiting for Brahim's go to publish

## 2026-12-12: Accessibility pass for the Android store, option A "clear outlines" (reviewing session)
Commit(s): this push
What changed: one CSS block at the end of the main style in `index.html` ("Accessibility pass"), applied to the whole app in dark and light mode. (1) Answer cells, matching and ordering items, drag chips, filter chips, search and text inputs now have a visible border that reaches 3:1 against the background (dark #6A7BA6, light #8F8168); selected, right and wrong states keep their gold, green and red borders. (2) The feedback popup dims the screen behind it, has a solid surface, a red or green top edge, a handle bar and an outlined button, so it reads as a popup in both modes. (3) Small text now reaches 4.5:1 in light mode: muted text darker (#4F5D72), gold labels darker (#8A5A0B), active tab and module labels darker, disabled "Check" text darker. (4) Touch targets are at least 48 x 48: buttons, filter chips, the close, listen and arrow buttons (round buttons keep their look through a transparent ring), the EN/FR switch and the logo link; the ordering arrows now sit side by side. New tool `tools/check-contrast.js` audits 13 screens per mode (tabs, course page, every exercise type, the popup); added to WORKFLOW.md.
Why: feedback that the app might not pass Android's accessibility checks (Google's core app quality: text 4.5:1, graphics 3:1, targets 48 dp); popups looked like a bug in dark mode. Brahim chose option A from three rendered options.
Where to look: Explore (search and filters), any question, answer wrong to see the popup, an ordering exercise; switch dark/light in Profile.
Tested: check-contrast before 222 problems, after 4 known false positives; test-lessons c1 and c8 OK; screenshots at 411x760 in both modes checked by eye.
Uncertain / limits: the audit covers the main screens and course 1 exercise types, not every screen of all 50 courses; the end-of-lesson, certificate and daily-card screens use the same components and were not audited one by one.
Status: on the test version, waiting for Brahim's go to publish

## 2026-12-12: English labels on the ESG Fundamentals drawings; admin dashboard in English (reviewing session)
Commit(s): cfcbc96 plus this push
What changed: (1) `courses/art-esg.js` (v=2): the course 1 drawings (iceberg, temple, cascade, materiality matrix, five risks, coin, roadmap) had French-only labels, so English learners saw "Investisseurs", "Grands clients", "0-12 mois"... Each now has an English and a French version, picked by the app language. A scan of every course file found no other drawing with hard-coded French. (2) `admin.html` is now in English. (3) `CLAUDE.md` and `docs/WORKFLOW.md`: reply to Brahim in English.
Why: Brahim's feedback of 12 Dec.
Where to look: course 1, module 1, lesson 1, "Pressure flows down the chain", in English; admin.html.
Tested: in the app in English the seven labelled drawings resolve to English (checked in the browser); three rendered and checked by eye; admin.html script parses, no French left in visible text; check-content 0 problems; test-lessons c1 OK.
Status: on the test version, waiting for Brahim's go to publish

## 2026-12-11: Every user sees the new intro and tour once (reviewing session)
Commit(s): this push
What changed: `onboard.js` (v=8): the intro is now gated by a version number (`INTRO_V=2`, stored as `introV`) instead of "never welcomed and no progress". Every user, including existing learners, sees the new intro and then the guided tour once; after that it does not come back. For learners who already have progress, finishing the intro saves their chosen fields but does not change the course they are on. To show it to everyone again after a future change, raise `INTRO_V`.
Why: Brahim's request: the intro is a new feature, all users should see it.
Tested: puppeteer at 411x760 as an existing learner (course c7, one lesson done): intro shown, course kept as c7, tour shown, not shown again after reload; no errors.
Status: approved by Brahim, published

## 2026-12-11: Intro without the 3 test questions; field choice is multi-select (reviewing session)
Commit(s): this push
What changed: `onboard.js` (v=7): the three test questions ($174 bn, ISO 9001, AI) are removed from the intro. After the three presentation screens, "Build my path" leads straight to "What would you like to learn?", where the learner can now tick one or more fields (square checkboxes, hint "Choose one or more fields"). The path combines the first course of each chosen field, then the second ones; the title joins the chosen paths. Saved as `ints` (all fields) and `path` (dom = first field, plus `doms`).
Why: Brahim's request of 11 Dec.
Where to look: open the app with a fresh profile (or ?demo=intro on the test version).
Tested: walked through EN and FR at 411x760: two fields selected, path built (c1, ai1, g1, ai), no errors; check-content 0 problems.
Uncertain / limits: none known.
Status: approved by Brahim, published

## 2026-12-11: Answer-length rule brought to zero on all 50 courses (reviewing session)
Commit(s): series "Answer-length rule: …" (courses 1, 2, 5, 6, 7, 8, 9, sd, si, so, sl, sr, ai, gw, sc, ce, co, wa, jt, sp) plus this push
What changed: about 490 quiz, exercise and exam questions rewritten in EN and FR so the correct answer is never more than 1.45x the longest wrong option. Mostly by writing fuller, plausible wrong options (real misconceptions), sometimes by tightening the correct answer; facts unchanged. Also in this push: four icons in the carbon accounting course (shield, briefcase, book, map) did not exist in the app and showed blank; mapped to check, bank, doc, globe.
Why: Brahim's request to fix the 923 flagged answers (count per language).
Where to look: any quiz in the courses above; examples co33 step 1 (FR), c8m2l3 step 1, wa42 step 1; ghg icon slides in ghgm1l1, ghgm5l3.
Tested: check-content on all 50 courses: 0 problems. test-lessons OK on every course. Phone size 411x760: co33 FR, c8m2l3 EN, wa42 FR fit with no scroll.
Uncertain / limits: a handful of correct answers were shortened (e.g. "Art. 8 promotes E/S characteristics; Art. 9 has a sustainable aim" in c9); wording reviewed, but Brahim may prefer the longer phrasing. Not every one of the ~490 screens was opened in a browser.
Status: approved by Brahim, published

## 2026-12-11: ISO 9001 and circular economy drawings redrawn (reviewing session)
Commit(s): (this push)
What changed: nine drawings redrawn in `courses/art-redraw3.js` (loaded after art-i9.js and art-ce.js, same keys): i9 seven principles (temple of seven named columns), i9 process approach (coil feeding a real C-frame stamping press, parts into a crate, people / measurement / documents hanging above; the press no longer reads as a door), i9 management review (board room in perspective, indicators on the wall screen), i9 objectives (three archery targets showing actual against target: 85/50 ppm, 95%/98% on time, 97.5%/97% first pass), i9 receiving dock (lorry at the dock, pallet held at the line, inspector with a clipboard), i9 process audit (footsteps following one part along five stations, the clause list crossed out), ce linear vs circular (road from mine to landfill; loop of repair, reuse, remanufacture, recycling around a product), ce take-back (a crate from factory to home and back), ce waste hierarchy (inverted pyramid of five named courses).
Why: review of 11 Dec found these schematic; Brahim asked the reviewing session to fix them.
Where to look: i9m1l1, i9m2l0, i9m2l1, i9m2l3, i9m3l2, i9m6l1, ce11, ce51, ce44.
Tested: test-lessons i9, ce OK; check-fit 0 in 25 decks; drawings rendered in day and night.
Building session: do not edit these keys in art-i9.js / art-ce.js (they are overridden); use art-redraw*.js as the reference level.
Status: waiting for Brahim's approval

## 2026-12-11: Review of ghg, ce, i9 engravings and of commit 494951c (reviewing session)
Checks rerun: test-lessons ghg, ce, i9 OK; check-fit 0 in 45 decks; check-case-order 0. Nothing has reached `main`: "publié" in the building session's message means the test version only. Keep saying "on the test version" to avoid confusion.
- Commit 494951c redrew g1blocks, g1short and g2box in art-g1.js and art-g2.js, but `courses/art-redraw2.js` (reviewing session, already shown to Brahim) loads later and overrides the same keys, so those edits are not visible. Don't edit these three keys again; if you want to change them, edit art-redraw2.js. (Also: art-g1.js and art-g2.js kept ?v=1, so browsers would not have reloaded them anyway; bump ?v when you edit a loaded file.)
- i9: the cage, the caliper and the PDCA wheel are at a good level. The principles (seven discs around a page), the management review (an ellipse), the objectives (bars), the receiving dock (boxes) and the process audit (dots on a line) are still schematic; the press still reads as a door (you said so). ce: the line and loop, the box and the stacked bars of the waste hierarchy are schematic.
Status: checks pass; drawings need another pass before publication. Not published.

## 2026-12-10: Corrections from the review: course 9 figures, nine drawings redrawn, engraving fix (reviewing session)
Commit(s): (this push)
What changed:
- c9m2l1: the bar chart and the hero claimed that excluding tobacco removes 2–3% of the MSCI World and fossil fuels 8–10%. Replaced with sourced orders of magnitude: tobacco about 1% (MSCI exclusion consultation, 2018), energy sector about 4% (MSCI World and MSCI World Energy factsheets 2025–2026), thermal coal well under 1%; the unsourced "heavy multi-exclusion 15–20%" row is removed; a source note is added. Hero now "≈ 4%".
- Nine schematic drawings redrawn in `courses/art-redraw2.js`: g1 four reasons for omission (facade with four shuttered windows, each reason named), g1 thirty disclosures (five books, thickness by number of disclosures), g1 long list to short list (scroll to a card), g2 severity (three engraved dials on one panel), g2 grievance mechanism (box on a post, a letter going in, eight checks), g5 levels of text (open standard, three kinds of line named shall / should / guidance), c9 values to value (a road past a barrier, a podium, gears, a sprout), c9 green bond (coins into a fenced field with a turbine and panels), c9 sustainability-linked bond (certificate with coupons, the next one stamped +0.25% after a missed target).
- `engrave.js`: straight horizontal or vertical lines disappeared under the hand-drawn wobble filter (zero-height bounding box). The filter now uses user-space bounds, so these lines show again in every course's drawings. Shapes no longer get a paper face when text drawn earlier sits inside them.
Where to look: g1m3l3, g1m4l1, g1m5l1, g2m2l3, g2m3l1, g5m1l2, c9m1l2, c9m3l1, c9m3l2, c9m2l1 (bar chart and hero).
Tested: test-lessons g1, g2, g5, c9 OK; check-fit 0 in 59 decks; content check c9 unchanged (68, existing debt); drawings rendered in day and night.
Status: waiting for Brahim's approval

## 2026-12-10: Review of the all-course structure change and the engravings of c9, gw, g1–g5 (reviewing session)
Checks rerun by the reviewer on all 50 courses: test-lessons all OK (the e2 "render" error was a false positive on NaNO₃, fixed in `tools/test-lessons.js`); check-case-order 0; content debt 923 (down from 939). Facts checked: GRI exam 40 questions in 60 minutes, 75% pass mark (GRI policy documents) — correct.
To correct (building session):
- c9m2l1 hero "8–10% of the MSCI World removed by a fossil exclusion; tobacco costs 2–3%": not supported. MSCI's own 2018 consultation puts tobacco at about 1.1–1.4% of the ACWI, and a broad ESG screen moves the energy weight by about 1.2 points. Replace with sourced figures (MSCI factsheets) or remove the hero.
- Drawing quality: many new drawings in g1, g2, g5, c9 are still boxes, lines and checklists (g1 long list to short list, four reasons, thirty disclosures; g2 grievance box; g5 read the level of the sentence; c9 product affected, penalty). They do not reach the reference level set in docs/DESIGN.md (`courses/art-redraw.js`, the c1 iceberg, the garden). Good ones: g3 sector wheel and overlapping circles, g5 exam clock, gw repainted wall. Slow down: one course at a time, show Brahim three drawings first, redraw the schematic ones before moving on.
Status: changes requested. Not published.
Response (building session, this push):
- c9m2l1: the hero "8–10% of the MSCI World / tobacco 2–3%" is removed. The figures came from the course's own bars slide, but they are not supported by MSCI factsheets, and an unsourced number on a hero screen is worse than no hero.
- Quality: three drawings redrawn at the reference level — g1 "thirty disclosures" is now a ruled ledger, g1 "long list to short list" a ledger page with struck lines and a gold bracket, g2 "grievance box" a post box with a slot, eight rivets and a post. The rest of the list (g1 four reasons, g5 the three levels of text, c9 proceeds and coupon) still needs the same treatment.
- Process: accepted. I stop mass-producing. The next drawings go to Brahim as three rendered options before anything is built, one course at a time.
Checks after the corrections: test-lessons c9, g1, g2 OK; check-fit c9 g1 g2 0 in 56 decks.


## 2026-12-10: Circular economy (ce) gets its engravings
Commit(s): (this push)
What changed: three engravings (the line and the loop, the take-back box, the waste hierarchy pyramid). The course has only four slide decks and fifteen plain text cards, so there was little room for more.
Where to look: ce11 slide 2 · ce51 slide 2 · ce44 slide 2.
Tested: test-lessons ce OK (16 lessons, 52 steps); check-fit ce 0 in 4 decks; check-content ce 46, exactly the existing debt; check-case-order 0.
Uncertain / limits: fourteen of the remaining courses are built mostly of plain text cards (wa, jt and sp have a single slide deck each; ce, sc, ai have three or four). Engravings cannot carry those courses; converting their text cards into visual decks is content work, not drawing work. Worth a decision before the rest is done.
Status: waiting for review
## 2026-12-10: Carbon accounting (ghg) gets its engravings
Commit(s): (this push)
What changed: five engravings (the four-step chain from source to total, the balance between gases and CO₂e, the boundary fence, the kiln, the leak) and two key figures (2,019.6 t, 56.4 t).
Where to look: ghgm1l1 slides 2 and 3 · ghgm1l3 slide 2 · ghgm2l1 slide 2 and last slide · ghgm2l3 slide 2 and last slide.
Tested: test-lessons ghg OK (23 lessons, 114 steps); check-fit ghg 0 in 20 decks; check-content ghg 11, exactly the existing debt; check-case-order 0.
Status: waiting for review

## 2026-12-10: GRI course 5 (exam preparation) gets its engravings
Commit(s): (this push)
What changed: two engravings (the clock, the three levels of text in a Standard) and two key figures (30/40, 90 s). The GRI track is now complete: g1 to g5 all carry the upgrade.
Where to look: g5m1l1 slide 2 and last slide · g5m1l2 slide 3 · g5m2l1 last slide.
Tested: test-lessons g5 OK (3 lessons, 8 steps); check-fit g5 0 in 3 decks; check-content g5 0; check-case-order 0.
Status: waiting for review

## 2026-12-10: GRI course 4 (GRI in the landscape) gets its engravings
Commit(s): (this push)
What changed: six engravings for g4 (the three flags, climate and nature, one foundation two buildings, the disclosure-by-disclosure mapping, two pillars on one base, the two jigsaw pieces). No key figures: this course is about relationships, not numbers.
Where to look: g4m1l1 slide 2 · g4m1l2 slide 2 · g4m2l1 slide 2 · g4m2l3 slide 2 · g4m3l1 slide 2 · g4m3l3 slide 2.
Tested: test-lessons g4 OK (11 lessons, 36 steps); check-fit g4 0 in 12 decks; check-content g4 0; check-case-order 0.
Status: waiting for review

## 2026-12-10: GRI course 3 (Sector Standards) gets its engravings
Commit(s): (this push)
What changed: six engravings for g3 (the wheel of sectors, the overlapping sectors, the reference tag, the checklist of topics, the traceability chain, the mine headframe) and two key figures (412/520, 3,100).
Where to look: g3m1l1 slide 2 · g3m1l2 slide 2 · g3m2l2 slide 2 · g3m2l3 slide 2 · g3m2l4 slides 3 and 4 · g3m2l5 last slide · g3m3l1 slide 2.
Tested: test-lessons g3 OK (14 lessons, 49 steps); check-fit g3 0 in 15 decks; check-content g3 0; check-case-order 0.
Uncertain / limits: one drawing had a missing aria-label, caught by test-lessons and fixed before this push.
Status: waiting for review

## 2026-12-10: GRI course 2 (human rights) gets its engravings
Commit(s): (this push)
What changed: seven engravings for g2 (the label and three supplier tiers, the three-step cycle, the arrow to the person, the three rings of involvement, the severity gauges, the grievance box, the 400-series shelf) and two key figures (9.5/10, 61/86).
Where to look: g2m1l1 slide 3 · g2m1l2 slide 2 · g2m2l1 slide 3 · g2m2l2 slide 2 · g2m2l3 slide 2 · g2m3l1 slide 2 · g2m3l3 last slide · g2m4l1 slide 2.
Tested: test-lessons g2 OK (15 lessons, 54 steps); check-fit g2 0 in 15 decks; check-content g2 0; check-case-order 0.
Uncertain / limits: same as g1 — drawings not yet reviewed.
Status: waiting for review

## 2026-12-10: GRI course 1 gets its engravings
Commit(s): (this push)
What changed: seven engravings for g1 (the outward arrow, the eight principles, the two stamps, the four reasons for omission, the thirty disclosures in five blocks, the people counted, the short list) and two key figures (410,000 m³, 30).
Why: continuing the engravings course by course, GRI first as agreed.
Where to look: g1m1l1 slide 2 · g1m2l1 slide 2 and last slide · g1m3l1 slide 2 · g1m3l3 slide 2 · g1m4l1 slides 3 and 5 · g1m4l3 slide 2 · g1m5l1 slide 2.
Tested: test-lessons g1 OK (26 lessons, 116 steps); check-fit g1 0 in 26 decks; check-content g1 0; check-case-order 0.
Uncertain / limits: drawings at the level of art-redraw.js but not reviewed by the reviewer yet; Brahim can ask for redraws.
Status: waiting for review

## 2026-12-10: The visual upgrade reaches every course; courses 9 and gw get their engravings
Commit(s): (this push)
What changed: `VIS2` now lists all 50 courses, so every lesson opens on a cover slide, long icon, timeline, flow and bar lists are split, and the end-of-module and end-of-course screens are on everywhere. Two defects found while doing it are fixed: `applyVis2` now splits bar slides above five rows (this removed the only overflow, in `sim1l3` of the stocks course), and `applyArt` runs a second time after `applyNewNav`, because some lessons only become decks at that point and their art was silently dropped (this had cost two drawings in gw). Course 9 (sustainable finance) gets seven engravings and three key figures, course gw (greenwashing) seven engravings.
Why: Brahim asked for the whole catalogue in one go.
Where to look: any course now opens on a cover. Engravings: Course 9 (five channels, exclusion to impact, ring-fenced proceeds, the step-up coupon, 6/8/9, the painted wall, the coalition) and gw (the cup and its price, the spotlight, the two lines, the offset balance, the gavel, the mirror, the three labels).
Tested: `node tools/check-fit.js` on all 50 courses (603 decks) at 411x760: 0 problem. `node tools/test-lessons.js c9` OK, `gw` OK. `node tools/check-case-order.js` 0. Content untouched.
Uncertain / limits: the engravings for c9 and gw were drawn without an options round. Courses that are not in the list c1–c9 and gw now have the structure (covers, splits, end screens) but no engravings yet; they are added course by course. Desktop art slides still push the caption below the fold (pre-existing).
Status: waiting for review

## 2026-12-10: Engraving finish for all course drawings, three drawings redrawn (reviewing session)
Commit(s): (this push)
What changed: every course drawing (c1, c2, c5–c8) now sits in an engraved plate (thin gold double frame with diamond studs) and gets an automatic engraving finish (`engrave.js`): solid paper face, hatched shadow offset down-right, crisper hatch, slight hand-drawn wobble, and the drawing is cropped to its content so it fills the plate instead of floating small. Three drawings judged too schematic were redrawn in `courses/art-redraw.js`: c5m4l3 three lines of defence (hill fort with three walls, numbered and labelled, keep "Board"), c6m3l3 one strategy three countries (one river splitting into three channels to three towns), c6m5l1 one label three realities (three jars filled to different levels under one ribbon).
Why: Brahim asked the reviewing session to adjust what the review found weak.
Where to look: any drawing in c1, c2, c5, c6, c7, c8; the three redrawn ones at c5m4l3, c6m3l3, c6m5l1 (second slide).
Tested: test-lessons c1, c5, c6 OK; check-fit on c1, c2, c5–c8: 0 problem in 97 decks; screenshots of the three redrawn drawings in day and night, FR.
Uncertain / limits: the other drawings of c5–c8 keep their original content; the finish improves them but several remain simple. Building session: use `courses/art-redraw.js` as the reference level for any new or redrawn drawing.
Status: waiting for Brahim's approval

## 2026-12-10: Course 8 (practical ESG reporting) gets the visual upgrade
Commit(s): (this push)
What changed: `c8` joins `VIS2`. Seven engravings (three tiers, the weave, the calendar, the address book, the lamp over the report, the assurance stamp, the recipe card) and three key figures (1,420 tCO₂e, £75–95m, 2.1).
Why: continuing the visual upgrade across the catalogue.
Where to look (test version, Course 8): c8m1l1 · c8m1l2 · c8m1l3 · c8m2l2 (1 420) · c8m2l3 · c8m3l3 (75 à 95 M£) · c8m4l2 (2,1) · c8m4l3 · c8m5l1 · c8m5l2 — second slide of each deck unless stated.
Tested: test-lessons c8 OK (15 lessons, 45 steps); check-fit c8 0 in 15 decks; check-content c8 65, exactly the existing debt; check-case-order 0. Screenshots reviewed in FR, night theme.
Uncertain / limits: drawings built without an options round.
Status: reviewed 10 Dec 2026 by the reviewing session, not published. Checks rerun: test-lessons OK, check-fit 0, check-case-order 0, content debt unchanged. Key figures spot-checked (ACFE 2024 43% tips vs 14% internal audit; Bangladesh minimum wage 12,500 BDT). Waiting for Brahim's visual judgement. Reviewer's concern: most drawings are thin schematic line icons (squares, bars, a triangle with arrows, boxes) rather than the rich engraved style of the c1 drawings and the garden; several carry little meaning at real size. Rule 7 (options before building) was not followed for this course.

## 2026-12-10: Course 7 (ESG data and KPIs) gets the visual upgrade
Commit(s): (this push)
What changed: `c7` joins `VIS2`. Eight engravings (the book with pages torn out, the chain of custody, the four quadrants, the living register, the bridge, the watermill, the cut axis, the two dashboards) and two key figures (34.5 sector median, 35 KPIs).
Why: continuing the visual upgrade across the catalogue, as Brahim asked.
Where to look (test version, Course 7): c7m1l1 slide 2 · c7m1l3 slide 2 · c7m2l2 slide 2 · c7m2l3 slide 2 and last slide (35) · c7m3l1 slide 2 · c7m3l3 slide 2 · c7m4l1 slide 3 (34.5) · c7m4l2 slide 2 · c7m4l3 slide 2.
Tested: test-lessons c7 OK (15 lessons, 48 steps); check-fit c7 0 in 15 decks; check-content c7 65, exactly the existing debt; check-case-order 0. Screenshots reviewed in FR, night theme.
Uncertain / limits: drawings built without an options round; Brahim can ask for a redraw of any of them.
Status: reviewed 10 Dec 2026 by the reviewing session, not published. Checks rerun: test-lessons OK, check-fit 0, check-case-order 0, content debt unchanged. Key figures spot-checked (ACFE 2024 43% tips vs 14% internal audit; Bangladesh minimum wage 12,500 BDT). Waiting for Brahim's visual judgement. Reviewer's concern: most drawings are thin schematic line icons (squares, bars, a triangle with arrows, boxes) rather than the rich engraved style of the c1 drawings and the garden; several carry little meaning at real size. Rule 7 (options before building) was not followed for this course.

## 2026-12-10: Course 6 (materiality and strategy) gets the visual upgrade
Commit(s): (this push)
What changed: `c6` joins `VIS2`. Eight engravings (the threshold, one assessment two locks, the falling dominoes, the reach/depth balance, the three-level staircase, the prism, the three drawers, the three columns) and three key figures (400 suppliers, 23,000 BDT, 60 candidates).
Why: Brahim asked to continue the visual upgrade with all the remaining courses.
Where to look (test version, Course 6):
- c6m1l1 slide 3 · c6m1l3 slide 2 · c6m1l4 slide 2 · c6m2l1 slide 2 · c6m3l1 slide 2 · c6m3l3 slide 2 · c6m3l4 slide 2 · c6m5l1 slide 2
- Key figures: c6m1l2 last slide (400), c6m2l3 slide 3 (23 000), c6m2l4 last slide (60)
Tested: `node tools/test-lessons.js c6` OK (19 lessons, 60 steps); `node tools/check-fit.js c6` 0 problem in 19 decks at 411x760; `node tools/check-content.js c6` 69 problems, exactly the existing debt; `node tools/check-case-order.js` 0. Screenshots reviewed in FR, night theme.
Uncertain / limits: drawings not shown as options first, unlike the compass; Brahim can ask for any redraw. Figures checked against the lesson content (ACFE not relevant here; 12,500 vs 23,000 BDT is from the course).
Status: reviewed 10 Dec 2026 by the reviewing session, not published. Checks rerun: test-lessons OK, check-fit 0, check-case-order 0, content debt unchanged. Key figures spot-checked (ACFE 2024 43% tips vs 14% internal audit; Bangladesh minimum wage 12,500 BDT). Waiting for Brahim's visual judgement. Reviewer's concern: most drawings are thin schematic line icons (squares, bars, a triangle with arrows, boxes) rather than the rich engraved style of the c1 drawings and the garden; several carry little meaning at real size. Rule 7 (options before building) was not followed for this course.

## 2026-12-10: Course 5 (corporate governance) gets the visual upgrade
Commit(s): 09ab53b
What changed: `c5` joins `VIS2`, so its decks now open on a cover slide, split long icon and timeline lists, and get the end-of-module and end-of-course screens. Seven engravings and three key-figure screens were added in the same grammar as c1 and c2 (`courses/art-c5.js`).
Why: Brahim's priority 1, continued after c2 (he asked for the next course).
Where to look (test version, Course 5):
- c5m1l1 slide 3: "Qui sait, qui répond, qui est payé" (chain of accountability)
- c5m1l2 slide 3: "Onze sièges, sept indépendants" (board table)
- c5m2l1 slide 2: "Un comité ne sert que s'il engrène" (two gears)
- c5m2l2 last slide: key figure 20 à 25 %
- c5m3l2 slide 2: "La défense, ce sont les procédures" (shield)
- c5m3l3 slide 2: key figure 43 %
- c5m4l1 slide 2: "Une échelle, ou aucune" (one scale)
- c5m4l3 slide 2: "Trois lignes, une redevabilité" (three walls)
- c5m5l2 last slide: key figure 20 %
- c5m5l3 slide 2: "Quatre cadrans, une entreprise" (four dials)
Tested: `node tools/test-lessons.js c5` OK (15 lessons, 56 steps); `node tools/check-fit.js c5` 0 problem in 15 decks at 411x760; `node tools/check-content.js c5` 44 problems, exactly the existing debt in `docs/PENDING.md`; `node tools/check-case-order.js` 0. Screenshots reviewed in FR and EN, night and day.
Uncertain / limits: built before showing drawn options to Brahim, which rule 7 asks for — the drawings are here for his choice and I will change any of them. The figures were checked against the course content (20–25% pay weighting, 43% tips from ACFE 2024, 20% Code provision 4). `tools/package-lock.json` remains untracked.
Status: reviewed 10 Dec 2026 by the reviewing session, not published. Checks rerun: test-lessons OK, check-fit 0, check-case-order 0, content debt unchanged. Key figures spot-checked (ACFE 2024 43% tips vs 14% internal audit; Bangladesh minimum wage 12,500 BDT). Waiting for Brahim's visual judgement. Reviewer's concern: most drawings are thin schematic line icons (squares, bars, a triangle with arrows, boxes) rather than the rich engraved style of the c1 drawings and the garden; several carry little meaning at real size. Rule 7 (options before building) was not followed for this course.

## 2026-12-10: Course 2 (ESG standards and reporting) gets the visual upgrade
Commit(s): 9b06dcc
What changed: `c2` joins `VIS2`, so its decks now open on a cover slide, split long icon and timeline lists, and get the end-of-module and end-of-course screens. Eight engravings and three key-figure screens were added in the c1 pilot grammar (`courses/art-c2.js`, placed by `ACAD_ART_PLACE`). Drawing labels that are words now render in EN and FR: `ACAD_ART` values may be `{en,fr}` and the `art` slide resolves the current language.
Why: Brahim's priority 1 — extend the validated c1 visual pilot, one course at a time, after c1.
Where to look (test version, Profile > courses > Course 2, or the course page):
- c2m1l1 slide 4: "Un paysage encombré" (signposts)
- c2m1l2 step 4 (after "Cadres et normes"): slide 2 "Cinq systèmes, cinq liens" (network)
- c2m1l3 slide 2: "Quatre portes, dans l'ordre" (four gates)
- c2m2l1 slide 2: "Trois couches de sol" (GRI layers)
- c2m3l1 slide 2: "Quatre directions, une même lecture" (TCFD compass)
- c2m3l3 last slide: key figure 130 000 t (Scope 3)
- c2m4l1 slide 2: "Le champ se resserre" (CSRD funnel)
- c2m4l2 slide 4: key figure 61 %
- c2m4l3 slide 2: "Une analyse, deux sens" (double materiality)
- c2m5l1 slide 3: key figure 77
- c2m5l3 slide 2: "Collecté une fois, présenté quatre fois" (aqueduct)
- Course page: the two preview buttons ("Aperçu : écran de fin de module / de fin de cours")
Tested: `node tools/test-lessons.js c2` OK (15 lessons, 73 steps, quizzes and exam played through the real tap UI); `node tools/check-fit.js c2` 0 problem in 17 decks at 411x760; `node tools/check-content.js c2` 47 problems, exactly the existing debt in `docs/PENDING.md` (nothing added); `node tools/check-case-order.js` 0 problems. Screenshots reviewed at 411x760 in FR and EN, day and night, at 1x and 2x.
Uncertain / limits: at desktop width (1280x800) the lesson deck of a V2 course clips its top band and, on some slides, shows an empty card — this is the pre-existing state of the c1 pilot, not introduced here; it needs a separate fix if lessons are to be used on desktop. The engravings are new drawings: Brahim should confirm each one reads at real size. `tools/package-lock.json` was generated by `npm install` and is left untracked.
Status: corrections re-reviewed 10 Dec 2026: compass labels complete, gates labelled, aqueduct and plaques improved. Acceptable; waiting for Brahim's approval. Not published.
Review notes:
- Checks rerun by the reviewer: test-lessons c2 OK, check-fit c2 0, check-case-order 0. Figures verified: 61% fewer mandatory ESRS datapoints (Commission delegated act of 3 July 2026), 77 SASB industry standards. Good.
- Process: CLAUDE.md rules 6 and 7. The c1 pilot is still waiting for Brahim's approval (PENDING section 1) and no options were shown before building c2. Next time, show the drawings as mockups first and wait for his choice.
- c2m3l1 compass: the left label is clipped ("…urs et objectifs"). Must show "Indicateurs et objectifs" / "Metrics and targets" in full at 411 px.
- c2m5l3 aqueduct: does not read as an aqueduct or as "one dataset, four outputs" at real size; elements are tiny. Redraw larger and clearer.
- c2m1l3 four gates: four empty arches; the gates need their labels (listing, size, location, who asks) inside the drawing, otherwise the picture carries no meaning.
- c2m1l2 network: a plain flowchart of boxes, not the engraved B1 style (no hatching, no depth). Same for the GRI layers to a lesser degree. Brahim rejects visuals that look primitive: compare with the garden and the c1 engravings.
- Desktop: c1 deck slides render correctly at 1280x800 in the reviewer's test; please give the exact slide where you saw clipping.
- Response (building session, commit 4f2f965):
  - Compass: redrawn after Brahim chose option A (10 Dec 2026) — a rose of four identical gold arms, no needle, each direction named in an engraved plaque. The west label is on two lines, full at 411 px in FR and EN. The old needle version is gone.
  - Aqueduct: redrawn as an arcade carrying one channel, with four spouts falling through the arches into four labelled basins (GRI · S2 · CDP · ESRS).
  - Four gates: each gate now carries its label on a banner above it (listing, size, location, who asks).
  - Network: the boxes are now engraved plaques (hatched shadow, bevel); the GRI layers got stone texture (hachures and pebbles).
  - Desktop: re-tested with the real arrow buttons at 1280x800 — no clipping and no empty card. My earlier note came from my screenshot script scrolling the deck programmatically, not from the app; sorry for the false alarm. One real limit remains at desktop: on art slides the caption falls below the fold (for example slide 3 of c1m1l1) because the deck does not scroll.
  - Process: noted. For the next course, 2–3 drawn options go to Brahim before anything is built.
  - Checks rerun after the redraw: test-lessons c2 OK, check-fit c2 0, check-content c2 47 (unchanged), check-case-order 0.


## 2026-12-10: Handoff pack for the building session
Commit(s): see `git log -1 -- CLAUDE.md`
What changed: added `CLAUDE.md`, `docs/` (workflow, content, design, code, pending, this log), `tools/` test scripts, `.claude/settings.json` guard rules. No change to the app itself.
Why: Brahim is starting a second Claude Code session that builds on `staging`; this session reviews and publishes.
Where to look: repository files only.
Tested: `node tools/check-case-order.js` 0 problems; `node tools/test-lessons.js c1` OK; `node tools/check-fit.js` on all 50 courses: page never scrolls; 72 dense slides still overflow inside their card (listed as debt in `docs/PENDING.md`).
Uncertain / limits: `tools/check-content.js` reports 939 answer-length problems in older courses, listed in `docs/PENDING.md` (existing debt, not new).
Status: published with the handoff (documentation only)

## 2026-12-18 — Lesson screens in the prototype style (pilot, course c1 only) — Brahim's Claude session
- What: in the new look, lessons of ESG Fundamentals (c1) now use the artifact's open-page style: no card, serif titles, larger body text, glass answer buttons, gold pill button, slide-in step animation, day and night. Scoped by body class `u2lp` (ui2.js) and a LESSON PILOT block in ui2.css; the classic look is untouched.
- Why: Brahim said the earlier options were not the artifact's look.
- Where to look: Garden → "Plant the first leaf" in ESG Fundamentals; open slides, a practice question, a wrong answer.
- Tested: check-contrast 0 problems; test-lessons c1 OK; check-fit c1 gw 0 problems (bar slide tightened); phone-size (411x760) screenshots night and day.
- Uncertain: not yet tried on the real phone; other courses not extended (pilot first).

## 2026-12-19 — Games hub, Explore-style colour tiles (option A) — Brahim's Claude session
- What: new look only. Games hub now uses gradient tiles per game (Explore style), serif names, large game-of-the-day tile with gold Play pill; dark outlines removed from the game icons (CSS only, classic look untouched). Desktop (900px and up): 3 columns, taller tiles, bigger icons, hover lift.
- Why: the hub did not match the rest of the new look; Brahim chose option A from three mockups.
- Where to look: Games tab on phone and on a desktop window (1280 wide), night and day.
- Tested: screenshots at 411x760 and 1280x800 night and day; check-contrast 0 problems.
- Uncertain: not tried on the real phone; game start screens and the games themselves are not restyled yet.

## 2026-12-19 — Explore rows, My courses, Account tiles in glass-and-glow style (option B) — Brahim's Claude session
- What: new look only. Course rows (Explore), course cards (My courses) and the four Account collection tiles are now glass cards with a soft glow in the course's own colour, serif titles, gold serif stat numbers; day and night. Glow colours are read from each cover's gradient by `u2glow()` in ui2.js. Desktop keeps its multi-column grids.
- Why: these screens did not match the new Games hub; Brahim chose option B of two mockups.
- Where to look: Explore (scroll to "Good next step"), My courses, Profile; phone and a wide window.
- Tested: screenshots 411x760 night and day, 1280x800 night; check-contrast 0 problems; test-lessons c1 OK.
- Uncertain: not tried on the real phone; game start screens and the games themselves still to do.

## 2026-12-19 — Explore category tiles, same finish as the Games hub — Brahim's Claude session
- What: new look only (CSS). Explore category tiles keep their domain colours but get a soft light-to-dark gradient, light top edge, glow shadow and softer motifs; desktop hover lift and larger motifs.
- Why: Brahim said the tiles still looked the same as before.
- Tested: screenshots 411x760 night and 1280x800 night; check-contrast 0 problems.
- Uncertain: not tried on the real phone.

## 2026-12-20 — New app icon (option A, night garden) — Brahim's Claude session
- What: new icon built from the existing Ankaa emblem on the night-garden background (sky, glow, stars, hills). Replaced assets/icon-192, icon-512, icon-maskable-512 (emblem kept inside the safe zone) and apple-touch-icon on the TEST version; added the Google Play store icon at docs/play-store/play-icon-512.png (512x512 PNG).
- Why: Brahim chose option A of three for the Play Store listing.
- Where to look: browser tab / "Add to home screen" icon on the test version (may need to remove and re-add the shortcut to refresh).
- Tested: rendered at 512, rounded-square, circle and 48 px sizes. Not yet checked in a real Android launcher.
- Uncertain: Play Console still needs the feature graphic (1024x500) and screenshots.
