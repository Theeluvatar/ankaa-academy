// Ankaa Academy: Stripe webhook for the LIVE Stripe account (real payments). Same logic as stripe-webhook (sandbox).
// Deployed by Brahim in Supabase > Edge Functions, with "Verify JWT" turned OFF (Stripe calls it, not a learner).
// Secrets Brahim sets himself in Supabase > Edge Functions > Secrets: STRIPE_SECRET_KEY_LIVE, STRIPE_WEBHOOK_SECRET_LIVE.
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase inside the function; they never leave it.
import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY_LIVE")!, { httpClient: Stripe.createFetchHttpClient() });
const crypto = Stripe.createSubtleCryptoProvider();
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

function periodEnd(s: Stripe.Subscription): string | null {
  // Newer Stripe API versions keep the period on the subscription item.
  const t = (s as any).current_period_end ?? s.items?.data?.[0]?.current_period_end;
  return t ? new Date(t * 1000).toISOString() : null;
}
function row(s: Stripe.Subscription) {
  const price = s.items?.data?.[0]?.price;
  const plan = price?.metadata?.plan || (price?.recurring?.interval === "month" ? "month" : "year");
  return {
    source: "stripe",
    status: s.status,
    plan,
    price_cad: price?.unit_amount != null ? price.unit_amount / 100 : null,
    stripe_customer: typeof s.customer === "string" ? s.customer : s.customer?.id,
    stripe_sub: s.id,
    current_period_end: periodEnd(s),
    cancel_at_period_end: !!s.cancel_at_period_end,
    updated_at: new Date().toISOString(),
  };
}

Deno.serve(async (req) => {
  const sig = req.headers.get("stripe-signature");
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(body, sig!, Deno.env.get("STRIPE_WEBHOOK_SECRET_LIVE")!, undefined, crypto);
  } catch (_e) {
    return new Response("bad signature", { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed") {
      const cs = event.data.object as Stripe.Checkout.Session;
      const userId = cs.client_reference_id;
      if (userId && cs.subscription) {
        const s = await stripe.subscriptions.retrieve(typeof cs.subscription === "string" ? cs.subscription : cs.subscription.id);
        // Remember who the subscription belongs to, so later events can find the learner.
        await stripe.subscriptions.update(s.id, { metadata: { user_id: userId } });
        const { error } = await db.from("subscriptions").upsert({ user_id: userId, ...row(s) }, { onConflict: "user_id" });
        if (error) throw error;
      }
    } else if (event.type.startsWith("customer.subscription.")) {
      const s = event.data.object as Stripe.Subscription;
      const userId = s.metadata?.user_id;
      const r = row(s);
      const q = userId
        ? db.from("subscriptions").upsert({ user_id: userId, ...r }, { onConflict: "user_id" })
        : db.from("subscriptions").update(r).eq("stripe_sub", s.id);
      const { error } = await q;
      if (error) throw error;
    }
  } catch (e) {
    console.error("[stripe-webhook]", event.type, e);
    return new Response("error", { status: 500 }); // Stripe retries
  }
  return new Response("ok", { status: 200 });
});
