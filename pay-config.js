// Subscription settings for Ankaa Academy. Public values only: no secret key ever goes in this file.
// Stripe payment links and the customer portal link are public by design (anyone may open them).
window.ACAD_PAY_CONFIG = {
  // The paywall runs on the test version only until Brahim approves it for the live app.
  live: true,
  // Courses unlocked with leaves: off on the live app until the server step is done (docs/LEAVES.md).
  leavesUnlock: false,
  // Accounts created before this date start their 14-day trial on this date, not on their sign-up date.
  launch: "2027-01-05",
  trialDays: 14,
  // Founding member offer: last day it can be taken (YYYY-MM-DD), or null while the date is not set.
  foundingUntil: "2027-01-10",
  // Prices in Canadian dollars per zone (see the pricing plan doc). founding = founding annual price, locked while subscribed.
  prices: {
    A: { month: 15, year: 150, founding: 90 },
    B: { month: 9,  year: 90,  founding: 54 },
    C: { month: 6,  year: 60,  founding: 36 }
  },
  // Stripe payment links, one per zone and plan. These are TEST links (Stripe sandbox "Ankaa Academy"):
  // no real money moves; pay with the test card 4242 4242 4242 4242. Replace with live links before going live.
  links: {
    A: { month: "https://buy.stripe.com/test_fZufZjgrL6La2170pjdAk00", year: "https://buy.stripe.com/test_00w7sNb7redC6hn2xrdAk01", founding: "https://buy.stripe.com/test_4gMeVf1wR9Xm0X34FzdAk02" },
    B: { month: "https://buy.stripe.com/test_00wfZj6Rbb1qdJP3BvdAk03", year: "https://buy.stripe.com/test_5kQdRbcbv2uUdJP6NHdAk04", founding: "https://buy.stripe.com/test_6oUaEZ2AV7Pe5djfkddAk05" },
    C: { month: "https://buy.stripe.com/test_9B614pa3n0mM49f0pjdAk06", year: "https://buy.stripe.com/test_cNicN7cbvglKfRXgohdAk07", founding: "https://buy.stripe.com/test_7sYeVf2AV5H66hnfkddAk08" }
  },
  // LIVE Stripe payment links (real payments, Stripe account "Ankaa Academy"). Used on the live app only;
  // the test version (/staging/) always uses the test links above.
  linksLive: {
    A: { month: "https://buy.stripe.com/28E28sdkpakF5tDgS89sk02", year: "https://buy.stripe.com/eVqeVe949akFf4d0Ta9sk06", founding: "https://buy.stripe.com/5kQaEY0xD8cx2hratK9sk03" },
    B: { month: "https://buy.stripe.com/bJe5kE5RXfEZ4pz0Ta9sk08", year: "https://buy.stripe.com/cNi5kEdkpcsN5tD31i9sk05", founding: "https://buy.stripe.com/dRm14odkp64pcW5fO49sk07" },
    C: { month: "https://buy.stripe.com/bJefZieot9gB2hr1Xe9sk00", year: "https://buy.stripe.com/7sYbJ21BH78t9JT6du9sk04", founding: "https://buy.stripe.com/8x214ogwBboJ2hr6du9sk01" }
  },
  // Stripe customer portal login link (Stripe Dashboard > Settings > Billing > Customer portal). Optional fallback.
  portal: "",
  // Supabase Edge Function that cancels a Stripe subscription at the end of the paid period.
  cancelFn: "stripe-cancel",
  playSubs: "https://play.google.com/store/account/subscriptions?package=com.ankaapartners.academy"
};
