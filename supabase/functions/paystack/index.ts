// QuizPadi — trainer subscriptions with Paystack.
//   POST ?action=init     (signed-in trainer) → Paystack checkout link at today's price
//   POST ?action=verify   {reference}        → confirms a payment and adds 30 days (monthly) or 365 days (yearly)
//   POST ?action=webhook  (Paystack)          → same, signed with the secret key
//   POST ?action=pack_init {pack_id, kind}     → checkout for a practice pack (kind "unlock", default), the cheaper short unlock (kind "starter")
//                                              or one extra star-test attempt (kind "retake")
//   POST ?action=pack_verify {reference}       → confirms a pack payment and unlocks the pack
// Secrets (set by the account owner in Supabase): PAYSTACK_SECRET_KEY, and optionally PAYSTACK_TEST_SECRET_KEY
// (sk_test_...) so the admin can run the whole checkout in Paystack test mode with no real money.
import { createClient } from "npm:@supabase/supabase-js@2";

const SK = Deno.env.get("PAYSTACK_SECRET_KEY") ?? "";
const SKT = Deno.env.get("PAYSTACK_TEST_SECRET_KEY") ?? "";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ALLOWED = ["https://quizpadi.com", "https://www.quizpadi.com", "https://coachay.ng", "https://www.coachay.ng", "http://localhost:8765"];
const PURPOSE = "coachay_quiz_trainer";
const PACK = "quizpadi_pack";

function cors(req: Request) {
  const o = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(o) ? o : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
}
// Send the trainer back to the site they paid from (coachay.ng/quiz or quizpadi.com).
function backTo(req: Request, page = "host.html") {
  const o = req.headers.get("origin") ?? "";
  if (!ALLOWED.includes(o)) return `https://quizpadi.com/${page}`;
  return /coachay\.ng$|localhost:8765$/.test(o) ? `${o}/quiz/${page}` : `${o}/${page}`;
}
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

async function paystack(path: string, init?: RequestInit, key = SK) {
  const r = await fetch("https://api.paystack.co" + path, { ...init, headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" } });
  return await r.json();
}

// Check a transaction with Paystack and, if it is a genuine trainer payment, add 30 or 365 days.
async function settle(reference: string, test = false) {
  const v = await paystack(`/transaction/verify/${encodeURIComponent(reference)}`, undefined, test ? SKT : SK);
  const d = v?.data;
  if (!v?.status || !d) return { ok: false, error: "Payment not found." };
  if (d.status !== "success") return { ok: false, error: `Payment ${d.status ?? "not completed"}.` };
  const m = typeof d.metadata === "string" ? JSON.parse(d.metadata || "{}") : (d.metadata ?? {});
  if (m.purpose !== PURPOSE || !m.email) return { ok: false, error: "Not a QuizPadi payment." };
  if (Number(d.amount) !== Number(m.expected)) return { ok: false, error: "Amount does not match." };
  const { data, error } = await db.rpc("qz_apply_payment", { p_email: m.email, p_ref: d.reference, p_amount: Number(d.amount) / 100,
    p_currency: test ? "TEST" : (d.currency ?? "NGN"), p_channel: d.channel ?? null, p_raw: { id: d.id, paid_at: d.paid_at, customer: d.customer?.email, gateway_response: d.gateway_response, period: m.period ?? "month" },
    p_days: Number(m.days) === 365 ? 365 : 30 });
  if (error) return { ok: false, error: error.message };
  return data;
}

// Same checks for a practice-pack payment; unlocks the pack for its access period.
async function settlePack(reference: string, test = false) {
  const v = await paystack(`/transaction/verify/${encodeURIComponent(reference)}`, undefined, test ? SKT : SK);
  const d = v?.data;
  if (!v?.status || !d) return { ok: false, error: "Payment not found." };
  if (d.status !== "success") return { ok: false, error: `Payment ${d.status ?? "not completed"}.` };
  const m = typeof d.metadata === "string" ? JSON.parse(d.metadata || "{}") : (d.metadata ?? {});
  if (m.purpose !== PACK || !m.email || !m.pack_id) return { ok: false, error: "Not a practice pack payment." };
  if (Number(d.amount) !== Number(m.expected)) return { ok: false, error: "Amount does not match." };
  const { data, error } = await db.rpc("qz_apply_pack_payment", { p_email: m.email, p_ref: d.reference, p_pack: m.pack_id, p_amount: Number(d.amount) / 100,
    p_currency: test ? "TEST" : (d.currency ?? "NGN"), p_channel: d.channel ?? null, p_raw: { id: d.id, paid_at: d.paid_at, customer: d.customer?.email, gateway_response: d.gateway_response },
    p_kind: m.kind === "retake" ? "retake" : m.kind === "starter" ? "starter" : "unlock" });
  if (error) return { ok: false, error: error.message };
  return data;
}

async function hmac512(key: string, body: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-512" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(body));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  const action = new URL(req.url).searchParams.get("action");
  if (!SK) return json(req, { error: "Payments are not switched on yet. Please try again later." }, 503);

  if (action === "webhook") {
    const raw = await req.text();
    if ((await hmac512(SK, raw)) !== req.headers.get("x-paystack-signature")) return new Response("bad signature", { status: 401 });
    const ev = JSON.parse(raw);
    if (ev?.event === "charge.success" && ev?.data?.reference) {
      let md = ev.data.metadata; if (typeof md === "string") { try { md = JSON.parse(md); } catch { md = {}; } }
      if (md?.purpose === PACK) await settlePack(ev.data.reference); else await settle(ev.data.reference);
    }
    return new Response("ok");
  }

  // Everything else needs a signed-in user
  const jwt = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: u } = await db.auth.getUser(jwt);
  const email = u?.user?.email?.toLowerCase();
  if (!email) return json(req, { error: "Please sign in again." }, 401);
  const body = await req.json().catch(() => ({}));
  // Test mode: admin only, needs the Paystack test key. Uses Paystack's test cards, so no real money moves.
  let test = false;
  if (body?.test) {
    const { data: st } = await db.rpc("qz_trainer_state", { e: email });
    if (!st?.admin) return json(req, { error: "Test checkout is for the QuizPadi admin only." }, 403);
    if (!SKT) return json(req, { error: "Add PAYSTACK_TEST_SECRET_KEY (sk_test_...) in Supabase secrets to use test checkout." }, 503);
    test = true;
  }

  if (action === "init") {
    const yearly = body?.period === "year";
    const { data: price } = await db.rpc("qz_price_for", { e: email });
    if (!price) return json(req, { error: "Could not read the price. Please try again." }, 502);
    if (yearly && !price.yearly) return json(req, { error: "Your price is monthly only. Please pick the monthly plan." }, 400);
    const naira = Number(yearly ? price.yearly : price.amount);
    const days = yearly ? Number(price.yearly_days) : Number(price.days);
    const kobo = Math.round(naira * 100);
    const label = `${yearly ? "Yearly" : "Monthly"}${price.founder ? " · Founding trainer price" : ""}`;
    const r = await paystack("/transaction/initialize", { method: "POST", body: JSON.stringify({
      email, amount: kobo, currency: "NGN", callback_url: backTo(req),
      metadata: { purpose: PURPOSE, email, expected: kobo, days, period: yearly ? "year" : "month", plan: label, test,
        custom_fields: [{ display_name: "Plan", variable_name: "plan", value: `QuizPadi trainer · ${label} · ${days} days · ₦${naira.toLocaleString()}` }] } }) }, test ? SKT : SK);
    if (!r?.status) return json(req, { error: r?.message ?? "Could not start the payment." }, 502);
    return json(req, { url: r.data.authorization_url, reference: r.data.reference });
  }

  if (action === "pack_init") {
    const retake = body?.kind === "retake", starter = body?.kind === "starter";
    const { data: k } = await db.from("qz_packs").select("id,title,price_ngn,access_days,published,prereq,level,retake_ngn,is_free,starter_ngn,starter_days,starter_attempts").eq("id", String(body?.pack_id ?? "")).maybeSingle();
    if (!k || (!k.published && !test)) return json(req, { error: "This practice pack isn't available." }, 404);
    if (k.is_free) return json(req, { error: "This level is free." }, 400);
    if (starter && !k.starter_ngn) return json(req, { error: "This level has no 7-day option." }, 400);
    // Star levels: you must pass the level below before paying for the next one.
    if (k.prereq && !test) {
      const { data: c } = await db.from("qz_cards").select("id").eq("pack_id", k.prereq).eq("email", email).limit(1);
      if (!c?.length) return json(req, { error: "Pass the level before this one first." }, 400);
    }
    if (retake) {
      const { data: a } = await db.from("qz_pack_access").select("until").eq("pack_id", k.id).eq("email", email).maybeSingle();
      if (!a || new Date(a.until) <= new Date()) return json(req, { error: "Unlock this level first. Extra attempts are for unlocked levels." }, 400);
    }
    const naira = retake ? Number(k.retake_ngn || 1000) : starter ? Number(k.starter_ngn) : Number(k.price_ngn);
    const kobo = Math.round(naira * 100);
    const label = retake ? `${k.title} · 1 extra star-test attempt · ₦${naira.toLocaleString()}`
      : `${k.title} · ${starter ? k.starter_days : k.access_days} days · ₦${naira.toLocaleString()}`;
    const r = await paystack("/transaction/initialize", { method: "POST", body: JSON.stringify({
      email, amount: kobo, currency: "NGN", callback_url: backTo(req, `practice.html?pack=${k.id}`),
      metadata: { purpose: PACK, email, pack_id: k.id, expected: kobo, test, kind: retake ? "retake" : starter ? "starter" : "unlock",
        custom_fields: [{ display_name: "Practice pack", variable_name: "pack", value: label }] } }) }, test ? SKT : SK);
    if (!r?.status) return json(req, { error: r?.message ?? "Could not start the payment." }, 502);
    return json(req, { url: r.data.authorization_url, reference: r.data.reference });
  }

  if (action === "pack_verify") {
    const reference = body?.reference;
    if (!reference) return json(req, { error: "Missing reference." }, 400);
    const out = await settlePack(String(reference), test);
    return json(req, out, (out as { ok?: boolean }).ok ? 200 : 400);
  }

  if (action === "verify") {
    const reference = body?.reference;
    if (!reference) return json(req, { error: "Missing reference." }, 400);
    const out = await settle(String(reference), test);
    return json(req, out, (out as { ok?: boolean }).ok ? 200 : 400);
  }
  return json(req, { error: "Unknown action." }, 400);
});
