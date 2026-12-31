// Ankaa Academy: cancels the signed-in learner's Stripe subscription at the end of the paid period.
// No questions asked, nothing ends early: access continues until current_period_end.
// Deployed in Supabase > Edge Functions with "Verify JWT" ON. Secrets: STRIPE_SECRET_KEY_LIVE (live account) and
// STRIPE_SECRET_KEY (sandbox). It tries the live account first and falls back to the sandbox for test subscriptions.
import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const mk = (k?: string) => (k ? new Stripe(k, { httpClient: Stripe.createFetchHttpClient() }) : null);
const accounts = [mk(Deno.env.get("STRIPE_SECRET_KEY_LIVE")), mk(Deno.env.get("STRIPE_SECRET_KEY"))].filter(Boolean) as Stripe[];

async function cancelAtEnd(id: string) {
  let last: unknown;
  for (const st of accounts) {
    try { return await st.subscriptions.update(id, { cancel_at_period_end: true }); }
    catch (e: any) { last = e; if (e?.code !== "resource_missing") throw e; }
  }
  throw last;
}
const URL_ = Deno.env.get("SUPABASE_URL")!;
const db = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const ORIGINS = ["https://academy.ankaapartners.com", "https://theeluvatar.github.io"];

function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}

Deno.serve(async (req) => {
  const h = cors(req);
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...h, "Content-Type": "application/json" } });

  // Who is asking: the learner's own sign-in token.
  const auth = req.headers.get("authorization") || "";
  const { data: u, error: ue } = await db.auth.getUser(auth.replace(/^Bearer\s+/i, ""));
  if (ue || !u?.user) return json({ error: "not signed in" }, 401);

  const { data: sub } = await db.from("subscriptions").select("*").eq("user_id", u.user.id).maybeSingle();
  if (!sub || sub.source !== "stripe" || !sub.stripe_sub) return json({ error: "no card subscription" }, 404);

  try {
    const s = await cancelAtEnd(sub.stripe_sub);
    const t = (s as any).current_period_end ?? s.items?.data?.[0]?.current_period_end;
    const end = t ? new Date(t * 1000).toISOString() : sub.current_period_end;
    await db.from("subscriptions").update({ cancel_at_period_end: true, current_period_end: end, status: s.status, updated_at: new Date().toISOString() }).eq("user_id", u.user.id);
    return json({ ok: true, current_period_end: end });
  } catch (e) {
    console.error("[stripe-cancel]", e);
    return json({ error: "stripe" }, 502);
  }
});
