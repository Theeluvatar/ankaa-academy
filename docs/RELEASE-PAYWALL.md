# Handover: putting subscriptions on the live app

For the reviewing session that publishes to `main` with Brahim. Written 31 Dec 2026 by Brahim's working session.
Nothing here has been published. `main` has not been touched.

## What is already in place (outside the code)

- **Stripe, live account "Ankaa Academy"** (HEPM Agile Consulting Inc. details, payouts in CAD to the Bank of Montreal account). Brahim activated it on 31 Dec 2026.
  - One product, 9 payment links (zones A, B, C × monthly, annual, founding annual), prices in CAD: A 15 / 150 / 90, B 9 / 90 / 54, C 6 / 60 / 36. Each link returns to `https://academy.ankaapartners.com/?paid=1`.
  - Customer portal: cancel at the end of the period, no survey.
  - Webhook "Ankaa Academy subscriptions (live)" → `…/functions/v1/stripe-webhook-live`, 4 events.
  - No Stripe Tax: Brahim handles sales tax himself (decision of 31 Dec 2026). Fraud protection: Radar Lite.
- **Stripe sandbox** (test mode): the same setup, used by the test version only.
- **Supabase**
  - Table `public.subscriptions` (subscriptions.sql, run by Brahim 30 Dec 2026). Complimentary access: brahim.eloidii@gmail.com, ankaapartners+review@gmail.com (Google reviewer), h.elouarrak@gmail.com.
  - Functions: `stripe-webhook` (sandbox, Verify JWT off), `stripe-webhook-live` (live, Verify JWT off), `stripe-cancel` (Verify JWT on; tries live, falls back to sandbox).
  - Secrets added by Brahim: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET (sandbox), STRIPE_SECRET_KEY_LIVE, STRIPE_WEBHOOK_SECRET_LIVE.
- Tested end to end on the test version (30–31 Dec): pay with test card → access opens → cancel → access kept to period end. See docs/REVIEW-LOG.md.

## What the release changes in the code

Everything is already on `staging` (commits 3afcff0 … 18156db and the review-log entries). The live app turns subscriptions on only when `pay-config.js` says `live: true`.

1. Audit the staging entries of 30–31 Dec in docs/REVIEW-LOG.md (certificates SPECIMEN, subscriptions, Stripe test links, Stripe live ready).
2. **Decisions to take with Brahim before publishing:**
   - Launch date: `launch` in pay-config.js (now `2027-01-05`). Accounts created before it get their 14-day trial from this date.
   - Founding offer end: `foundingUntil` (now `null` = open). The plan was 60 days after launch.
3. On a release branch from `staging`: set `live: true` (and the two dates), bump `pay-config.js?v=` in index.html, test at 411 × 760 and 1280 × 800 that the live app shows the plans screen and Subscribe opens a `buy.stripe.com/…` link without `test_`.
4. Open the pull request into `main`; Brahim merges it.

## Right after it is live

- Brahim makes one real monthly subscription with his own card (or a colleague's), checks that access opens, then cancels and refunds it from the Stripe dashboard.
- In Stripe › Workbench › Webhooks › "(live)", event deliveries should show 200.

## Known limits

- The Android app (Google Play) shows "coming soon" on the plans screen: Play billing is not built.
- Zone is guessed from the device time zone.
- The live product lists 17 prices (the copy made duplicates); only the 9 used by the links matter.
- Cancelling a Stripe subscription when a learner deletes their account is not built yet.

## Leaf unlocking switch (added 31 Dec 2026)
`pay-config.js` has `leavesUnlock: false`. On the live app, locked courses then show only "Module 1 is free … See plans" (no Unlock button), so the release can go out before the server step. Set it to `true` only after Brahim has run `leaf-unlocks.sql` and the Edge Function `leaf-unlock` is deployed and tested. The test version always offers unlocking.
