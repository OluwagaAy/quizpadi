import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildCity, SITES, U, COL, collide, heightAt, inside, LAND } from './city.js';
import { makeHero } from './hero.js';
import { makeFx } from './fx.js';
import { makeBug, makeCore, makeBoss } from './foes.js';
import { BANK, LETTERS } from './questions.js';
import { sfx } from './audio.js';

const $ = id => document.getElementById(id), body = document.body, TEST = /[?&]test/.test(location.search);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, coarse = matchMedia('(pointer:coarse)').matches; if (coarse) body.classList.add('touch');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem('padipatrol.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('padipatrol.' + k, JSON.stringify(v)); } catch { /* private mode */ } } };

// ---------- renderer ----------
let ren;
try { ren = new THREE.WebGLRenderer({ canvas: $('view'), antialias: !coarse, powerPreference: 'high-performance' }); }
catch { $('loadt').textContent = 'This device or browser cannot show 3D graphics. Try the latest Chrome, Edge or Safari, and check that hardware acceleration is on.'; throw new Error('no webgl'); }
ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, .3, 5000); scene.fog = new THREE.FogExp2(COL.fog, .0011);
const sun = new THREE.DirectionalLight('#ffc48a', 3.1); sun.position.copy(U.uSun.value).multiplyScalar(100).setY(45); const rim = new THREE.DirectionalLight('#7fd6e8', 1.5); rim.position.set(60, 40, 60);
scene.add(sun, rim, new THREE.HemisphereLight('#8fb9c4', '#7a4a3c', 1.25));
let comp, bloom, q = store.get('q') ?? (coarse ? 1 : 2);
function quality() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, [1, 1.35, 1.75][q]); ren.setPixelRatio(pr); ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  comp?.dispose(); comp = null; if (!q) return;
  comp = new EffectComposer(ren, new THREE.WebGLRenderTarget(w * pr, h * pr, { type: THREE.HalfFloatType, samples: q > 1 ? 4 : 0 })); comp.setPixelRatio(pr); comp.setSize(w, h);
  comp.addPass(new RenderPass(scene, cam)); bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .42, .55, .92); comp.addPass(bloom); comp.addPass(new OutputPass());
}
addEventListener('resize', quality);

// ---------- world ----------
let city, hero, fx, core, boss, foeMat; const bugs = [], bolts = [], orbs = [], coins = [];
const P = V(0, 90, 60), vel = V(); let yaw = Math.PI * .15, pitch = 0, camYaw = yaw, shake = 0, fov = 62, camP = V();
const S = { mode: 'menu', lvl: 'rookie', idx: -1, order: [], score: 0, streak: 0, city: 100, shield: 100, asked: 0, right: 0, missed: [], need: 2, got: 0, used: new Set(), bag: [], t: 0, best: 0, stopped: 0 };
let phase = 'none', phaseT = 0, auto = false, site = null, anchor = V(), slow = 1, paused = false, down = 0, cool = 0, inv = 0, keysT = 14;
const show = (...c) => { body.className = [coarse || body.classList.contains('touch') ? 'touch' : '', ...c].join(' ').trim(); };
let toastT; const toast = (t, c = '', ms = 2300) => { const e = $('toast'); e.textContent = t; e.className = 'on ' + c; clearTimeout(toastT); toastT = setTimeout(() => e.className = c, ms); };

const boltGeo = new THREE.CapsuleGeometry(.2, 2.4, 4, 8).rotateX(Math.PI / 2), boltMat = new THREE.MeshBasicMaterial({ color: '#3dffb0', fog: false }); boltMat.color.multiplyScalar(2.6);
const orbGeo = new THREE.SphereGeometry(.8, 12, 10), orbMat = new THREE.MeshStandardMaterial({ color: '#5c0010', emissive: '#ff1030', emissiveIntensity: .75, roughness: .25, fog: false });
const coinGeo = new THREE.TorusGeometry(4.2, .38, 12, 44), coinMat = new THREE.MeshBasicMaterial({ color: '#ffc53d' }); coinMat.color.multiplyScalar(1.6);

function spawnBug(at, r) { const m = makeBug(foeMat); m.scale.setScalar(1.35); scene.add(m); bugs.push({ m, hp: 3, a: Math.random() * 6.28, r: r * (.8 + Math.random() * .5), y: (Math.random() - .5) * 13, v: (.35 + Math.random() * .4) * (Math.random() < .5 ? -1 : 1), t: 1.5 + Math.random() * 3, at, in: 0 }); }
const drop = (list, i) => { scene.remove(list[i].m); list.splice(i, 1); };
const clear = () => { for (const l of [bugs, bolts, orbs, coins]) while (l.length) drop(l, 0); };
function coinTrail(to) { while (coins.length) drop(coins, 0); const from = P.clone(), n = 6, side = V(to.z - from.z, 0, from.x - to.x).normalize(); for (let i = 1; i <= n; i++) { const t = i / (n + 1), p = from.clone().lerp(to, t).addScaledVector(side, Math.sin(t * 6.28) * 30); p.y = Math.max(heightAt(p.x, p.z, 8) + 14, from.y * (1 - t) + to.y * t + Math.sin(t * 3.14) * 24); const m = new THREE.Mesh(coinGeo, coinMat); m.position.copy(p); m.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); scene.add(m); coins.push({ m }); } }

// ---------- mission flow ----------
function begin(free) {
  sfx.start(); clear(); boss.g.visible = core.g.visible = false; U.uAtk.value.set(0, 0, 0, 0); U.uHeal.value.set(0, 0, 0, 0); S.lvl = document.querySelector('[name=lvl]:checked').value; store.set('lvl', S.lvl);
  Object.assign(S, { mode: free ? 'free' : 'patrol', idx: -1, order: shuffle(SITES.map(s => s.id)).slice(0, 5), score: 0, streak: 0, city: 100, shield: 100, asked: 0, right: 0, missed: [], used: new Set(), bag: [], t: 0, stopped: 0 });
  P.set(-150, 120, 40); vel.set(0, 0, 0); yaw = camYaw = -1.9; pitch = 0; auto = false; paused = false; slow = 1; phase = 'none'; keysT = 14; $('keys').style.opacity = 1; $('panel').hidden = $('quiz').hidden = true; show('fly'); camP.copy(P).add(V(0, 5, 12)); $('view').focus?.();
  $('guide').hidden = !!free; $('bars').hidden = !!free; $('mission').hidden = !!free; sfx.tense(0);
  if (free) { toast('The sky is yours'); freeCoins(); } else nextSite();
}
function freeCoins() { while (coins.length < 14) { const x = (Math.random() - .5) * 1000, z = (Math.random() - .5) * 1000, m = new THREE.Mesh(coinGeo, coinMat); m.position.set(x, heightAt(x, z, 8) + 15 + Math.random() * 45, z); m.rotation.y = Math.random() * 3; scene.add(m); coins.push({ m }); } }
function nextSite() {
  S.idx++; S.got = 0; S.need = 2; if (S.idx >= S.order.length) return bossTime();
  site = SITES.find(s => s.id === S.order[S.idx]); anchor.set(site.x, site.top + 16, site.z); core.g.position.copy(anchor); core.g.visible = true; core.shield.visible = true; U.uAtk.value.set(site.x, 0, site.z, 6); phase = 'travel'; phaseT = 0;
  for (let i = 0; i < 3 + S.idx; i++) spawnBug(anchor, 17); coinTrail(anchor); sfx.play('alarm'); toast(S.idx ? 'New attack' : 'The city is under attack', 'bad', 2200); hudMission();
}
function bossTime() { site = null; anchor.set(-190, 88, 0); boss.g.position.set(-190, -30, 0); boss.g.visible = true; core.g.visible = false; S.need = 3; phase = 'boss'; phaseT = 0; S.bossHp = 16; U.uAtk.value.set(-190, 0, 0, 20); sfx.tense(1); sfx.play('alarm'); toast('The Botmaster is here', 'bad', 3400); for (let i = 0; i < 3; i++) spawnBug(anchor, 30); hudMission(); }
function hudMission() {
  if (phase === 'boss') { $('mname').textContent = 'The Botmaster'; $('mtext').textContent = bugs.length ? `Blast the bugs first. They protect him. ${bugs.length} left` : 'Blast him until his shield breaks.'; $('mbar').firstElementChild.style.width = S.bossHp / 16 * 100 + '%'; return; }
  if (!site) return; const n = 3 + S.idx; if (phase === 'healed') { $('mname').textContent = `${site.place} is safe`; $('mtext').textContent = `${S.stopped} of 6 attacks stopped`; $('mbar').firstElementChild.style.width = 0; return; } $('mname').textContent = `${site.name} at ${site.place}`; $('mtext').textContent = phase === 'travel' ? site.line : bugs.length ? `Blast the bugs. ${bugs.length} left` : 'Shield down. Time for the question.'; $('mbar').firstElementChild.style.width = Math.min(1, bugs.length / n) * 100 + '%';
}
function solved() {
  const p = anchor.clone(); fx.burst(p, '#19c37d', 110, 46, 1.5); fx.burst(p, '#ffc53d', 60, 30, 1.2); fx.ring(p, '#19c37d', 60, true); fx.ring(p, '#ffffff', 34); sfx.play('win'); S.stopped++; S.score += 300; S.city = Math.min(100, S.city + 6);
  core.g.visible = false; U.uHeal.value.set(site.x, 1, site.z, 0); U.uAtk.value.w = 0; phase = 'healed'; phaseT = 0; toast('Attack stopped', 'good', 2600);
}
function finish(won) {
  phase = 'done'; auto = false; sfx.tense(0); show(); const acc = S.asked ? Math.round(S.right / S.asked * 100) : 0; if (won) S.score += Math.round(S.city) * 5;
  const key = 'best.' + S.lvl, old = store.get(key) || 0, rec = S.score > old; if (rec) store.set(key, S.score);
  const miss = [...new Map(S.missed.map(m => [m.t, m])).values()];
  panel(won ? 'The city is safe' : 'The city went dark', el => {
    el.innerHTML = `<div class="big"></div><p></p><div class="row"><span><b>${S.right} of ${S.asked}</b>questions right</span><span><b>${S.stopped} of 6</b>attacks stopped</span><span><b>${acc}%</b>accuracy</span></div>`;
    el.querySelector('.big').textContent = S.score.toLocaleString('en'); el.querySelector('p').textContent = rec ? 'New best score on this device.' : `Your best is ${old.toLocaleString('en')}.`;
    if (miss.length) { const d = document.createElement('details'); d.open = miss.length < 4; d.innerHTML = '<summary>Go over what you missed</summary><ul></ul>'; miss.forEach(m => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = m.a + '. '; li.append(m.t + ' ', b, m.why); d.lastChild.append(li); }); el.append(d); }
    const a = document.createElement('p'); a.innerHTML = 'Want more practice? <a href="https://quizpadi.com/free" target="_blank" rel="noopener">Try the free questions on QuizPadi</a>'; el.append(a);
  }, [['Play again', () => begin(false), 1], ['Copy my score', async e => { try { await navigator.clipboard.writeText(`I scored ${S.score} on Padi Patrol and stopped ${S.stopped} cyber attacks (${acc}% right). Can you beat me? https://quizpadi.com/play`); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Could not copy'; } }], ['Main menu', menu]]);
}
function menu() { clear(); S.mode = 'menu'; phase = 'none'; auto = false; paused = false; core.g.visible = boss.g.visible = false; U.uAtk.value.w = 0; $('panel').hidden = $('quiz').hidden = true; sfx.tense(0); show('menu'); best(); }
const best = () => { const b = store.get('best.' + document.querySelector('[name=lvl]:checked').value); $('best').textContent = b ? `Your best: ${b.toLocaleString('en')}` : ''; };
function panel(title, fill, acts) { $('ph').textContent = title; $('pb').replaceChildren(); fill($('pb')); $('pa').replaceChildren(...acts.map(([t, f, m]) => { const b = document.createElement('button'); b.textContent = t; if (m) b.className = 'main'; b.onclick = e => { sfx.play('click'); f(e); }; return b; })); $('panel').hidden = false; $('pa').firstElementChild.focus(); }
const helpHtml = () => `<p>Fly to the red beam, blast the bugs, then answer two questions to stop the attack. Stop five attacks and the Botmaster appears.</p><dl>${(body.classList.contains('touch') ? [['Left circle', 'Fly and turn'], ['Drag the sky', 'Look around'], ['Up, Down', 'Climb or drop'], ['Blast', 'Hold it. It aims for you']] : [['<kbd>W</kbd> <kbd>S</kbd>', 'Fly forward or back'], ['<kbd>A</kbd> <kbd>D</kbd>', 'Turn (arrow keys work too)'], ['<kbd>Space</kbd> <kbd>Shift</kbd>', 'Climb or drop'], ['<kbd>E</kbd>', 'Boost'], ['<kbd>F</kbd> or click', 'Hold to blast. It aims for you'], ['Drag the mouse', 'Look around'], ['<kbd>G</kbd>', 'Fly to the attack for me'], ['<kbd>P</kbd> <kbd>M</kbd>', 'Pause, sound']]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p>Gold rings give points and refill your shield. Quick, correct answers in a row score more. If the city bar runs out, the hackers win.</p>`;
function pause(v = !paused) { if (body.className.indexOf('fly') < 0 || phase === 'done' || (v && !$('quiz').hidden)) return; paused = v; sfx.pause(v); if (!v) { $('panel').hidden = true; return; } keys.clear(); panel('Paused', el => el.innerHTML = helpHtml(), [['Keep flying', () => pause(false), 1], [`Graphics: ${['Fast', 'Balanced', 'Best'][q]}`, e => { q = (q + 1) % 3; store.set('q', q); autoQ = false; quality(); e.target.textContent = `Graphics: ${['Fast', 'Balanced', 'Best'][q]}`; }], ['Main menu', () => { pause(false); menu(); }]]); }

// ---------- questions ----------
let cur = null;
function pick(topic) { const all = BANK[topic][S.lvl]; let left = all.filter(x => !S.used.has(x)); if (!left.length) { all.forEach(x => S.used.delete(x)); left = all.filter(x => x !== cur?.x); } const x = left[Math.floor(Math.random() * left.length)]; S.used.add(x); return x; }
function ask() {
  const topic = phase === 'boss' ? 'boss' : site.id, x = pick(topic); if (!S.bag.length) S.bag = shuffle([0, 1, 2, 3]); const spot = S.bag.pop(), list = shuffle(x.w.slice()).map(w => ({ t: w[0], no: w[1] })); list.splice(spot, 0, { t: x.a });
  cur = { x, list, spot, t: 0, done: false }; keys.clear(); touchFire = false; auto = false; body.classList.add('ask'); sfx.play('open');
  $('qk').textContent = phase === 'boss' ? 'Botmaster question' : `${site.name} question`; $('qn').textContent = `${S.got} of ${S.need} solved`; $('qt').textContent = x.t; $('fb').replaceChildren(); $('next').hidden = true; $('qtime').hidden = false;
  $('opts').replaceChildren(...list.map((o, i) => { const b = document.createElement('button'), k = document.createElement('b'), s = document.createElement('span'); k.textContent = LETTERS[i]; s.textContent = o.t; b.append(k, s); b.onclick = () => answer(i); return b; })); $('quiz').hidden = false; $('quiz').scrollTop = 0;
}
function answer(i) {
  if (!cur || cur.done) return; cur.done = true; const ok = i === cur.spot, { x, list } = cur, bs = [...$('opts').children]; bs.forEach(b => b.disabled = true); bs[cur.spot].classList.add('ok'); if (!ok) bs[i].classList.add('no'); S.asked++; $('qtime').hidden = true;
  const line = (tag, t, c) => { const e = document.createElement(tag); if (c) e.className = c; e.textContent = t; return e; }, fb = $('fb');
  if (ok) { S.right++; S.got++; S.streak++; const speed = Math.max(0, Math.round((1 - cur.t / 20) * 100)), mult = Math.min(3, 1 + (S.streak - 1) * .5), pts = Math.round((200 + speed) * mult); S.score += pts; fb.append(line('strong', `Correct. +${pts}`, 'g'), line('p', x.why)); sfx.play('right'); $('qn').textContent = `${S.got} of ${S.need} solved`; }
  else { S.streak = 0; S.city = Math.max(0, S.city - 12); S.missed.push(x); fb.append(line('strong', `Not this time. The answer is ${LETTERS[cur.spot]}.`, 'r')); const ul = document.createElement('ul'); list.forEach((o, k) => { const li = document.createElement('li'); li.append(line('b', LETTERS[k] + '. '), k === cur.spot ? x.why : o.no); ul.append(li); }); fb.append(ul, line('p', 'Tip: ' + x.tip, 'tip')); sfx.play('wrong'); shake = 1; }
  $('next').hidden = false; $('next').focus({ preventScroll: true }); if (!ok || innerHeight < 700) $('next').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
}
function proceed() {
  if (!cur?.done) return; const ok = !cur || $('fb').querySelector('.g'); $('quiz').hidden = true; body.classList.remove('ask'); cur = { x: cur.x }; if (S.city <= 0) return finish(false);
  if (phase === 'boss') { if (S.got >= S.need) { phase = 'bossdead'; phaseT = 0; toast('Direct hit', 'good'); sfx.play('win'); } else { S.bossHp = 16; phaseT = 0; if (ok) { fx.burst(anchor, '#ff3552', 80, 40, 1.6); sfx.play('boom'); toast('He is weaker. Hit him again', 'good'); } else toast('His shield is back up', 'bad'); for (let i = 0; i < 2; i++) spawnBug(anchor, 30); } hudMission(); return; }
  if (S.got >= S.need) solved(); else { phase = 'open'; phaseT = -.2; if (!ok) { spawnBug(anchor, 15); phase = 'fight'; toast('One more bug got in', 'bad'); } } hudMission();
}
$('next').onclick = proceed;

// ---------- input ----------
const keys = new Set(), map = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', Space: 'up', ShiftLeft: 'down', ShiftRight: 'down', KeyC: 'down', KeyE: 'boost', KeyF: 'fire' }, stick = { x: 0, y: 0, id: null };
let touchFire = false, drag = null, mouseFire = false;
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const inQuiz = !$('quiz').hidden;
  if (inQuiz) { const n = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3, KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3 }[e.code]; if (n !== undefined && !e.repeat && cur.t > .35) answer(n); return; }
  if (e.code === 'KeyP' || e.code === 'Escape') { if (!e.repeat) pause(); return; } if (e.code === 'KeyM' && !e.repeat) return sound();
  if (!body.classList.contains('fly') || paused) return; if (e.code === 'KeyG' && !e.repeat) return guide(); if (map[e.code]) { keys.add(map[e.code]); e.preventDefault(); if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur(); }
});
addEventListener('keyup', e => keys.delete(map[e.code])); addEventListener('blur', () => { keys.clear(); mouseFire = touchFire = false; if (body.classList.contains('fly') && !TEST) pause(true); });
const view = $('view');
view.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') body.classList.add('touch'); drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; view.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') mouseFire = true; });
view.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId || !body.classList.contains('fly')) return; const k = e.pointerType === 'touch' ? .0062 : .0038; yaw -= (e.clientX - drag.x) * k; pitch = clamp(pitch - (e.clientY - drag.y) * k, -1, .9); if (Math.abs(e.clientX - drag.x) > 1) auto = false; drag.x = e.clientX; drag.y = e.clientY; });
const up = e => { if (drag?.id === e.pointerId) { drag = null; mouseFire = false; } }; view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up); view.addEventListener('contextmenu', e => e.preventDefault());
const st = $('stick'), nub = st.firstElementChild, mv = e => { const r = st.getBoundingClientRect(), R = r.width * .36; let x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; const l = Math.hypot(x, y); if (l > R) { x *= R / l; y *= R / l; } stick.x = x / R; stick.y = -y / R; nub.style.transform = `translate(${x}px,${y}px)`; auto = false; };
st.addEventListener('pointerdown', e => { stick.id = e.pointerId; st.setPointerCapture(e.pointerId); mv(e); }); st.addEventListener('pointermove', e => e.pointerId === stick.id && mv(e)); for (const n of ['pointerup', 'pointercancel']) st.addEventListener(n, () => { stick.id = null; stick.x = stick.y = 0; nub.style.transform = ''; });
for (const b of $('btns').children) { const k = b.dataset.k; b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); keys.add(k); }); for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => keys.delete(k)); }
const guide = () => { if (S.mode !== 'patrol' || !['travel', 'fight', 'open', 'boss'].includes(phase)) return; auto = !auto; if (auto) toast('Autopilot on', '', 1200); };
const sound = () => { $('bsound').textContent = sfx.toggle() ? 'Sound on' : 'Sound off'; };
$('guide').onclick = e => { e.currentTarget.blur(); guide(); }; $('bpause').onclick = () => pause(true); $('bsound').onclick = e => { e.currentTarget.blur(); sound(); }; $('play').onclick = () => begin(false); $('free').onclick = () => begin(true); $('how').onclick = () => panel('How to play', el => el.innerHTML = helpHtml(), [['Got it', () => $('panel').hidden = true, 1]]);
document.querySelectorAll('[name=lvl]').forEach(r => r.onchange = best);

// ---------- the frame ----------
const F = V(), T = V(), W = V(), R = V(), tmp = V(); let slowF = 0, frames = 0, acc = 0, autoQ = true, last = 0, rt = 0;
function target() { let b = null, bs = .55; const c = [...bugs.map(x => x.m.position)]; if (phase === 'boss' && !bugs.length) c.push(boss.g.position); for (const p of c) { T.subVectors(p, P); const d = T.length(); if (d > 150) continue; const s = T.dot(F) / d - d * .0012; if (s > bs) { bs = s; b = p; } } return b; }
function fire() { cool = .15; hero.fire(); const t = target(), m = new THREE.Mesh(boltGeo, boltMat); m.position.copy(hero.muzzle); const d = t ? tmp.subVectors(t, hero.muzzle).normalize().clone() : F.clone(); m.lookAt(tmp.copy(m.position).add(d)); scene.add(m); bolts.push({ m, d, t: 1.3, aim: t }); sfx.play('shot'); }
function harm(n) { if (inv > 0) return; S.shield -= n; inv = .5; shake = Math.max(shake, .6); $('hurt').style.opacity = .8; sfx.play('hurt'); if (S.shield <= 0) { down = 2.2; S.shield = 100; S.score = Math.max(0, S.score - 100); fx.burst(P, '#6fe3ff', 70, 26); sfx.play('boom'); toast('Shield broken. Restarting', 'bad'); } }

function sim(dt) {
  S.t += dt; phaseT += dt; cool -= dt; inv -= dt; down -= dt; const on = k => keys.has(k), can = down <= 0;
  let f = (on('f') ? 1 : 0) - (on('b') ? 1 : 0) + stick.y, tr = (on('l') ? 1 : 0) - (on('r') ? 1 : 0) - stick.x * .95, li = (on('up') ? 1 : 0) - (on('down') ? 1 : 0), bo = on('boost'); f = clamp(f, -1, 1);
  if (f || tr || li) { if (auto && (f || tr)) auto = false; }
  const goal = phase === 'boss' ? boss.g.position : anchor;
  if (auto) {
    T.subVectors(goal, P); const flat = Math.hypot(T.x, T.z), want = Math.atan2(-T.x, -T.z); let d = Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw)); tr = clamp(d * 2.2, -1, 1);
    const stop = phase === 'boss' ? 62 : 36; f = flat > stop ? (Math.abs(d) < .7 ? 1 : .1) : flat < stop - 10 ? -.5 : 0; bo = flat > 170 && Math.abs(d) < .3; let wantY = goal.y + 3; for (let k = 12; k < Math.min(flat, 120); k += 12) wantY = Math.max(wantY, heightAt(P.x - Math.sin(yaw) * k, P.z - Math.cos(yaw) * k, 5) + 12); li = clamp((wantY - P.y) * .12, -1, 1); if (wantY - P.y > 24) f *= .25; pitch += (0 - pitch) * dt * 3;
  }
  if (!can) f = tr = li = 0;
  yaw += tr * dt * 1.75; F.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
  const sp = f > 0 ? (bo ? 98 : 50) : 24; W.copy(F).multiplyScalar(f * sp); W.y += li * 34; if (!can) W.y = -14; vel.lerp(W, 1 - Math.exp(-dt * (f || li ? 2.6 : 2))); P.addScaledVector(vel, dt);
  if (collide(P)) vel.multiplyScalar(1 - dt * 3); P.y = clamp(P.y, Math.abs(P.z) < 140 ? 1.2 : 1.9, 290); const lim = 640; for (const a of ['x', 'z']) if (Math.abs(P[a]) > lim) { P[a] = Math.sign(P[a]) * lim; vel[a] *= -.3; }
  hero.root.position.copy(P); hero.root.rotation.y = yaw; const spd = vel.length() / 50; hero.update(dt, f < 0 ? .1 : spd, clamp(tr, -1, 1), clamp(li + pitch * f, -1, 1), calm);
  hero.root.visible = down <= 0 || Math.floor(S.t * 12) % 2 === 0; S.shield = Math.min(100, S.shield + dt * 3); sfx.wind(clamp(spd, 0, 2) / 2);
  if (spd > .45) for (const s of [-1, 1]) { tmp.set(s * .3, -.4 - Math.random() * .3, 2.4).applyMatrix4(hero.root.matrixWorld); fx.spark(tmp.x, tmp.y, tmp.z, -vel.x * .1, -vel.y * .1, -vel.z * .1, spd > 1.4 ? '#ffd27a' : '#3dffb0', .5, .5 + spd * .3); }
  if (P.y < 5 && Math.abs(P.z) < 138 && spd > .3) for (let i = 0; i < 3; i++) fx.spark(P.x + (Math.random() - .5) * 3, 0, P.z + (Math.random() - .5) * 3, (Math.random() - .5) * 12, 6 + Math.random() * 9, (Math.random() - .5) * 12, '#bfeef0', .7, .7);
  if ((on('fire') || mouseFire || touchFire) && cool <= 0 && can && S.mode === 'patrol') fire();

  // bolts
  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i]; b.t -= dt; if (b.aim) { tmp.subVectors(b.aim, b.m.position).normalize(); b.d.lerp(tmp, Math.min(1, dt * 9)).normalize(); b.m.lookAt(tmp.copy(b.m.position).add(b.d)); } b.m.position.addScaledVector(b.d, 190 * dt); const p = b.m.position; let gone = b.t < 0 || inside(p.x, p.y, p.z);
    for (let k = bugs.length - 1; k >= 0 && !gone; k--) if (bugs[k].m.position.distanceTo(p) < 4) { gone = true; const g = bugs[k]; g.hp--; g.kick = 1; fx.burst(p, '#ff8a5c', 10, 14, .7); sfx.play('hit'); if (g.hp <= 0) { fx.burst(g.m.position, '#ff3552', 46, 26, 1.1); fx.burst(g.m.position, '#ffc53d', 20, 18, .8); fx.ring(g.m.position, '#ff6b57', 9); sfx.play('boom'); drop(bugs, k); S.score += 50; hudMission(); } }
    if (!gone && phase === 'boss' && !(bugs.length && b.aim && b.aim !== boss.g.position) && boss.g.position.distanceTo(p) < 14) { gone = true; fx.burst(p, bugs.length ? '#6f7a7a' : '#ff5a6e', 12, 18, .9); if (!bugs.length && phaseT > 1.5) { S.bossHp--; boss.hit(); sfx.play('hit'); hudMission(); if (S.bossHp <= 0) { bolts.slice().forEach(() => 0); sfx.play('boom'); fx.ring(boss.g.position, '#ffc53d', 40); drop(bolts, i); return ask(); } } }
    if (gone) drop(bolts, i);
  }
  // bugs
  for (const g of bugs) {
    g.in = Math.min(1, g.in + dt); g.a += g.v * dt * (phase === 'travel' ? .7 : 1); g.kick = Math.max(0, (g.kick || 0) - dt * 4); T.set(g.at.x + Math.cos(g.a) * g.r, g.at.y + g.y + Math.sin(S.t * 1.7 + g.a * 2) * 3, g.at.z + Math.sin(g.a) * g.r); const near = P.distanceTo(g.at) < 90; if (phase === 'travel') g.m.position.copy(T); else g.m.position.lerp(T, Math.min(1, dt * 4)); if (g.m.position.lengthSq() < 1) g.m.position.copy(T);
    if (near) g.m.lookAt(tmp.copy(g.m.position).multiplyScalar(2).sub(P)); else g.m.rotation.y = -g.a - (g.v > 0 ? Math.PI : 0); g.m.rotation.z += Math.sin(S.t * 22 + g.a) * .12; g.m.scale.setScalar(1.35 * g.in * (1 + g.kick * .3)); g.t -= dt;
    if (near && g.t < 0 && phase !== 'travel') { g.t = 2.8 + Math.random() * 3; const m = new THREE.Mesh(orbGeo, orbMat); m.position.copy(g.m.position); scene.add(m); orbs.push({ m, d: tmp.subVectors(P, m.position).normalize().clone(), v: 30, t: 4 }); }
  }
  for (let i = orbs.length - 1; i >= 0; i--) { const o = orbs[i], p = o.m.position; o.t -= dt; p.addScaledVector(o.d, o.v * dt); if (p.distanceTo(P) < 2.4 && down <= 0) { harm(14); o.t = -1; } if (o.t < 0 || inside(p.x, p.y, p.z)) { fx.burst(p, '#ff3552', 6, 8, .6); drop(orbs, i); } }
  for (let i = coins.length - 1; i >= 0; i--) { const c = coins[i].m; c.rotation.z += dt; if (c.position.distanceTo(P) < 6) { fx.burst(c.position, '#ffc53d', 26, 16, .8); fx.ring(c.position, '#ffc53d', 9); sfx.play('ring'); S.score += 25; S.shield = Math.min(100, S.shield + 15); drop(coins, i); if (S.mode === 'free') freeCoins(); } }

  // phases
  core.update(dt, phase === 'open'); const A = U.uAtk.value, Hh = U.uHeal.value; if (Hh.y > 0) { Hh.w += dt * 95; Hh.y = Math.max(0, 1 - Hh.w / 330); }
  if (['travel', 'fight', 'open'].includes(phase)) { A.w = Math.min(120, A.w + dt * (A.w < 45 ? 14 : .8)); S.city -= dt * .07; }
  if (phase === 'travel' && P.distanceTo(anchor) < 85) { phase = 'fight'; phaseT = 0; auto = false; toast('Blast the bugs', '', 1600); hudMission(); }
  if (phase === 'fight' && !bugs.length) { phase = 'open'; phaseT = 0; toast('Shield down', 'good', 900); sfx.play('open'); hudMission(); }
  if (phase === 'open' && phaseT > .9) return ask();
  if (phase === 'healed' && phaseT > 3.4) nextSite();
  if (phase === 'boss') { const g = boss.g.position; g.y += (88 + Math.sin(S.t * .7) * 5 - g.y) * Math.min(1, dt * .9); anchor.copy(g); S.shot = (S.shot ?? 3) - dt; if (S.shot < 0 && phaseT > 3 && P.distanceTo(g) < 170) { S.shot = 2.4; for (const k of [-.16, 0, .16]) { const m = new THREE.Mesh(orbGeo, orbMat); m.scale.setScalar(1.35); tmp.subVectors(P, g).normalize().applyAxisAngle(V(0, 1, 0), k); m.position.copy(g).addScaledVector(tmp, 13); scene.add(m); orbs.push({ m, d: tmp.clone(), v: 40, t: 5 }); } } }
  if (phase === 'bossdead') { const g = boss.g; g.rotation.z += dt * 1.5; g.position.y -= dt * 12 * phaseT; if (Math.random() < dt * 14) { tmp.copy(g.position).add(V((Math.random() - .5) * 22, (Math.random() - .5) * 22, (Math.random() - .5) * 22)); fx.burst(tmp, Math.random() < .5 ? '#ffc53d' : '#ff3552', 40, 26, 1.6); sfx.play('boom'); shake = .5; } if (phaseT > 2.8 && g.visible) { fx.burst(g.position, '#ffc53d', 200, 70, 2.4); fx.burst(g.position, '#19c37d', 160, 60, 2.2); fx.ring(g.position, '#19c37d', 130, true); g.visible = false; S.stopped++; A.w = 0; U.uHeal.value.set(-190, 1, 0, 0); sfx.play('win'); toast('City saved', 'good', 3000); while (bugs.length) drop(bugs, 0); } if (phaseT > 5.4) finish(true); }
  if (S.city <= 0 && S.mode === 'patrol' && phase !== 'done') finish(false);
}

function camera(dt) {
  if (S.mode === 'menu') { const t = U.uTime.value * .05 + 2.45, wide = cam.aspect > 1; P.set(-96, 62, 26); hero.root.position.copy(P); hero.root.visible = true; const a = Math.sin(t * 2) * .16 + 3.42; hero.root.rotation.y = a - Math.PI + Math.PI + .32; hero.update(dt, .04, 0, 0, calm);
    cam.position.set(P.x + Math.sin(a + Math.PI) * 6.6, P.y + .1, P.z + Math.cos(a + Math.PI) * 6.6); cam.lookAt(P.x, P.y + .45, P.z); if (cam.fov !== 48) { cam.fov = 48; cam.updateProjectionMatrix(); } cam.setViewOffset(innerWidth, innerHeight, wide ? -innerWidth * .2 : 0, wide ? 0 : innerHeight * .2, innerWidth, innerHeight); return; }
  if (cam.view?.enabled) cam.clearViewOffset();
  const quiz = !$('quiz').hidden || phase === 'done'; let d = yaw - camYaw; camYaw += d * (1 - Math.exp(-dt * 7)); const sp = vel.length() / 50;
  if (quiz) { camYaw = yaw += dt * .06; }
  const dist = quiz ? 15 : 8.6 + sp * 1.3, cp = Math.cos(pitch * .8); T.set(P.x + Math.sin(camYaw) * dist * cp, P.y + 2.7 - Math.sin(pitch * .8) * dist, P.z + Math.cos(camYaw) * dist * cp); T.y = Math.max(T.y, .8);
  let k = 1; for (let i = 1; i <= 8; i++) { const u = i / 8; if (inside(P.x + (T.x - P.x) * u, P.y + 1 + (T.y - P.y - 1) * u, P.z + (T.z - P.z) * u)) { k = Math.max(.25, (i - 1) / 8); break; } }
  T.lerpVectors(tmp.copy(P).setY(P.y + 1), T.clone(), k); camP.lerp(T, 1 - Math.exp(-dt * 14)); cam.position.copy(camP); shake = Math.max(0, shake - dt * 2); if (!calm) cam.position.add(tmp.set(Math.random() - .5, Math.random() - .5, 0).multiplyScalar(shake * .7));
  cam.lookAt(P.x - Math.sin(camYaw) * 16, P.y + 3.3 + Math.sin(pitch) * 14, P.z - Math.cos(camYaw) * 16); const wf = 62 + clamp(sp - .7, 0, 1.3) * 14; fov += (wf - fov) * Math.min(1, dt * 4); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); $('speed').style.opacity = calm ? 0 : clamp(sp - 1.1, 0, 1);
}

const rad = $('radar').getContext('2d'); let shown = {};
const put = (id, v) => { if (shown[id] !== v) { shown[id] = v; $(id).textContent = v; } };
function hud(dt) {
  put('pts', S.score.toLocaleString('en')); put('combo', S.streak > 1 ? `${S.streak} right in a row` : ''); const cb = $('cityb'), sb = $('shb'); cb.firstElementChild.style.width = clamp(S.city, 0, 100) + '%'; cb.classList.toggle('low', S.city < 35); sb.firstElementChild.style.width = clamp(S.shield, 0, 100) + '%';
  $('hurt').style.opacity = Math.max(0, (+$('hurt').style.opacity || 0) - dt * 2); keysT -= dt; if (keysT < 0) $('keys').style.opacity = 0; $('guide').classList.toggle('on', auto); $('guide').style.visibility = phase === 'travel' || (phase === 'boss' && P.distanceTo(anchor) > 120) ? '' : 'hidden';
  const mk = $('mark'), act = ['travel', 'fight', 'open', 'boss'].includes(phase);
  if (act) { T.copy(anchor).project(cam); const w = innerWidth, h = innerHeight, back = T.z > 1; let x = (back ? -T.x : T.x) * w / 2 + w / 2, y = (back ? 1 : -T.y) * h / 2 + h / 2; const off = back || x < 40 || x > w - 40 || y < 110 || y > h - 120, d = P.distanceTo(anchor); mk.style.display = d > (phase === 'boss' ? 120 : 60) ? 'block' : 'none'; if (off) { const a = Math.atan2(y - h / 2, x - w / 2); const m = Math.min((w / 2 - 50) / Math.abs(Math.cos(a) || .001), (h / 2 - 130) / Math.abs(Math.sin(a) || .001)); x = w / 2 + Math.cos(a) * m; y = h / 2 + Math.sin(a) * m; mk.style.setProperty('--a', a + 'rad'); } mk.classList.toggle('edge', off); mk.style.transform = `translate(${x | 0}px,${y | 0}px)`; mk.lastElementChild.textContent = Math.round(d) + ' m'; } else mk.style.display = 'none';
  const t = S.mode === 'patrol' ? target() : null, am = $('aim'); if (t) { T.copy(t).project(cam); am.style.opacity = 1; am.style.transform = `translate(${(T.x + 1) * innerWidth / 2}px,${(1 - T.y) * innerHeight / 2}px) rotate(${S.t * 90 % 360}deg)`; } else am.style.opacity = 0;
  if ((rt -= dt) > 0) return; rt = .05; const g = rad, c = 132, sc = 128 / 420; g.clearRect(0, 0, 264, 264); g.save(); g.beginPath(); g.arc(c, c, 128, 0, 7); g.clip(); g.fillStyle = '#06130fe0'; g.fillRect(0, 0, 264, 264); g.translate(c, c); g.rotate(yaw); g.fillStyle = '#1f5a63'; const X = v => (v - P.x) * sc, Z = v => (v - P.z) * sc; g.fillRect(X(-900), Z(-900), 1800 * sc, 1800 * sc); g.fillStyle = '#17352b'; for (const s of [-1, 1]) g.fillRect(X(-600), Z(s > 0 ? 140 : -590), 1200 * sc, 450 * sc); g.fillStyle = '#b9d2c7'; g.fillRect(X(33), Z(-140), 16 * sc, 280 * sc);
  const dot = (x, z, r, col) => { let a = X(x), b = Z(z); const l = Math.hypot(a, b); if (l > 116) { a *= 116 / l; b *= 116 / l; } g.fillStyle = col; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); }; for (const k of coins) if (k.m.position.distanceTo(P) < 400) dot(k.m.position.x, k.m.position.z, 4, '#ffc53d'); if (act) dot(anchor.x, anchor.z, 11 + Math.sin(S.t * 6) * 2, '#ff6474'); for (const k of bugs) dot(k.m.position.x, k.m.position.z, 4, '#ff9aa5'); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(c, c - 13); g.lineTo(c + 9, c + 10); g.lineTo(c, c + 5); g.lineTo(c - 9, c + 10); g.fill(); g.strokeStyle = '#ffffff66'; g.lineWidth = 3; g.beginPath(); g.arc(c, c, 129, 0, 7); g.stroke();
}
function frame(dt, draw = true) {
  if (paused) return; const quiz = !$('quiz').hidden; city.update(quiz ? dt * .35 : dt, cam); if (quiz) { if (!cur.done) { cur.t += dt; $('qtime').firstElementChild.style.width = Math.max(0, 100 - cur.t * 5) + '%'; } hero.update(dt, .05, 0, 0, calm); core.update(dt, true); }
  else if (S.mode !== 'menu' && phase !== 'done') sim(dt); if (boss.g.visible && phase !== 'bossdead') boss.update(dt, P); fx.update(quiz ? dt * .35 : dt, cam); camera(dt); if (body.classList.contains('fly')) hud(dt); if (draw) comp ? comp.render(dt) : ren.render(scene, cam);
}
function loop(now) {
  requestAnimationFrame(loop); const raw = (now - last) / 1000; last = now; frame(clamp(raw, .001, .05));
  if (autoQ && !document.hidden && raw < .5 && S.mode !== 'menu') { acc += raw; if (++frames === 90) { const f = 90 / acc; frames = acc = 0; slowF = f < 36 ? slowF + 1 : 0; if (slowF >= 2 && q > 0) { q--; slowF = 0; quality(); } } }
}

// ---------- start ----------
(async () => {
  try { await Promise.race([document.fonts.load('800 60px Gabarito'), new Promise(r => setTimeout(r, 2500))]); } catch { /* fallback font */ } await new Promise(r => setTimeout(r, 30));
  city = buildCity(scene, coarse); foeMat = city.pm; hero = makeHero(scene); fx = makeFx(scene); core = makeCore(scene); boss = makeBoss(scene, foeMat); quality(); const pm = new THREE.PMREMGenerator(ren), es = new THREE.Scene(); es.add(city.dome.clone()); scene.environment = pm.fromScene(es, 0, .1, 5000).texture; scene.environmentIntensity = .55;
  const l = store.get('lvl'); if (l) { const r = document.querySelector(`[name=lvl][value=${l === 'pro' ? 'pro' : 'rookie'}]`); r.checked = true; } best(); frame(.016); $('play').disabled = $('free').disabled = false; $('load').classList.add('off');
  if (TEST) window.pp = { S, P, frame, begin, answer, proceed, keys, bugs, boss, anchor, SITES, get phase() { return phase; }, set phase(v) { phase = v; }, get cur() { return cur; }, set auto(v) { auto = v; }, get auto() { return auto; }, look(y, p = 0) { yaw = camYaw = y; pitch = p; }, bossTime, ren, cam, camP, solved, finish, set q(v) { q = v; quality(); } }; else requestAnimationFrame(t => { last = t; loop(t); });
})();
