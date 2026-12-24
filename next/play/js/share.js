// Score cards and question cards for WhatsApp Status, TikTok and Instagram, plus challenge links.
export const MODES = { rush: '2-minute rush', survive: 'Survival', daily: 'Daily challenge', soc: 'Security desk', patrol: 'Patrol', open: 'Open city' };
const page = () => location.origin + location.pathname.replace(/index\.html$/, ''), F = 'Gabarito, "Trebuchet MS", sans-serif';
export const cleanName = s => String(s || '').replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 14);
export const shownUrl = () => page().replace(/^https?:\/\//, '').replace(/\/$/, '');
export const challengeUrl = (m, s, n, l) => `${page()}?m=${m}&s=${s}${l === 'pro' ? '&l=pro' : ''}${n ? '&by=' + encodeURIComponent(n) : ''}`, askUrl = id => `${page()}?ask=${id}`;
export function readLink() { const p = new URLSearchParams(location.search), m = p.get('m'), s = Math.floor(Number(p.get('s'))); return { ask: p.get('ask') || '', duel: MODES[m] && m !== 'open' && s > 0 && s < 1e7 ? { m, s, l: p.get('l') === 'pro' ? 'pro' : 'rookie', by: cleanName(p.get('by')) } : null }; }
export const today = () => new Date(Date.now() + 36e5).toISOString().slice(0, 10); // Lagos date, so everyone gets the same day
export function seeded(text) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15, h | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function wrap(g, text, w) { const out = []; let l = ''; for (const t of text.split(' ')) { if (l && g.measureText(l + ' ' + t).width > w) { out.push(l); l = t; } else l = l ? l + ' ' + t : t; } out.push(l); return out; }
function base(shot) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const g = c.getContext('2d'); g.fillStyle = '#06130f'; g.fillRect(0, 0, 1080, 1920);
  if (shot) { const k = Math.max(1080 / shot.width, 1920 / shot.height); g.drawImage(shot, (1080 - shot.width * k) / 2, (1920 - shot.height * k) / 2, shot.width * k, shot.height * k); } return [c, g];
}
function logo(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 11; g.strokeStyle = '#fff'; g.beginPath(); g.arc(46, 46, 30, 0, 7); g.stroke(); g.fillStyle = '#19c37d'; for (const e of [37, 55]) { g.beginPath(); g.arc(e, 40, 4.8, 0, 7); g.fill(); } g.strokeStyle = '#19c37d'; g.lineWidth = 9.5; g.stroke(new Path2D('M36 54Q46 64 56 54L82 82')); g.restore(); }
const text = (g, t, x, y, s, c, w = 800, al = 'center') => { g.font = `${w} ${s}px ${F}`; g.fillStyle = c; g.textAlign = al; g.fillText(t, x, y); };
const pill = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
function foot(g, line) { pill(g, 90, 1640, 900, 150, 44, '#19c37d'); text(g, line, 540, 1708, 50, '#04140d', 800); let s = 46; g.font = `800 ${s}px ${F}`; while (g.measureText(shownUrl()).width > 820) g.font = `800 ${--s}px ${F}`; text(g, shownUrl(), 540, 1764, s, '#04140d', 700); }

export function scoreCard(shot, o) {
  const [c, g] = base(shot); let q = g.createLinearGradient(0, 0, 0, 1920); q.addColorStop(0, '#06130fd9'); q.addColorStop(.3, '#06130f40'); q.addColorStop(.5, '#06130f66'); q.addColorStop(.72, '#06130ff2'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920);
  logo(g, 330, 96, 92); text(g, 'Padi Patrol', 434, 164, 66, '#fff', 900, 'left'); text(g, MODES[o.mode] + (o.day ? `, ${o.day}` : ''), 540, 268, 46, '#ffc53d', 700);
  if (o.name) text(g, `${o.name} scored`, 540, 1080, 58, '#fff', 700); g.shadowColor = '#000a'; g.shadowBlur = 30; text(g, o.score.toLocaleString('en'), 540, 1290, 230, '#ffc53d', 900); g.shadowBlur = 0; text(g, o.rank, 540, 1372, 54, '#7dffc4', 800);
  const w = 900 / o.stats.length; o.stats.forEach(([n, l], i) => { text(g, String(n), 90 + w * (i + .5), 1482, 64, '#fff', 800); text(g, l, 90 + w * (i + .5), 1530, 34, '#b9d2c7', 500); }); foot(g, 'Can you beat me? Play free'); return c;
}
export function askCard(shot, x, opts) {
  const [c, g] = base(shot); g.fillStyle = '#06130fb8'; g.fillRect(0, 0, 1080, 1920); logo(g, 330, 96, 92); text(g, 'Padi Patrol', 434, 164, 66, '#fff', 900, 'left'); text(g, 'What would you do?', 540, 280, 54, '#ffc53d', 800);
  let s = 66, L; do { g.font = `800 ${s}px ${F}`; L = wrap(g, x.t, 880); s -= 4; } while (L.length * (s + 14) > 560); s += 4; let y = 400; L.forEach(l => { text(g, l, 90, y, s, '#fff', 800, 'left'); y += s + 14; });
  const room = 1600 - y - 20, h = Math.min(210, room / opts.length - 24), col = ['#17728a', '#b56a00', '#c43d4b', '#4b55c4']; y += 6; opts.forEach((t, i) => { pill(g, 80, y, 920, h, 34, col[i]); pill(g, 104, y + h / 2 - 38, 76, 76, 20, '#0003'); text(g, 'ABCD'[i], 142, y + h / 2 + 18, 50, '#fff', 800); let z = 46, W; do { g.font = `700 ${z}px ${F}`; W = wrap(g, t, 760); z -= 3; } while (W.length * (z + 8) > h - 24); z += 3; W.forEach((l, k) => text(g, l, 210, y + h / 2 + z * .34 + (k - (W.length - 1) / 2) * (z + 6), z, '#fff', 700, 'left')); y += h + 24; });
  foot(g, 'Tap the link for the answer'); return c;
}
const blob = c => new Promise(r => c.toBlob(r, 'image/jpeg', .9));
// Fills el with the picture and the ways to send it
export async function shareSheet(el, canvas, msg, url, file) {
  const b = await blob(canvas), src = URL.createObjectURL(b), f = new File([b], file, { type: 'image/jpeg' }), full = `${msg} ${url}`; el.innerHTML = '<div class="shr"><img alt="The picture to share"><div class="shb"></div></div>'; el.querySelector('img').src = src; const box = el.querySelector('.shb');
  const btn = (t, fn, main) => { const k = document.createElement('button'); k.textContent = t; if (main) k.className = 'main'; k.onclick = () => fn(k); box.append(k); return k; }, copy = async (k, v) => { const was = k.textContent; try { await navigator.clipboard.writeText(v); k.textContent = 'Copied'; } catch { k.textContent = 'Could not copy'; } setTimeout(() => k.textContent = was, 1800); };
  const can = navigator.canShare?.({ files: [f] }); if (can) btn('Share picture', async () => { try { await navigator.share({ files: [f], text: full }); } catch { /* closed */ } }, true);
  btn('Save picture', () => { const a = document.createElement('a'); a.href = src; a.download = file; a.click(); }, !can); btn('Send on WhatsApp', () => window.open('https://wa.me/?text=' + encodeURIComponent(full), '_blank', 'noopener')); btn('Copy link', k => copy(k, full));
  const p = document.createElement('p'); p.textContent = 'For your Status: post the picture, and paste the link as the caption.'; box.append(p);
}
