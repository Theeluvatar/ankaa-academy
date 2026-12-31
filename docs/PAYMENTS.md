# Payments: how the subscription works and what is left to switch on

Status (30 Dec 2026): built on the test version only (`pay.js`, `pay-config.js`). The live app is unchanged: `live: false` in `pay-config.js`.

## The model (agreed with Brahim, see the doc "Ankaa Academy: pricing plan")

- Free plan, forever: module 1 of every course, the daily card, the garden, the games.
- 14-day free trial with full access, no card. Accounts created before `launch` (5 Jan 2027) start their trial on that date.
- One subscription unlocks everything: CA$15 a month, or CA$150 a year. Founding offer: the annual plan at CA$90, locked for as long as the person stays subscribed, until `foundingUntil`.
- Three price zones (A full price, B about 60%, C about 40%), picked from the device's time zone.
- Cancelling: one button and one confirmation, no questions. Access continues to the end of the paid period.

## Where people pay

- Web app (academy.ankaapartners.com): Stripe payment links. The link carries the learner's account id, so the payment is matched to the right account.
- Android app: Google Play billing is required for digital subscriptions there. Until it is built, the app shows "Subscribing inside the Android app is coming soon" and offers no outside payment link (Play policy).

## What Brahim does (in this order; nothing here needs a password shared with Claude)

1. **Supabase > SQL Editor:** run `subscriptions.sql` (put the Google reviewer's email in place of REVIEWER_EMAIL first). This gives Brahim and the reviewer complimentary access.
2. **Stripe Dashboard (Ankaa Partners' account):** one product "Ankaa Academy" with prices in CAD: per zone, monthly, annual, founding annual. Give each price the metadata `plan` = `month`, `year` or `founding`. Then make one payment link per price, with "After payment" set to redirect to https://academy.ankaapartners.com/. Claude can prepare this with Brahim in the browser.
3. **Stripe > Settings > Billing > Customer portal:** cancellation at end of billing period, cancellation reasons OFF. Copy the portal login link.
4. **Supabase > Edge Functions:** create `stripe-webhook` (code in `supabase/functions/stripe-webhook/index.ts`, Verify JWT OFF) and `stripe-cancel` (code in `supabase/functions/stripe-cancel/index.ts`, Verify JWT ON).
5. **Supabase > Edge Functions > Secrets:** add `STRIPE_SECRET_KEY` (Stripe > Developers > API keys) and `STRIPE_WEBHOOK_SECRET` (step 6). Brahim types these himself; they never go in the repo or the chat.
6. **Stripe > Developers > Webhooks:** add the endpoint `https://qgndrdvpzwrjxqmiehai.supabase.co/functions/v1/stripe-webhook` with the events `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`. Copy its signing secret into step 5.
7. Give Claude the payment links and the portal link (they are public by design); they go in `pay-config.js`.
8. Test on the test version with Stripe's test mode first, then live.

## Still to build

- Google Play billing in the Android app (Play Console subscriptions, then the app's purchase flow and a server check of Play purchases).
- Courses unlocked with leaves (about 30% of the catalogue) are not built yet.
- Account deletion should also cancel a Stripe subscription.
