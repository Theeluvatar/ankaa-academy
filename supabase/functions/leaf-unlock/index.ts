// Ankaa Academy: unlock a course with leaves, or undo an unlock.
// Rules (docs/LEAVES.md, decided by Brahim 31 Dec 2026): price = 2 x the leaves the course can give;
// at most 19 courses per learner (30% of the catalogue); an unlock stays for good; it can be undone,
// with every leaf back, while no lesson of the course has been completed since.
// Deployed in Supabase > Edge Functions with "Verify JWT" ON. No secrets needed.
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const ORIGINS = ["https://academy.ankaapartners.com", "https://theeluvatar.github.io"];
const MAX = 19;
// Price in leaves per course. Regenerate with tools/leaf-prices.js when courses change.
const PRICES: Record<string, number> = {"c1": 700, "c2": 750, "c3": 650, "c4": 650, "c5": 650, "c6": 800, "c7": 650, "c8": 600, "c9": 600, "gw": 700, "g1": 1400, "g2": 700, "g3": 600, "g4": 650, "g5": 100, "issb": 650, "sasb": 450, "cdp": 450, "aa1000": 450, "sa8000": 450, "ghg": 1400, "ce": 650, "co": 750, "wa": 500, "jt": 450, "aif": 800, "aie": 750, "aig": 750, "aic": 600, "aia": 500, "aid": 500, "aiv": 500, "ai": 650, "ai1": 250, "ai2": 250, "ai3": 250, "ai4": 250, "ai5": 250, "sd": 600, "si": 750, "so": 600, "sl": 600, "sr": 550, "sc": 600, "sp": 500, "lw": 450, "ly": 550, "lg": 650, "i0": 500, "i9": 950, "i14": 1050, "ic": 750, "i45": 900, "i50": 600, "i53": 500, "i37": 600, "i31": 550, "i28": 550, "i26": 550, "e1": 950, "e2": 1350, "e3": 1000, "e4": 1000, "e5": 950};

function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}
const num = (v: unknown) => { try { const x = typeof v === "string" ? JSON.parse(v) : v; return typeof x === "number" ? x : Number(x) || 0; } catch { return 0; } };
const obj = (v: unknown) => { try { const x = typeof v === "string" ? JSON.parse(v) : v; return x && typeof x === "object" ? x : {}; } catch { return {}; } };

Deno.serve(async (req) => {
  const h = cors(req);
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...h, "Content-Type": "application/json" } });

  const auth = req.headers.get("authorization") || "";
  const { data: u, error: ue } = await db.auth.getUser(auth.replace(/^Bearer\s+/i, ""));
  if (ue || !u?.user) return json({ error: "not signed in" }, 401);
  const uid = u.user.id;

  let body: { action?: string; course?: string } = {};
  try { body = await req.json(); } catch { /* empty */ }
  const course = String(body.course || "");
  const price = PRICES[course];
  if (!price) return json({ error: "unknown course" }, 400);

  const { data: rows } = await db.from("leaf_unlocks").select("*").eq("user_id", uid).is("undone_at", null);
  const active = rows || [];
  const mine = active.find((r) => r.course_id === course);
  const { data: prog } = await db.from("progress").select("data").eq("user_id", uid).maybeSingle();
  const data = (prog?.data || {}) as Record<string, unknown>;

  if (body.action === "undo") {
    if (!mine) return json({ ok: true });
    const last = num(obj(data.last)[course]);
    if (last && last > new Date(mine.created_at).getTime()) return json({ error: "started" }, 409);
    await db.from("leaf_unlocks").update({ undone_at: new Date().toISOString() }).eq("id", mine.id);
    return json({ ok: true, refunded: mine.cost });
  }

  if (mine) return json({ ok: true, cost: mine.cost });
  if (active.length >= MAX) return json({ error: "limit", max: MAX }, 409);
  const spent = active.reduce((a, r) => a + (r.cost || 0), 0);
  const balance = num(data.pts) - spent;
  if (balance < price) return json({ error: "not enough", balance, price }, 409);
  const { error } = await db.from("leaf_unlocks").insert({ user_id: uid, course_id: course, cost: price });
  if (error) return json({ error: "save" }, 500);
  return json({ ok: true, cost: price, balance: balance - price });
});
