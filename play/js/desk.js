// The Security desk: work through a shift of alerts the way an analyst does. Runs on the page, over the 3D city.
import { CASES } from './cases.js';
import { sfx } from './audio.js';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function openDesk(root, { easy, onEnd, onQuit }) {
  const S = { score: 0, damage: 0, first: 0, steps: 0, done: [], miss: [] }, t0 = Date.now(); let C = null, st = 0, tab = 0, tries = 0, seen, clock;
  root.replaceChildren(); root.hidden = false;
  const bar = el('header', 'dk-bar'), t = el('b', '', 'Security desk'), time = el('span', 'dk-time'), sc = el('span', 'dk-sc'), dm = el('div', 'dk-dm'), quit = el('button', '', 'Leave'); dm.innerHTML = '<span>Damage</span><div><i></i></div>'; bar.append(t, time, sc, dm, quit); const main = el('main', 'dk-main'); root.append(bar, main);
  quit.onclick = () => { clearInterval(clock); root.hidden = true; root.replaceChildren(); onQuit(); };
  const tickClock = () => { const s = Math.floor((Date.now() - t0) / 1000); time.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }; clock = setInterval(tickClock, 1000); tickClock();
  const stats = () => { sc.textContent = S.score.toLocaleString('en') + ' points'; dm.querySelector('i').style.width = S.damage + '%'; dm.classList.toggle('bad', S.damage >= 50); };
  const left = () => CASES.filter(c => !S.done.includes(c.id));

  function queue() {
    C = null; stats(); main.className = 'dk-main q'; main.replaceChildren(); const l = left(); if (!l.length) return finish();
    main.append(el('h2', '', S.done.length ? `${l.length} alert${l.length > 1 ? 's' : ''} left` : 'Your shift has started'), el('p', '', S.done.length ? 'Which one next? Open the most dangerous one first.' : `You are the security analyst on duty. ${l.length} alerts are waiting. Read them all, then open the most dangerous one first.`));
    const box = el('div', 'dk-q'); (seen ||= mix(CASES)).filter(c => l.includes(c)).forEach(c => { const b = el('button'); b.append(el('span', 'sev ' + c.sev.toLowerCase(), c.sev), el('b', '', c.title), el('span', 'as', c.asset), el('span', 'ab', c.about)); b.onclick = () => open(c); box.append(b); }); main.append(box); main.querySelector('button').focus({ preventScroll: true }); root.scrollTop = 0;
  }
  function open(c) { const top = Math.max(...left().map(x => x.urgent)), good = c.urgent === top; C = c; st = 0; tab = 0; tries = 0; if (good) S.score += 100; else S.damage = Math.min(100, S.damage + 4); sfx.play(good ? 'ring' : 'click'); draw(good ? 'Good choice. This is the most urgent alert here. +100' : 'Another alert was more urgent, so it did some damage while it waited.', good); }

  let evid, task;
  function draw(msg, good) {
    stats(); main.className = 'dk-main c'; main.replaceChildren(); evid = el('section', 'dk-ev'); task = el('section', 'dk-task'); main.append(evid, task); root.scrollTop = 0;
    const s = C.steps[st]; if (s?.k === 'line') tab = s.tab; evidence(); task.append(el('span', 'dk-case', `${C.title}`)); if (msg) task.append(el('p', 'dk-msg ' + (good ? 'g' : 'r'), msg)); if (!st) task.append(el('p', 'ab', C.about)); step(s);
  }
  function evidence() {
    const s = C.steps[st], pick = s?.k === 'line'; evid.replaceChildren(); const tb = el('div', 'dk-tabs'); C.tabs.forEach((x, i) => { const b = el('button', i === tab ? 'on' : '', x.n); b.onclick = () => { tab = i; sfx.play('click'); evidence(); }; tb.append(b); }); evid.append(tb); const T = C.tabs[tab], box = el('div', 'dk-log' + (T.text ? ' txt' : ''));
    if (T.text) box.textContent = T.text; else T.lines.forEach((l, i) => { const e = el(pick && s.tab === tab && !s.shut ? 'button' : 'div', 'ln'); e.append(el('i', '', String(i + 1)), el('span', '', l)); if (s?.hit?.includes(i) && s.tab === tab) e.classList.add('hit'); if (e.tagName === 'BUTTON') e.onclick = () => line(s, i, e); box.append(e); }); evid.append(box);
  }
  function step(s) {
    delete s.shut; delete s.hit; tries = 0; task.append(el('small', '', `Step ${st + 1} of ${C.steps.length}`), el('h2', '', s.q)); const a = el('div', 'dk-a'); task.append(a);
    if (s.k === 'line') a.append(el('p', 'dk-tip', 'Pick the line in the evidence.')); evidence();
    if (s.k === 'one') mix(s.o).forEach(o => { const b = el('button', '', o[0]); b.onclick = () => { b.disabled = true; if (o[1]) { b.classList.add('ok'); lock(a); win(s, o[2]); } else { b.classList.add('no'); lose(s, o[2], o[0]); } }; a.append(b); });
    if (s.k === 'many') { const on = new Set(); s.o.forEach((o, i) => { const b = el('button', 'tick', o[0]); b.setAttribute('aria-pressed', 'false'); b.onclick = () => { on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('on', on.has(i)); b.setAttribute('aria-pressed', on.has(i)); }; a.append(b); }); const go = el('button', 'main', 'Confirm'); go.onclick = () => { if (!on.size) return; const ok = s.o.every((o, i) => !!o[1] === on.has(i)); if (ok) { [...a.children].forEach((b, i) => s.o[i]?.[1] && b.classList.add('ok')); lock(a); win(s, s.why); } else { const miss = s.o.some((o, i) => o[1] && !on.has(i)), extra = s.o.some((o, i) => !o[1] && on.has(i)); lose(s, miss && extra ? 'One is missing, and one should not be there.' : miss ? 'Someone or something is missing.' : 'One of these should not be there.'); } }; a.append(go); }
    if (s.k === 'order') { const got = []; let list = mix(s.o); if (list.every((x, i) => x === s.o[i])) list = [list[1], list[0], ...list.slice(2)]; a.append(el('p', 'dk-tip', 'Tap them from first to last.')); list.forEach(o => { const b = el('button', 'ord'); b.append(el('i', '', ''), el('span', '', o)); b.onclick = () => { if (s.o[got.length] === o) { got.push(o); b.firstChild.textContent = got.length; b.classList.add('ok'); b.disabled = true; sfx.play('ring'); if (got.length === s.o.length) win(s, s.why); } else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); lose(s, 'Something else has to happen before that.'); } }; a.append(b); }); }
  }
  const lock = a => [...a.children].forEach(b => b.disabled = true);
  function line(s, i, e) { if (s.ok.includes(i)) { s.hit = s.ok; s.shut = true; evidence(); win(s, s.why); } else { e.classList.add('miss'); e.disabled = true; lose(s, s.no); } }
  function note(t, g) { task.querySelector('.dk-note')?.remove(); const n = el('div', 'dk-note ' + (g ? 'g' : 'r')); n.setAttribute('role', 'status'); n.append(el('b', '', g ? t[0] : 'Not quite'), el('p', '', t[1])); task.append(n); return n; }
  function lose(s, why, what) { tries++; S.damage = Math.min(100, S.damage + (s.k === 'one' ? 9 : 5)); stats(); sfx.play('wrong'); if (tries === 1) S.miss.push({ t: s.q, a: what ? `You chose: ${what}` : 'You needed another try', why }); note(['', why + (easy || tries > 1 ? ' Try again.' : '')], false).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  function win(s, why) { S.steps++; if (!tries) S.first++; const p = Math.max(50, 300 - tries * 100); S.score += p; stats(); sfx.play('right'); const n = note([`Right. +${p}`, why], true), b = el('button', 'main', st + 1 < C.steps.length ? 'Next step' : 'Close the case'); b.onclick = () => { st++; st < C.steps.length ? draw() : closeCase(); }; n.append(b); b.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  function closeCase() { S.done.push(C.id); S.score += 200; stats(); sfx.play('win'); main.className = 'dk-main e'; main.replaceChildren(el('h2', '', 'Case closed. +200'), el('p', 'big', C.end)); const u = el('div', 'dk-sk'); u.append(el('span', '', 'You practised:')); C.skills.forEach(k => u.append(el('b', '', k))); const b = el('button', 'main', left().length ? 'Back to the alerts' : 'End my shift'); b.onclick = queue; const f = el('button', '', 'End my shift now'); f.onclick = finish; const r = el('div', 'go'); r.append(b); if (left().length) r.append(f); main.append(u, r); b.focus(); root.scrollTop = 0; }
  function finish() { clearInterval(clock); S.score += Math.round((100 - S.damage) * 5 * S.done.length / CASES.length); S.secs = Math.round((Date.now() - t0) / 1000); root.hidden = true; root.replaceChildren(); onEnd(S); }
  queue(); return { S, get step() { return C?.steps[st]; }, close: () => clearInterval(clock) };
}
