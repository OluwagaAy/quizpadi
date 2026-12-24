// The weekly top 3. If the network is down, the game simply plays without it.
const API = 'https://fxxnqdrmankpogtuiuqe.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_gQV1yRqkXvhnqIzQOS8srQ_vHF7bGYS';
const device = () => { try { let d = localStorage.getItem('padipatrol.device'); if (!d) localStorage.setItem('padipatrol.device', d = crypto.randomUUID()); return d; } catch { return null; } };
async function call(fn, body = {}) { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: c.signal }), j = await r.json().catch(() => null); if (!r.ok) throw Object.assign(new Error(j?.message || 'Something went wrong. Try again.'), { known: j?.code === 'P0001' }); return j; } finally { clearTimeout(t); } }
export const topThree = () => call('qz_game_top').catch(() => null);
export const startRun = () => { const d = device(); return d ? call('qz_game_start', { p_device: d }).catch(() => null) : Promise.resolve(null); };
export async function sendRun(run, name, score) { try { return await call('qz_game_submit', { p_run: run, p_device: device(), p_name: name, p_score: score }); } catch (e) { throw new Error(e.known ? e.message : 'Could not send it. Check your network and try again.'); } }
