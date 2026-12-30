// Subscription settings for Ankaa Academy. Public values only: no secret key ever goes in this file.
// Stripe payment links and the customer portal link are public by design (anyone may open them).
window.ACAD_PAY_CONFIG = {
  // The paywall runs on the test version only until Brahim approves it for the live app.
  live: false,
  // Accounts created before this date start their 14-day trial on this date, not on their sign-up date.
  launch: "2027-01-05",
  trialDays: 14,
  // Founding member offer: last day it can be taken (YYYY-MM-DD), or null while the date is not set.
  foundingUntil: null,
  // Prices in Canadian dollars per zone (see the pricing plan doc). founding = founding annual price, locked while subscribed.
  prices: {
    A: { month: 15, year: 150, founding: 90 },
    B: { month: 9,  year: 90,  founding: 54 },
    C: { month: 6,  year: 60,  founding: 36 }
  },
  // Stripe payment links, one per zone and plan. Empty until the products are created in Stripe.
  links: {
    A: { month: "", year: "", founding: "" },
    B: { month: "", year: "", founding: "" },
    C: { month: "", year: "", founding: "" }
  },
  // Stripe customer portal login link (Stripe Dashboard > Settings > Billing > Customer portal). Optional fallback.
  portal: "",
  // Supabase Edge Function that cancels a Stripe subscription at the end of the paid period.
  cancelFn: "stripe-cancel",
  playSubs: "https://play.google.com/store/account/subscriptions?package=com.ankaapartners.academy"
};
