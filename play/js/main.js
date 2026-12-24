import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildCity, SITES, U, COL, collide, heightAt, inside, solidAt, FEET, LAND } from './city.js';
import { makeWorld } from './world.js';
import { makeHero } from './hero.js';
import { makeFx } from './fx.js';
import { makeBug, makeCore, makeBoss } from './foes.js';
import { BANK, LETTERS } from './questions.js';
import { ADVICE } from './advice.js';
import './more.js';
import { topThree, startRun, sendRun } from './scores.js';
import { openDesk } from './desk.js';
import { MODES, cleanName, challengeUrl, askUrl, readLink, today, seeded, scoreCard, askCard, shareSheet } from './share.js';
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
let city, hero, fx, core, boss, foeMat, world; const bugs = [], bolts = [], orbs = [], coins = [];
const P = V(0, 90, 60), vel = V(); let yaw = Math.PI * .15, pitch = 0, camYaw = yaw, shake = 0, fov = 62, camP = V();
const S = { mode: 'menu', lvl: 'rookie', idx: -1, order: [], score: 0, streak: 0, chain: 0, chainT: 0, bestChain: 0, time: 120, lives: 3, wave: 0, gap: 0, city: 100, shield: 100, asked: 0, right: 0, missed: [], need: 2, got: 0, used: new Set(), bag: [], t: 0, best: 0, stopped: 0 };
let phase = 'none', phaseT = 0, auto = false, site = null, anchor = V(), slow = 1, paused = false, down = 0, cool = 0, inv = 0, keysT = 16;
const cd = { dash: 0, spin: 0, slam: 0, power: 0, wall: 0, freeze: 0, hole: 0, drones: 0 }, CD = { dash: .9, spin: 1.3, slam: 2.2, power: 3, wall: 12, freeze: 14, hole: 18, drones: 22 }, mvq = new Set(), D = V(0, 0, -1), dashV = V(); let dashT = 0, dashSide = 0, spinT = 0, slam = false, ground = false, pal = null, assist = 1, mouseT = -9, wallT = 0, droneT = 0, hole = null, bub = null, mini = [];
const LINK = readLink(), roam = () => S.mode !== 'patrol' && S.mode !== 'menu', timed = () => S.mode === 'rush' || S.mode === 'daily', mult = () => roam() ? 1 + Math.min(4, Math.floor(S.chain / 5)) * .5 : 1;
function points(n) { if (roam()) { S.chain++; S.chainT = 4; S.bestChain = Math.max(S.bestChain, S.chain); } S.score += Math.round(n * mult()); }
const show = (...c) => { if (c[0] !== 'fly') letGo(); body.className = [coarse || body.classList.contains('touch') ? 'touch' : '', ...c].join(' ').trim(); };
let toastT; const toast = (t, c = '', ms = 2300) => { const e = $('toast'); e.textContent = t; e.className = 'on ' + c; clearTimeout(toastT); toastT = setTimeout(() => e.className = c, ms); };

const boltGeo = new THREE.CapsuleGeometry(.2, 2.4, 4, 8).rotateX(Math.PI / 2), boltMat = new THREE.MeshBasicMaterial({ color: '#3dffb0', fog: false }); boltMat.color.multiplyScalar(2.6);
const orbGeo = new THREE.SphereGeometry(.8, 12, 10), orbMat = new THREE.MeshStandardMaterial({ color: '#5c0010', emissive: '#ff1030', emissiveIntensity: .75, roughness: .25, fog: false });
const coinGeo = new THREE.TorusGeometry(4.2, .38, 12, 44), coinMat = new THREE.MeshBasicMaterial({ color: '#ffc53d' }); coinMat.color.multiplyScalar(1.6);

function spawnBug(at, r) { const m = makeBug(foeMat); m.scale.setScalar(1.35); scene.add(m); bugs.push({ m, hp: 3, a: Math.random() * 6.28, r: r * (.8 + Math.random() * .5), y: (Math.random() - .5) * 13, v: (.35 + Math.random() * .4) * (Math.random() < .5 ? -1 : 1), t: 1.5 + Math.random() * 3, at, in: 0 }); }
const makeOrb = (at, d, v = 30, s = 1, t = 4) => { const m = new THREE.Mesh(orbGeo, orbMat); m.position.copy(at); m.scale.setScalar(s); scene.add(m); orbs.push({ m, d, v, t }); };
const drop = (list, i) => { scene.remove(list[i].m); list.splice(i, 1); };
const clear = () => { for (const l of [bugs, bolts, orbs, coins]) while (l.length) drop(l, 0); };
function coinTrail(to) { while (coins.length) drop(coins, 0); const from = P.clone(), n = 6, side = V(to.z - from.z, 0, from.x - to.x).normalize(); for (let i = 1; i <= n; i++) { const t = i / (n + 1), p = from.clone().lerp(to, t).addScaledVector(side, Math.sin(t * 6.28) * 30); p.y = Math.max(heightAt(p.x, p.z, 8) + 14, from.y * (1 - t) + to.y * t + Math.sin(t * 3.14) * 24); const m = new THREE.Mesh(coinGeo, coinMat); m.position.copy(p); m.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); scene.add(m); coins.push({ m }); } }

// ---------- mission flow ----------
function begin(free) {
  const kind = free === true ? 'open' : free || 'patrol'; free = kind !== 'patrol'; site = null; calmPowers(); S.rng = null; S.usedA = new Set(); boards();
  sfx.start(); clear(); world.reset(free, free && kind !== 'survive', kind === 'survive'); lock(); mvq.clear(); for (const k in cd) cd[k] = 0; slam = false; dashT = spinT = 0; pal = null; boss.g.visible = core.g.visible = false; U.uAtk.value.set(0, 0, 0, 0); U.uHeal.value.set(0, 0, 0, 0); S.lvl = document.querySelector('[name=lvl]:checked').value; store.set('lvl', S.lvl);
  Object.assign(S, { mode: kind, end: 0, gi: 0, gn: 0, lvlN: 1, beaten: 0, helped: 0, smashed: 0, squad: 14, idx: -1, order: shuffle(SITES.map(s => s.id)).slice(0, 5), score: 0, streak: 0, chain: 0, chainT: 0, bestChain: 0, time: 120, lives: 3, wave: 0, gap: 0, city: 100, shield: 100, asked: 0, right: 0, missed: [], used: new Set(), bag: [], t: 0, stopped: 0 });
  P.set(-150, 120, 40); vel.set(0, 0, 0); yaw = camYaw = -1.9; pitch = 0; auto = false; paused = false; slow = 1; phase = 'none'; keysT = 16; $('keys').style.opacity = 1; $('panel').hidden = $('quiz').hidden = true; show('fly'); camP.copy(P).add(V(0, 5, 12)); $('view').focus?.();
  $('guide').hidden = !!free; body.classList.toggle('open', free); body.classList.toggle('timed', kind === 'rush' || kind === 'daily'); sfx.tense(0);
  if (free) { P.set(-155, 26, 214); yaw = camYaw = -Math.PI / 2; camP.copy(P); freeCoins(); if (kind === 'open') { toast('Welcome to the open city'); newGoal(true); } else if (kind === 'survive') nextWave(); else { run = null; if (kind === 'rush') { const me = begin.n = (begin.n || 0) + 1; startRun().then(v => { if (me === begin.n) run = v; }); } if (kind === 'daily') S.rng = seeded('padi ' + today() + S.lvl); toast(LINK.duel?.m === kind ? `Beat ${LINK.duel.s.toLocaleString('en')}` : '2 minutes. Go!'); hudTimed(); } } else nextSite();
}
function freeCoins() { while (coins.length < 14) { const x = (Math.random() - .5) * 1000, z = (Math.random() - .5) * 1000, m = new THREE.Mesh(coinGeo, coinMat); m.position.set(x, heightAt(x, z, 8) + 15 + Math.random() * 45, z); m.rotation.y = Math.random() * 3; scene.add(m); coins.push({ m }); } }
function nextSite() {
  S.idx++; S.got = 0; S.need = 2; if (S.idx >= S.order.length) return bossTime();
  site = SITES.find(s => s.id === S.order[S.idx]); anchor.set(site.x, site.top + 16, site.z); core.g.position.copy(anchor); core.g.visible = true; core.shield.visible = true; U.uAtk.value.set(site.x, 0, site.z, 6); phase = 'travel'; phaseT = 0;
  for (let i = 0; i < 3 + S.idx; i++) spawnBug(anchor, 17); coinTrail(anchor); sfx.play('alarm'); toast(S.idx ? 'New attack' : 'The city is under attack', 'bad', 2200); hudMission();
}
// open city: small goals that keep coming, and get a little harder each time
const GOALS = [['help', l => 1 + (l > 2), n => n > 1 ? `Help ${n} people with a ? over their head` : 'Help someone with a ? over their head', coarse ? 'Walk up to them and tap the yellow button' : 'Walk up to them and press E'], ['bot', l => 2 + l, n => `Beat ${n} bad bots`, 'They walk the streets. Aim and shoot'], ['smash', l => 2 + Math.min(4, l), n => `Smash ${n} buildings`, 'Shoot, dash, slam or use Power. Everyone is out, and they grow back'], ['ring', l => 3 + l, n => `Fly through ${n} gold rings`, 'Yellow dots on the radar'], ['heavy', l => 1 + (l > 4), n => n > 1 ? `Beat ${n} giant bots` : 'Beat a giant bot', 'It is big, slow and tough. Power works well']];
function newGoal(first) { if (!first) { S.gi++; S.lvlN++; } S.gn = 0; S.need2 = GOALS[S.gi % 5][1](S.lvlN); if (GOALS[S.gi % 5][0] === 'heavy') for (let i = 0; i < S.need2; i++) world.spawnBot(P, true); hudGoal(); }
function hudGoal() { const g = GOALS[S.gi % 5]; $('mname').textContent = g[2](S.need2); $('mtext').textContent = `${g[3]}. ${S.gn} of ${S.need2}`; $('mbar').firstElementChild.style.width = S.gn / S.need2 * 100 + '%'; }
// competitive modes
const setText = (id, v) => { const e = $(id); if (e.textContent !== v) e.textContent = v; };
function hudTimed() { const t = Math.max(0, Math.ceil(S.time)); setText('mname', `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`); const du = LINK.duel?.m === S.mode && LINK.duel; setText('mtext', du ? S.score > du.s ? `You are beating ${du.by || 'your friend'}` : `${(du.s - S.score).toLocaleString('en')} more to beat ${du.by || 'your friend'}` : 'Right answers add 10 seconds, rings add 3'); $('mbar').firstElementChild.style.width = clamp(S.time / 120, 0, 1) * 100 + '%'; body.classList.toggle('late', S.time < 11); }
function nextWave() { S.wave++; S.lvlN = S.wave; S.gap = 0; const n = S.wave; for (let i = 0; i < Math.min(8, n); i++) world.spawnBot(P, i < Math.floor(n / 3)); if (n !== 1) { const at = V(P.x + 60, Math.max(P.y, 30) + 14, P.z); for (let i = 0; i < Math.min(6, n); i++) spawnBug(at, 12); } toast(`Wave ${n}`, 'bad', 1700); sfx.play('alarm'); hudWave(); }
function hudWave() { const left = bugs.length + world.bots.length; setText('mname', `Wave ${S.wave}`); setText('mtext', `${left} left. ${S.lives} ${S.lives === 1 ? 'life' : 'lives'}`); $('mbar').firstElementChild.style.width = clamp(left / Math.max(1, Math.min(8, S.wave) + (S.wave > 1 ? Math.min(6, S.wave) : 0)), 0, 1) * 100 + '%'; }
const RANKS = [[0, 'Rookie'], [1500, 'Street defender'], [4000, 'City guardian'], [8000, 'Cyber hero'], [14000, 'City legend']], rankOf = n => RANKS.filter(x => n >= x[0]).pop()[1];
// a picture of Padi from the front, for the score card
function snap() {
  if (cam.view?.enabled) { cam.clearViewOffset(); yaw = -1.9; } hero.root.rotation.y = yaw;
  const p = cam.position.clone(), q0 = cam.quaternion.clone(), f0 = cam.fov; T.set(P.x - Math.sin(yaw) * 7.4, P.y + .5, P.z - Math.cos(yaw) * 7.4); if (!inside(T.x, T.y, T.z) && T.y > .8) { cam.position.copy(T); cam.fov = 58; cam.updateProjectionMatrix(); cam.lookAt(P.x, P.y - .9, P.z); } cam.updateMatrixWorld(); hero.root.visible = true; hero.root.position.copy(P); hero.walk = -1; hero.spin = hero.barrel = hero.dive = 0; for (let i = 0; i < 24; i++) hero.update(.05, .04, 0, 0, calm); if (bub) bub.visible = false; mini.forEach(m => m.visible = false);
  comp ? comp.render(.016) : ren.render(scene, cam); const v = ren.domElement, c = document.createElement('canvas'), h = Math.min(1920, v.height), w = Math.min(v.width, Math.round(v.height * .75)) * h / v.height; c.width = w; c.height = h; c.getContext('2d').drawImage(v, (v.width - w * v.height / h) / 2, 0, w * v.height / h, v.height, 0, 0, w, h); cam.position.copy(p); cam.quaternion.copy(q0); cam.fov = f0; cam.updateProjectionMatrix(); return c;
}
const missedList = el => { const miss = [...new Map(S.missed.map(m => [m.t, m])).values()]; if (!miss.length) return; const d = document.createElement('details'); d.innerHTML = '<summary>Go over what you missed</summary><ul></ul>'; miss.forEach(m => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = m.a + '. '; li.append(m.t + ' ', b, m.why); d.lastChild.append(li); }); el.append(d); };
function over() {
  phase = 'done'; auto = false; paused = false; body.classList.remove('late'); sfx.tense(0); sfx.play('win'); const mode = S.mode, sc = S.score, shot = snap(), key = mode === 'open' ? 'best.open' : `best.${mode}.${S.lvl}`, old = store.get(key) || 0; if (sc > old) store.set(key, sc); show();
  const du = LINK.duel?.m === mode ? LINK.duel : null, dk = `day.${today()}.${S.lvl}`, first = mode === 'daily' ? store.get(dk) : null; if (mode === 'daily' && first === null) store.set(dk, sc);
  const stats = mode === 'survive' ? [[S.wave, 'waves'], [S.beaten, 'bots beaten'], [S.right, 'right answers']] : [[S.beaten, 'bots beaten'], [S.smashed, 'smashed'], [S.right, 'right answers']];
  const canTop = mode === 'rush' && run && sc > 0 && (TOP.length < 3 || sc > TOP[TOP.length - 1].score);
  const res = share => share === true ? shareScore(mode, sc, stats, shot, res) : panel(du ? sc > du.s ? `You beat ${du.by || 'your friend'}` : `${du.by || 'Your friend'} is still ahead` : MODES[mode], el => {
    el.innerHTML = '<div class="big"></div><p class="rk"></p><p></p><div class="row"></div>'; el.children[0].textContent = sc.toLocaleString('en'); el.children[1].textContent = rankOf(sc); el.children[2].textContent = du ? `Their score is ${du.s.toLocaleString('en')}.` : first ? `Your score for today is ${first.toLocaleString('en')}. The first try counts, so this one was practice.` : sc > old ? 'New best score on this device.' : `Your best is ${old.toLocaleString('en')}.`;
    [...stats, [S.bestChain, 'best chain']].forEach(([n, l]) => { const e = document.createElement('span'), b = document.createElement('b'); b.textContent = n; e.append(b, l); el.querySelector('.row').append(e); }); missedList(el);
  }, [...(canTop && run ? [['Put me in the weekly top 3', () => joinTop(sc, res), 1]] : []), ['Share my score', () => shareScore(mode, first || sc, stats, shot, res), !(canTop && run)], ['Play again', () => begin(mode)], ['Main menu', menu]]); res();
}
// this week's top 3 in the 2-minute rush
let TOP = [], run = null;
function showTop(t) { if (!Array.isArray(t)) return; TOP = t; boards(); const el = $('top3'); el.hidden = false; el.replaceChildren(); const h = document.createElement('b'); h.textContent = 'Top 3 this week, 2-minute rush'; el.append(h); if (!t.length) { const s = document.createElement('span'); s.textContent = 'Nobody yet. The first place is free.'; el.append(s); } t.forEach((x, i) => { const s = document.createElement('span'), n = document.createElement('i'); n.textContent = i + 1; s.append(n, ` ${x.name} `, Object.assign(document.createElement('em'), { textContent: x.score.toLocaleString('en') })); el.append(s); }); }
function joinTop(sc, back) {
  const my = run; panel('Join the weekly top 3', el => { el.innerHTML = '<p>Your name and score can show on the boards in everyone\'s game until Monday. Use a nickname, not your full name.</p><label class="nm">Nickname <input maxlength="14" autocomplete="off"></label><p class="err" role="status"></p>'; const i = el.querySelector('input'); i.value = store.get('name') || ''; i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') $('pa').firstElementChild.click(); }; },
    [['Send my score', async e => { const i = $('pb').querySelector('input'), er = $('pb').querySelector('.err'), n = cleanName(i.value), b = e.target; if (n.length < 2) { er.textContent = 'Type a nickname first.'; return i.focus(); } b.disabled = true; b.textContent = 'Sending…'; try { const r = await sendRun(my, n, sc); store.set('name', n); if (run === my) run = null; showTop(r.top); panel(r.rank <= 3 ? `You are number ${r.rank} this week` : 'Your score is in', x => { const p = document.createElement('p'); p.textContent = r.rank <= 3 ? 'Look up at the boards when you play. Your name is on them.' : `You are number ${r.rank} this week. The third place has ${r.top[2] ? r.top[2].score.toLocaleString('en') : 0} points.`; x.append(p); }, [['Share my score', () => back(true), 1], ['Back', () => back()]]); } catch (x) { er.textContent = x.message; b.disabled = false; b.textContent = 'Send my score'; } }, 1], ['Back', () => back()]]);
}
// billboards: the player's best, and the friend who challenged them
function boards() {
  const top = ['rush', 'daily', 'survive'].map(m => [m, store.get(`best.${m}.${S.lvl}`) || 0]).sort((a, b) => b[1] - a[1])[0], me = store.get('name') || 'You', d = LINK.duel;
  [1, 5, 9].forEach((b, i) => { const t = TOP[i]; city.setBoard(b, t ? [`${['1st', '2nd', '3rd'][i]} this week`, t.name, t.score.toLocaleString('en')] : ['Top 3 this week', `${['1st', '2nd', '3rd'][i]} place is free`], ['#ffc53d', '#e8eef0', '#f0a365'][i], '#06130f'); });
  for (const i of [2, 6, 10]) city.setBoard(i, top[1] ? [i === 6 ? `Top score: ${me}` : me, top[1].toLocaleString('en')] : ['Your name here?', 'Play the rush'], '#19c37d', '#06130f'); if (d) for (const i of [0, 4, 8]) city.setBoard(i, [d.by || 'Your friend', d.s.toLocaleString('en'), 'Beat it'], '#7a2bd6', '#ffffff');
}
// a shift on the security desk
let desk = null;
function startDesk() {
  sfx.start(); S.lvl = document.querySelector('[name=lvl]:checked').value; store.set('lvl', S.lvl); paused = true; $('panel').hidden = true; const back = () => { paused = false; desk = null; menu(); };
  desk = openDesk($('desk'), { easy: S.lvl === 'rookie', onQuit: back, onEnd: R0 => {
    paused = false; frame(.016); const shot = snap(), key = `best.soc.${S.lvl}`, old = store.get(key) || 0, sc = R0.score, du = LINK.duel?.m === 'soc' ? LINK.duel : null; if (sc > old) store.set(key, sc); best(); sfx.play('win'); const stats = [[R0.done.length, 'cases closed'], [R0.first, 'right first time'], [R0.damage + '%', 'damage']], rk = sc >= 8800 && R0.damage < 20 ? 'Lead analyst' : sc >= 6000 ? 'Senior analyst' : sc >= 3000 ? 'Analyst' : 'Trainee analyst';
    const res = () => panel(du ? sc > du.s ? `You beat ${du.by || 'your friend'}` : `${du.by || 'Your friend'} is still ahead` : 'Shift over', el => { el.innerHTML = '<div class="big"></div><p class="rk"></p><p></p><div class="row"></div>'; el.children[0].textContent = sc.toLocaleString('en'); el.children[1].textContent = rk; el.children[2].textContent = sc > old ? 'New best score on this device.' : `Your best is ${old.toLocaleString('en')}.`; stats.forEach(([n, l]) => { const e = document.createElement('span'), b = document.createElement('b'); b.textContent = n; e.append(b, l); el.querySelector('.row').append(e); }); S.missed = R0.miss; missedList(el); }, [['Share my score', () => shareScore('soc', sc, stats, shot, res, rk), 1], ['New shift', startDesk], ['Main menu', back]]); res(); } });
}
const go = m => m === 'soc' ? startDesk() : begin(m);
function shareScore(mode, sc, stats, shot, back, rk) {
  panel('Share your score', el => {
    el.innerHTML = '<label class="nm">Your name <input maxlength="14" autocomplete="off" placeholder="Optional"></label><div></div>'; const inp = el.querySelector('input'); inp.value = store.get('name') || ''; let tm;
    const go = () => { const name = cleanName(inp.value); store.set('name', name); const c = scoreCard(shot, { mode, name, score: sc, rank: rk || rankOf(sc), stats, day: mode === 'daily' ? new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : '' }); shareSheet(el.lastElementChild, c, `I scored ${sc.toLocaleString('en')} in Padi Patrol (${MODES[mode]}). Can you beat me? It is free:`, mode === 'open' ? challengeUrl('rush', 1, '').split('?')[0] : challengeUrl(mode, sc, name, S.lvl), 'padi-patrol-score.jpg'); };
    inp.oninput = () => { clearTimeout(tm); tm = setTimeout(go, 450); }; inp.onkeydown = e => e.stopPropagation(); go();
  }, [['Back', back]]);
}
// post a question to a Status: friends see the choices, and the link has the answer
const idOf = x => { const i = ADVICE.indexOf(x); if (i >= 0) return 'advice.' + i; for (const t in BANK) for (const l in BANK[t]) { const k = BANK[t][l].indexOf(x); if (k >= 0) return [t, l, k].join('.'); } return ''; };
const byId = id => { const [t, l, k] = id.split('.'); return t === 'advice' ? ADVICE[+l] : BANK[t]?.[l]?.[+k]; };
function postQuestion() { const { x, list } = cur, shot = document.createElement('canvas'), v = ren.domElement; comp ? comp.render(.016) : ren.render(scene, cam); shot.height = Math.min(1600, v.height); shot.width = v.width * shot.height / v.height; shot.getContext('2d').drawImage(v, 0, 0, shot.width, shot.height); panel('Post this question', el => { const c = askCard(shot, x, list.map(o => o.t)); shareSheet(el, c, 'What would you do? Get the answer and play Padi Patrol free:', askUrl(idOf(x)), 'padi-patrol-question.jpg'); }, [['Back', () => { $('panel').hidden = true; $('next').focus(); }]]); }

function tally(k) { if (S.mode !== 'open') return; if (GOALS[S.gi % 5][0] !== k) return; if (++S.gn >= S.need2) { const b = 200 + S.lvlN * 50; S.score += b; S.shield = 100; toast(`Goal done. +${b}`, 'good', 2200); sfx.play('win'); newGoal(); } else hudGoal(); }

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
  phase = 'done'; auto = false; sfx.tense(0); const shot = snap(); show(); const acc = S.asked ? Math.round(S.right / S.asked * 100) : 0; if (won) S.score += Math.round(S.city) * 5;
  const key = 'best.' + S.lvl, old = store.get(key) || 0, rec = S.score > old; if (rec) store.set(key, S.score);
  const miss = [...new Map(S.missed.map(m => [m.t, m])).values()];
  const res = () => panel(won ? 'The city is safe' : 'The city went dark', el => {
    el.innerHTML = `<div class="big"></div><p></p><div class="row"><span><b>${S.right} of ${S.asked}</b>questions right</span><span><b>${S.stopped} of 6</b>attacks stopped</span><span><b>${acc}%</b>accuracy</span></div>`;
    el.querySelector('.big').textContent = S.score.toLocaleString('en'); el.querySelector('p').textContent = rec ? 'New best score on this device.' : `Your best is ${old.toLocaleString('en')}.`;
    if (miss.length) { const d = document.createElement('details'); d.open = miss.length < 4; d.innerHTML = '<summary>Go over what you missed</summary><ul></ul>'; miss.forEach(m => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = m.a + '. '; li.append(m.t + ' ', b, m.why); d.lastChild.append(li); }); el.append(d); }
    const a = document.createElement('p'); a.innerHTML = 'Want more practice? <a href="https://quizpadi.com/free" target="_blank" rel="noopener">Try the free questions on QuizPadi</a>'; el.append(a);
  }, [['Play again', () => begin(false), 1], ['Share my score', () => shareScore('patrol', S.score, [[S.stopped, 'attacks stopped'], [S.right, 'right answers'], [acc + '%', 'accuracy']], shot, res)], ['Main menu', menu]]); res();
}
function menu() { calmPowers(); body.classList.remove('late'); if (S.mode === 'open' && S.score > (store.get('best.open') || 0)) store.set('best.open', S.score); clear(); world.reset(false); S.mode = 'menu'; phase = 'none'; auto = false; paused = false; core.g.visible = boss.g.visible = false; U.uAtk.value.w = 0; $('panel').hidden = $('quiz').hidden = true; sfx.tense(0); show('menu'); best(); }
const best = () => { const l = document.querySelector('[name=lvl]:checked').value, d = store.get(`day.${today()}.${l}`); for (const [m, k] of [['patrol', 'best.' + l], ['rush', `best.rush.${l}`], ['survive', `best.survive.${l}`], ['open', 'best.open'], ['soc', `best.soc.${l}`]]) { const v = store.get(k); $('b-' + m).textContent = v ? `Best ${v.toLocaleString('en')}` : ''; } $('b-daily').textContent = d ? `Today ${d.toLocaleString('en')}` : ''; };
function panel(title, fill, acts) { $('ph').textContent = title; $('pb').replaceChildren(); fill($('pb')); $('pa').replaceChildren(...acts.map(([t, f, m]) => { const b = document.createElement('button'); b.textContent = t; if (m) b.className = 'main'; b.onclick = e => { sfx.play('click'); f(e); }; return b; })); $('panel').hidden = false; $('pa').firstElementChild.focus(); }
const helpHtml = () => `<dl>${(body.classList.contains('touch') ? [['Left circle', 'Fly and turn'], ['Drag the sky', 'Look around'], ['Up, Down', 'Climb, or land and walk'], ['Blast', 'Hold it. It helps you aim'], ['Dash, Spin, Slam, Power', 'Special moves'], ['Wall, Freeze, Hole, Drones', 'Block shots, freeze enemies, pull them in, or call helpers'], ['Talk button', 'Shows when you stand near someone']] : [['Move the mouse', 'Look and steer'], ['Left click', 'Shoot. Hold it to keep shooting'], ['Right click or <kbd>Z</kbd>', 'Power shot, a big explosion'], ['<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>', 'Move'], ['<kbd>Space</kbd> <kbd>C</kbd>', 'Go up, go down'], ['<kbd>Shift</kbd>', 'Boost, or run on the ground'], ['<kbd>Q</kbd> <kbd>R</kbd> <kbd>X</kbd>', 'Dash, spin attack, ground slam'], ['<kbd>1</kbd> Firewall', 'A bubble that throws shots back'], ['<kbd>2</kbd> Freeze', 'Frozen enemies take double damage'], ['<kbd>3</kbd> Black hole', 'Pulls everything in, then explodes'], ['<kbd>4</kbd> Drones', 'Two helpers that shoot for you'], ['<kbd>E</kbd>', 'Talk to someone near you'], ['<kbd>Esc</kbd> <kbd>M</kbd>', 'Pause and free the mouse, sound']]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p>Land on a street or a roof to walk. <b>Patrol:</b> clear the bugs at the red beam and answer two questions to stop each attack${coarse ? '' : ' (<kbd>G</kbd> flies you there)'}. <b>Open city:</b> no time limit. Help people, give good advice, fight bots and smash buildings. Bad advice brings bugs. <b>2-minute rush, Daily and Survival:</b> beat enemies quickly, one after another, to multiply your points.</p>`;
function pause(v = !paused) { if (body.className.indexOf('fly') < 0 || phase === 'done' || (v && !$('quiz').hidden)) return; paused = v; sfx.pause(v); if (!v) { $('panel').hidden = true; lock(); return; } letGo(); keys.clear(); mouseFire = false; panel('Paused', el => el.innerHTML = helpHtml(), [['Keep playing', () => pause(false), 1], [`Graphics: ${['Fast', 'Balanced', 'Best'][q]}`, e => { q = (q + 1) % 3; store.set('q', q); autoQ = false; quality(); e.target.textContent = `Graphics: ${['Fast', 'Balanced', 'Best'][q]}`; }], ...(roam() ? [['Finish and see my score', () => { paused = false; sfx.pause(false); over(); }]] : []), ['Main menu', () => { paused = false; sfx.pause(false); menu(); }]]); }

// ---------- questions ----------
let cur = null;
// Remember what this player has already seen, so new games bring new questions. The daily challenge ignores this: it is the same for everyone.
let seen = store.get('seen') || [];
function pick(topic) {
  const all = topic === 'advice' ? ADVICE : BANK[topic][S.lvl], rand = S.rng || Math.random, unused = all.filter(x => !S.used.has(x)); let left = unused;
  if (!S.rng) { left = unused.filter(x => !seen.includes(idOf(x))); if (!left.length) { const ids = all.map(idOf), last = seen.filter(v => ids.includes(v)).slice(-Math.ceil(all.length / 3)); seen = seen.filter(v => !ids.includes(v)).concat(last); left = all.filter(x => !last.includes(idOf(x)) && !S.used.has(x)); } }
  if (!left.length) { all.forEach(x => S.used.delete(x)); left = all.filter(x => x !== cur?.x); }
  const x = left[Math.floor(rand() * left.length)]; S.used.add(x); if (!S.rng) { const id = idOf(x); seen = seen.filter(v => v !== id); seen.push(id); store.set('seen', seen); } return x;
}
const TOPICS = Object.keys(BANK).filter(k => k !== 'boss');
function ask(who) {
  letGo(); mouseFire = false; const rand = S.rng || Math.random, some = () => TOPICS[Math.floor(rand() * TOPICS.length)]; let x = who?.q;
  if (!x) { const topic = !who ? phase === 'boss' ? 'boss' : site.id : who.wave ? some() : S.rng ? rand() < .5 ? 'advice' : some() : who.adv ? 'advice' : who.topic ||= some(); x = pick(topic); if (who) who.q = x; }
  const adv = ADVICE.includes(x), n = x.w.length; let spot; do { if (!S.bag.length) S.bag = shuffle([0, 1, 2, 3]); spot = S.bag.pop(); } while (spot > n); const list = shuffle(x.w.slice()).map(w => ({ t: w[0], no: w[1] })); list.splice(spot, 0, { t: x.a });
  cur = { x, list, spot, t: 0, done: false, who, adv }; $('quiz').classList.toggle('adv', adv); keys.clear(); touchFire = false; auto = false; body.classList.add('ask'); sfx.play('open');
  $('qk').textContent = who ? who.title || (adv ? `${who.name} asks for your advice` : `${who.name} needs your help`) : phase === 'boss' ? 'Botmaster question' : `${site.name} question`; $('qn').textContent = who ? '' : `${S.got} of ${S.need} solved`; $('qt').textContent = x.t; $('fb').replaceChildren(); $('next').hidden = $('post').hidden = true; $('qtime').hidden = false;
  $('opts').replaceChildren(...list.map((o, i) => { const b = document.createElement('button'), k = document.createElement('b'), s = document.createElement('span'); k.textContent = LETTERS[i]; s.textContent = o.t; b.append(k, s); b.onclick = () => answer(i); return b; })); $('quiz').hidden = false; $('quiz').scrollTop = 0;
}
function answer(i) {
  if (!cur || cur.done) return; cur.done = true; const ok = i === cur.spot, { x, list } = cur, bs = [...$('opts').children]; bs.forEach(b => b.disabled = true); bs[cur.spot].classList.add('ok'); if (!ok) bs[i].classList.add('no'); S.asked++; $('qtime').hidden = true;
  const line = (tag, t, c) => { const e = document.createElement(tag); if (c) e.className = c; e.textContent = t; return e; }, fb = $('fb');
  if (ok) { S.right++; S.got++; S.streak++; const speed = Math.max(0, Math.round((1 - cur.t / 20) * 100)), mult = Math.min(3, 1 + (S.streak - 1) * .5), pts = Math.round((200 + speed) * mult); S.score += pts; fb.append(line('strong', `${cur.adv ? 'Good advice' : 'Correct'}. +${pts}`, 'g'), line('p', x.why)); sfx.play('right'); if (!cur.who) $('qn').textContent = `${S.got} of ${S.need} solved`; }
  else { S.streak = 0; if (!cur.who) S.city = Math.max(0, S.city - 12); S.missed.push(x); fb.append(line('strong', cur.adv ? `That went wrong. ${LETTERS[cur.spot]} was the better advice.` : `Not this time. The answer is ${LETTERS[cur.spot]}.`, 'r')); const ul = document.createElement('ul'); list.forEach((o, k) => { const li = document.createElement('li'); li.append(line('b', LETTERS[k] + '. '), k === cur.spot ? x.why : o.no); ul.append(li); }); fb.append(ul, line('p', 'Tip: ' + x.tip, 'tip')); sfx.play('wrong'); shake = 1; }
  $('post').hidden = false; $('next').hidden = false; $('next').focus({ preventScroll: true }); if (!ok || innerHeight < 700) $('next').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
}
function proceed() {
  if (!cur?.done) return; const ok = !cur || $('fb').querySelector('.g'); $('quiz').hidden = true; body.classList.remove('ask'); const who = cur.who; cur = { x: cur.x }; if (S.mode !== 'menu') lock();
  const x = cur.x; if (who?.solo) { $('quiz').classList.remove('adv'); return panel(ok ? 'You got it' : 'Now you know', el => el.innerHTML = '<p>There is a whole city to save, and people who need good advice. It is free, and you do not need an account.</p>', [['Play the 2-minute rush', () => { $('panel').hidden = true; begin('rush'); }, 1], ['See all modes', () => $('panel').hidden = true]]); }
  if (who?.wave) { if (ok) { S.lives = Math.min(5, S.lives + 1); for (const k in cd) cd[k] = 0; toast('Extra life', 'good'); } S.shield = 100; return nextWave(); }
  if (who) { const adv = ADVICE.includes(x); who.ask = false; who.topic = who.q = null; if (!ok && adv) { say(who, x.bad); who.flee = 5; const at = V(who.x, 13, who.z); spawnBug(at, 7); spawnBug(at, 7); fx.burst(V(who.x, 4, who.z), '#ff3552', 40, 14, 1); sfx.play('alarm'); S.chain = 0; return; }
    say(who, ok ? one(adv ? ['Good advice. Thank you, Padi!', 'You saved me there!', 'I almost did the wrong thing.'] : ['Thank you, Padi!', 'Now I understand. Thank you!', 'I will tell my family too.']) : 'Ah, so that is the answer. Thank you!'); if (ok) { S.helped++; S.shield = 100; for (const k in cd) cd[k] = Math.min(cd[k], 1); if (timed()) { S.time += 10; toast('+10 seconds', 'good', 1500); } fx.burst(V(who.x, 4, who.z), '#19c37d', 50, 18, 1); fx.ring(V(who.x, 1, who.z), '#19c37d', 12, true); tally('help'); } return; } if (S.city <= 0) return finish(false);
  if (phase === 'boss') { if (S.got >= S.need) { phase = 'bossdead'; phaseT = 0; toast('Direct hit', 'good'); sfx.play('win'); } else { S.bossHp = 16; phaseT = 0; if (ok) { fx.burst(anchor, '#ff3552', 80, 40, 1.6); sfx.play('boom'); toast('He is weaker. Hit him again', 'good'); } else toast('His shield is back up', 'bad'); for (let i = 0; i < 2; i++) spawnBug(anchor, 30); } hudMission(); return; }
  if (S.got >= S.need) solved(); else { phase = 'open'; phaseT = -.2; if (!ok) { spawnBug(anchor, 15); phase = 'fight'; toast('One more bug got in', 'bad'); } } hudMission();
}
$('next').onclick = proceed; $('post').onclick = () => postQuestion();
const one = a => a[Math.floor(Math.random() * a.length)]; let sayer = null, sayT = 0;
function say(p, t) { sayer = p; sayT = 4.2; p.say = 4.2; $('say').textContent = t; sfx.play('talk'); }
function talk() { if (!pal || !$('quiz').hidden || down > 0) return; const p = pal; if (p.ask) return ask(p); say(p, world.chat()); }

// ---------- mouse capture ----------
const view = $('view'), locked = () => document.pointerLockElement === view; let freed = false, lostAt = -1e9;
function lock() { if (coarse || TEST || body.classList.contains('touch') || locked()) return; const go = () => { try { view.requestPointerLock?.()?.catch?.(() => 0); } catch { /* not allowed here; the mouse still steers */ } }; go(); setTimeout(() => { if (!locked() && playing()) go(); }, 1400); }
function letGo() { if (locked()) { freed = true; document.exitPointerLock(); } }
const playing = () => body.classList.contains('fly') && !paused && $('quiz').hidden && phase !== 'done';
document.addEventListener('pointerlockchange', () => { if (locked()) { freed = false; return; } mouseFire = false; if (!freed && playing()) { lostAt = performance.now(); pause(true); } freed = false; });

// ---------- input ----------
const keys = new Set(), map = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'tl', KeyD: 'r', ArrowRight: 'tr', Space: 'up', ShiftLeft: 'boost', ShiftRight: 'boost', KeyC: 'down', KeyF: 'fire' }, moves = { KeyQ: 'dash', KeyR: 'spin', KeyX: 'slam', KeyZ: 'power', Digit1: 'wall', Digit2: 'freeze', Digit3: 'hole', Digit4: 'drones' }, stick = { x: 0, y: 0, id: null };
let touchFire = false, drag = null, mouseFire = false;
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || desk) return; const inQuiz = !$('quiz').hidden; if (inQuiz && !$('panel').hidden) return;
  if (inQuiz) { const n = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3, KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3 }[e.code]; if (n !== undefined && n < cur.list.length && !e.repeat && cur.t > .35) answer(n); return; }
  if (e.code === 'KeyP' || e.code === 'Escape') { if (!e.repeat && performance.now() - lostAt > 400) pause(); return; } if (e.code === 'KeyM' && !e.repeat) return sound();
  if (!body.classList.contains('fly') || paused) return; if (e.code === 'KeyG' && !e.repeat) return guide(); if (e.code === 'KeyE') { if (!e.repeat) talk(); return; } if (moves[e.code]) { if (!e.repeat) mvq.add(moves[e.code]); return; } if (map[e.code]) { keys.add(map[e.code]); e.preventDefault(); if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur(); }
});
addEventListener('keyup', e => keys.delete(map[e.code])); addEventListener('blur', () => { keys.clear(); mouseFire = touchFire = false; if (body.classList.contains('fly') && !TEST) pause(true); });
const turn = (dx, dy, k) => { dx = clamp(dx, -160, 160); dy = clamp(dy, -160, 160); if (auto) { if ((autoM += Math.abs(dx)) < 140) return; auto = false; } mouseT = S.t; yaw -= dx * k; pitch = clamp(pitch - dy * k, -1.25, 1.25); }; let autoM = 0;
view.addEventListener('mousedown', e => { if (!playing() || drag) return; e.preventDefault(); if (!locked()) lock(); if (e.button === 0) mouseFire = true; if (e.button === 2) mvq.add('power'); });
addEventListener('mouseup', e => { if (e.button === 0) mouseFire = false; });
addEventListener('mousemove', e => { if (!playing() || drag || body.classList.contains('touch')) return; turn(e.movementX, e.movementY, .0024); });
view.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; body.classList.add('touch'); drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; view.setPointerCapture(e.pointerId); });
view.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId || !playing()) return; turn(e.clientX - drag.x, e.clientY - drag.y, .0062); drag.x = e.clientX; drag.y = e.clientY; });
const up = e => { if (drag?.id === e.pointerId) { drag = null; } }; view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up); view.addEventListener('contextmenu', e => e.preventDefault());
const st = $('stick'), nub = st.firstElementChild, mv = e => { const r = st.getBoundingClientRect(), R = r.width * .36; let x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; const l = Math.hypot(x, y); if (l > R) { x *= R / l; y *= R / l; } stick.x = x / R; stick.y = -y / R; nub.style.transform = `translate(${x}px,${y}px)`; auto = false; };
st.addEventListener('pointerdown', e => { stick.id = e.pointerId; st.setPointerCapture(e.pointerId); mv(e); }); st.addEventListener('pointermove', e => e.pointerId === stick.id && mv(e)); for (const n of ['pointerup', 'pointercancel']) st.addEventListener(n, () => { stick.id = null; stick.x = stick.y = 0; nub.style.transform = ''; });
for (const b of document.querySelectorAll('#btns button, #pbtns button')) { const k = b.dataset.k; b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); if (CD[k]) mvq.add(k); else keys.add(k); }); for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => keys.delete(k)); }
const guide = () => { if (S.mode !== 'patrol' || !['travel', 'fight', 'open', 'boss'].includes(phase)) return; auto = !auto; autoM = 0; if (auto) toast('Autopilot on', '', 1200); };
const sound = () => { $('bsound').textContent = sfx.toggle() ? 'Sound on' : 'Sound off'; };
$('talk').onclick = e => { e.currentTarget.blur(); talk(); }; $('guide').onclick = e => { e.currentTarget.blur(); guide(); }; $('bpause').onclick = () => pause(true); $('bsound').onclick = e => { e.currentTarget.blur(); sound(); }; document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go)); $('how').onclick = () => panel('How to play', el => el.innerHTML = helpHtml(), [['Got it', () => $('panel').hidden = true, 1]]);
document.querySelectorAll('[name=lvl]').forEach(r => r.onchange = best);

// ---------- the frame ----------
const F = V(), T = V(), W = V(), R = V(), tmp = V(); let slowF = 0, frames = 0, acc = 0, autoQ = true, last = 0, rt = 0;
const AIM = V(), Q = V();
function target() { let b = null, bs = assist; const see = (p, far) => { T.subVectors(p, cam.position); const d = T.length(); if (d > far) return; const s = T.dot(D) / d - d * (assist < .7 ? .0012 : .00004); if (s > bs) { bs = s; b = p; } }; for (const x of bugs) see(x.m.position, 175); for (const x of world.bots) see(x.mid, 160); if (phase === 'boss' && !bugs.length) see(boss.g.position, 190); return b; }
// where the middle of the screen points to
function aimPoint() { let t = cam.position.distanceTo(P) + 1; for (; t < 260; t += 2.5) { AIM.copy(cam.position).addScaledVector(D, t); if (AIM.y < 0 || inside(AIM.x, AIM.y, AIM.z)) break; } return AIM; }
function fire(big) { const t = target(); hero.fire(); const m = new THREE.Mesh(boltGeo, big ? powMat : boltMat); if (big) m.scale.set(5, 5, 1.1); else cool = .13; m.position.copy(hero.muzzle); const d = tmp.subVectors(t || aimPoint(), hero.muzzle).normalize().clone(); m.lookAt(tmp.copy(m.position).add(d)); scene.add(m); bolts.push({ m, d, t: 1.5, aim: t, big }); sfx.play(big ? 'power' : 'shot'); }
const powMat = new THREE.MeshBasicMaterial({ color: '#ffc53d', fog: false }); powMat.color.multiplyScalar(2.4);
function killBug(k) { const g = bugs[k]; fx.burst(g.m.position, '#ff3552', 46, 26, 1.1); fx.burst(g.m.position, '#ffc53d', 20, 18, .8); fx.ring(g.m.position, '#ff6b57', 9); sfx.play('boom'); drop(bugs, k); points(50); if (S.mode === 'open') tally('bot'); else if (S.mode === 'patrol') hudMission(); S.beaten++; }
function hitBoss(n, p) { fx.burst(p, bugs.length ? '#6f7a7a' : '#ff5a6e', 12, 18, .9); if (bugs.length || phaseT < 1.5) return; S.bossHp -= n; boss.hit(); sfx.play('hit'); hudMission(); }
function explode(p, r, dmg, c = '#ffc53d') {
  p = p.clone(); fx.burst(p, c, 70, r * 2.2, 1.6); fx.burst(p, '#ff6b57', 40, r * 1.5, 1.3); fx.ring(p, c, r * 1.3); shake = Math.max(shake, clamp(1.3 - p.distanceTo(P) / 120, .2, 1)); sfx.play('boom'); world.scare(p.x, p.z, 50);
  for (let k = bugs.length - 1; k >= 0; k--) if (bugs[k].m.position.distanceTo(p) < r + 2 && (bugs[k].hp -= dmg) <= 0) killBug(k); for (const b of world.bots.slice()) if (b.mid.distanceTo(p) < r + 2) world.hitBot(b, dmg, b.mid); for (const k of world.near(p, r * .45)) world.hurt(k, dmg, p);
  if (phase === 'boss' && boss.g.position.distanceTo(p) < r + 12) hitBoss(Math.ceil(dmg / 4), p); for (let i = orbs.length - 1; i >= 0; i--) if (orbs[i].m.position.distanceTo(p) < r + 4) drop(orbs, i);
}
function harm(n) { if (inv > 0 || wallT > 0) return; S.shield -= n; inv = .5; shake = Math.max(shake, .6); $('hurt').style.opacity = .8; sfx.play('hurt'); if (S.shield <= 0) { down = 2.2; S.shield = 100; S.score = Math.max(0, S.score - 100); fx.burst(P, '#6fe3ff', 70, 26); sfx.play('boom'); S.chain = 0; if (S.mode === 'survive') { S.lives--; if (S.lives <= 0) { toast('Out of lives', 'bad'); S.end = 1.4; } else toast(`${S.lives} ${S.lives === 1 ? 'life' : 'lives'} left`, 'bad'); } else toast('Shield broken. Restarting', 'bad'); } }

// ---------- powers ----------
const iceM = new THREE.MeshStandardMaterial({ color: '#bfefff', emissive: '#2f8fb5', emissiveIntensity: .5, transparent: true, opacity: .5, roughness: .1, depthWrite: false }), iceG = new THREE.IcosahedronGeometry(1, 0), backM = new THREE.MeshBasicMaterial({ color: '#7dffc4', fog: false }); backM.color.multiplyScalar(2);
function calmPowers() { wallT = droneT = 0; if (bub) bub.visible = false; mini.forEach(m => m.visible = false); if (hole) { scene.remove(hole.g); for (const b of world.bots) { b.held = false; b.g.position.y = 0; } hole = null; } }
function makePowers() {
  bub = new THREE.Group(); const c = new THREE.MeshBasicMaterial({ color: '#6fe3ff', wireframe: true, transparent: true, opacity: .2, depthWrite: false, blending: THREE.AdditiveBlending }), d = new THREE.MeshBasicMaterial({ color: '#1c86a8', transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }); bub.add(new THREE.Mesh(new THREE.IcosahedronGeometry(3.6, 2), c), new THREE.Mesh(new THREE.SphereGeometry(3.55, 28, 18), d)); bub.visible = false; scene.add(bub);
  const wh = new THREE.MeshStandardMaterial({ color: '#f3f6f2', roughness: .3 }), gr = new THREE.MeshBasicMaterial({ color: '#3dffb0' }); gr.color.multiplyScalar(1.8); mini = [0, 1].map(() => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(.34, 18, 14), wh)); const e = new THREE.Mesh(new THREE.TorusGeometry(.5, .06, 8, 28), gr); e.rotation.x = 1.57; const eye = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), gr); eye.position.z = -.28; g.add(e, eye); g.visible = false; scene.add(g); return g; });
}
const foesAt = (p, r) => [...bugs.filter(b => b.m.position.distanceTo(p) < r).map(b => ({ bug: b, p: b.m.position })), ...world.bots.filter(b => b.mid.distanceTo(p) < r).map(b => ({ bot: b, p: b.mid }))].sort((a, b) => a.p.distanceTo(p) - b.p.distanceTo(p));
const strike = (f, n, p) => { if (f.bot) world.hitBot(f.bot, n, p); else { const k = bugs.indexOf(f.bug); if (k >= 0 && (f.bug.hp -= f.bug.ice > 0 ? n * 2 : n) <= 0) killBug(k); } };
function powers(dt, go) {
  if (go('wall')) { wallT = 5; sfx.play('open'); fx.ring(P, '#6fe3ff', 8); } wallT -= dt; bub.visible = wallT > 0; if (wallT > 0) { bub.position.copy(P); bub.rotation.y += dt; bub.rotation.x += dt * .4; bub.scale.setScalar(Math.min(1, wallT * 4, (5 - wallT) * 6 + .1)); }
  if (go('freeze')) { sfx.play('power'); fx.ring(P, '#bfefff', 75, true); fx.ring(P, '#bfefff', 40); for (const f of foesAt(P, 85)) { const e = f.bot || f.bug, g = f.bot ? e.g : e.m; e.ice = 4.5; if (!e.cube) { e.cube = new THREE.Mesh(iceG, iceM); e.cube.scale.set(...(f.bot ? [3, 4.6, 3] : [2.4, 1.9, 2.9])); if (f.bot) e.cube.position.y = 3.8; g.add(e.cube); } fx.burst(f.p, '#bfefff', 24, 10, .8); } }
  if (go('hole')) { aimPoint(); const p = AIM.clone(); if (p.distanceTo(P) > 62) p.copy(P).addScaledVector(D, 50); p.y = Math.max(p.y, heightAt(p.x, p.z, 2) + 8, 10); const g = new THREE.Group(), blk = new THREE.Mesh(new THREE.SphereGeometry(2.6, 28, 20), new THREE.MeshBasicMaterial({ color: '#020005', fog: false })); g.add(blk); for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(3.2 + i * 1.15, .3 - i * .04, 8, 60), new THREE.MeshBasicMaterial({ color: ['#fff0c4', '#ffb347', '#ff5a9e', '#8a5cff'][i], fog: false })); m.material.color.multiplyScalar(1.7); m.rotation.set(1.15, i * .12, 0); g.add(m); } g.position.copy(p); scene.add(g); hole = { g, p, t: 0 }; sfx.play('power'); world.scare(p.x, p.z, 60); }
  if (hole) { const h = hole; h.t += dt; h.g.scale.setScalar(1.7 * Math.min(1, h.t * 4) * (h.t > 2.6 ? Math.max(.05, 1 - (h.t - 2.6) * 4) : 1)); h.g.rotation.y += dt * 5; world.pull(h.p, dt); for (let i = 0; i < 4; i++) { const a = Math.random() * 6.28, q = 9 + Math.random() * 9; fx.spark(h.p.x + Math.cos(a) * q, h.p.y + (Math.random() - .5) * 8, h.p.z + Math.sin(a) * q, -Math.cos(a) * 26, 0, -Math.sin(a) * 26, i % 2 ? '#ffb347' : '#b28cff', .5, .9, .2); }
    for (const f of foesAt(h.p, 58)) { const k = 1 - Math.exp(-dt * (1.2 + h.t * 1.6)); if (f.bug) { f.bug.m.position.lerp(h.p, k); f.bug.ice = Math.max(f.bug.ice || 0, .1); } else { const b = f.bot; b.held = true; b.g.position.lerp(T.set(h.p.x, h.p.y - 3.5 * b.s, h.p.z), k * (b.heavy ? .55 : .9)); b.g.rotation.y += dt * 6; b.mid.copy(b.g.position).setY(b.g.position.y + 4 * b.s); } }
    if (h.t > 2.8) { scene.remove(h.g); hole = null; for (const b of world.bots) if (b.held) { b.held = false; b.g.position.y = 0; } explode(h.p, 24, 16, '#b28cff'); fx.ring(h.p, '#ffb347', 40, true); } }
  if (go('drones')) { droneT = 11; sfx.play('open'); } droneT -= dt; mini.forEach((m, i) => { m.visible = droneT > 0; if (droneT <= 0) return; const a = S.t * 1.8 + i * 3.14; m.position.lerp(tmp.set(P.x + Math.cos(a) * 2.7 + D.x * 2, P.y + 1.7 + Math.sin(S.t * 3 + i) * .3, P.z + Math.sin(a) * 2.7 + D.z * 2), m.fresh ? 1 : Math.min(1, dt * 9)); m.gun = (m.gun ?? i * .2) - dt; if (m.gun < 0) { const f = foesAt(m.position, 120).find(f => { for (let k = 1; k < 8; k++) if (inside(m.position.x + (f.p.x - m.position.x) * k / 8, m.position.y + (f.p.y - m.position.y) * k / 8, m.position.z + (f.p.z - m.position.z) * k / 8)) return false; return true; }); m.gun = .34; if (f) { m.lookAt(tmp.copy(m.position).multiplyScalar(2).sub(f.p)); const b = new THREE.Mesh(boltGeo, boltMat); b.position.copy(m.position); const d = tmp.subVectors(f.p, m.position).normalize().clone(); b.lookAt(f.p); scene.add(b); bolts.push({ m: b, d, t: 1.3, aim: f.p }); } } });
}

function sim(dt) {
  S.t += dt; phaseT += dt; cool -= dt; inv -= dt; down -= dt; const on = k => keys.has(k), can = down <= 0;
  let f = (on('f') ? 1 : 0) - (on('b') ? 1 : 0) + stick.y, tr = (on('tl') ? 1 : 0) - (on('tr') ? 1 : 0) - stick.x * .95, si = (on('r') ? 1 : 0) - (on('l') ? 1 : 0), li = (on('up') ? 1 : 0) - (on('down') ? 1 : 0), bo = on('boost'); f = clamp(f, -1, 1);
  if (auto && (f || tr || si)) auto = false; autoM = Math.max(0, autoM - dt * 90); assist = body.classList.contains('touch') || auto ? .55 : S.t - mouseT > 2.5 ? .8 : .982;
  const goal = phase === 'boss' ? boss.g.position : anchor;
  if (auto) {
    T.subVectors(goal, P); const flat = Math.hypot(T.x, T.z), want = Math.atan2(-T.x, -T.z); let d = Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw)); tr = clamp(d * 2.2, -1, 1);
    const stop = phase === 'boss' ? 62 : 36; f = flat > stop ? (Math.abs(d) < .7 ? 1 : .1) : flat < stop - 10 ? -.5 : 0; bo = flat > 170 && Math.abs(d) < .3; let wantY = goal.y + 3; for (let k = 12; k < Math.min(flat, 120); k += 12) wantY = Math.max(wantY, heightAt(P.x - Math.sin(yaw) * k, P.z - Math.cos(yaw) * k, 5) + 12); li = clamp((wantY - P.y) * .12, -1, 1); if (wantY - P.y > 24) f *= .25; pitch += (0 - pitch) * dt * 3;
  }
  if (!can) f = tr = li = si = 0;
  yaw += tr * dt * 1.75; F.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)); R.set(Math.cos(yaw), 0, -Math.sin(yaw));
  for (const k in cd) cd[k] -= dt; const go = k => can && mvq.has(k) && cd[k] <= 0 && (cd[k] = CD[k]); dashT -= dt; spinT -= dt;
  let surf = heightAt(P.x, P.z, .5); if (P.y < surf - 1) surf = 0; const land = Math.abs(P.z) > 139.5 || surf > 0; ground = !slam && land && li <= 0 && P.y < surf + FEET + (ground ? 1.2 : .35) && !auto && can;
  if (go('dash')) { dashV.copy(F).multiplyScalar(f || (si ? 0 : 1)).addScaledVector(R, si); if (ground) dashV.y = 0; dashV.normalize(); dashT = .24; dashSide = -si; inv = Math.max(inv, .45); sfx.play('dash'); fx.ring(P, '#6fe3ff', 7); }
  if (go('spin')) { spinT = .55; inv = Math.max(inv, .5); sfx.play('dash'); fx.ring(P, '#3dffb0', 15, true); for (let k = bugs.length - 1; k >= 0; k--) if (bugs[k].m.position.distanceTo(P) < 15 && (bugs[k].hp -= 3) <= 0) killBug(k); for (const b of world.bots.slice()) if (b.mid.distanceTo(P) < 13 * b.s) world.hitBot(b, 5, b.mid); for (let k = orbs.length - 1; k >= 0; k--) if (orbs[k].m.position.distanceTo(P) < 20) { fx.burst(orbs[k].m.position, '#3dffb0', 8, 10, .7); drop(orbs, k); } }
  if (go('slam')) { slam = true; inv = 1; sfx.play('dash'); } if (go('power')) fire(true); powers(dt, go); mvq.clear();
  if ((S.chainT -= dt) < 0) S.chain = 0; if (timed()) { S.time -= dt; S.lvlN = 1 + Math.floor(S.t / 16); hudTimed(); if (S.time <= 0) return over(); }
  if (S.end && (S.end -= dt) <= 0) { S.end = 0; return over(); }
  if (S.mode === 'survive' && !S.end) { hudWave(); if (!bugs.length && !world.bots.length) { if (!S.gap) { toast('Wave cleared', 'good', 1500); S.score += 100 * S.wave; } S.gap += dt; if (S.gap > 1.7) return ask({ wave: true, title: 'Answer for an extra life' }); } }
  if (ground) { W.set(-Math.sin(yaw), 0, -Math.cos(yaw)).multiplyScalar(f).addScaledVector(R, si); if (W.lengthSq() > 1) W.normalize(); W.multiplyScalar(bo ? 27 : 13); vel.lerp(W, 1 - Math.exp(-dt * 11)); vel.y = 0; }
  else { const sp = f > 0 ? (bo ? 98 : 50) : 24; W.copy(F).multiplyScalar(f * sp).addScaledVector(R, si * (bo ? 60 : 34)); W.y += li * 34; if (!can) W.y = -14; vel.lerp(W, 1 - Math.exp(-dt * (f || li || si ? 3.2 : 2.6))); }
  if (dashT > 0) { vel.copy(dashV).multiplyScalar(150); for (let i = 0; i < 4; i++) fx.spark(P.x + (Math.random() - .5) * 2, P.y + (Math.random() - .5) * 3, P.z + (Math.random() - .5) * 2, 0, 0, 0, '#6fe3ff', .4, 1.1); } else if (dashT > -dt) vel.multiplyScalar(.45);
  if (slam) { vel.set(0, -170, 0); fx.spark(P.x, P.y + 1, P.z, 0, 10, 0, '#ffc53d', .5, 1.6); if (P.y - surf - FEET < 170 * dt) { slam = false; P.y = surf + FEET; vel.set(0, 0, 0); inv = .4; tmp.set(P.x, surf, P.z); if (land) { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; world.puff(P.x + Math.cos(a) * 4, surf + 1.5, P.z + Math.sin(a) * 4, 9, Math.cos(a) * 26, 2, Math.sin(a) * 26, 1.4); } explode(tmp, 22, 9); fx.ring(tmp, '#ffc53d', 32, true); } else { fx.burst(tmp, '#bfeef0', 90, 30, 1.4); fx.ring(tmp, '#bfeef0', 26, true); sfx.play('boom'); } } }
  const vy0 = P.y; P.addScaledVector(vel, dt); const bump = collide(P); if (bump) { if (dashT > 0 && P.y < bump.h) { const k = bump.k; dashT = 0; vel.multiplyScalar(-.15); if (k) { world.hurt(k, 6, P); shake = Math.max(shake, .5); } } else if (!ground) vel.multiplyScalar(1 - dt * 3); }
  if (ground && !bump) P.y = Math.max(vy0 - dt * 9, surf + FEET); P.y = clamp(P.y, Math.abs(P.z) < 140 ? 1.2 : FEET, 290); const lim = 640; for (const a of ['x', 'z']) if (Math.abs(P[a]) > lim) { P[a] = Math.sign(P[a]) * lim; vel[a] *= -.3; }
  hero.walk = ground ? Math.hypot(vel.x, vel.z) / 14 : -1; hero.spin = spinT > 0 ? (1 - spinT / .55) * 12.566 : 0; hero.barrel = dashSide && dashT > -.25 ? dashSide * (1 - (dashT + .25) / .49) * 6.283 : 0; hero.dive = slam ? 1 : 0;
  hero.root.position.copy(P); hero.root.rotation.y = yaw; const spd = vel.length() / 50; hero.update(dt, f < 0 ? .1 : spd, clamp(tr - si * .8, -1, 1), clamp(li + pitch * f, -1, 1), calm);
  hero.root.visible = down <= 0 || Math.floor(S.t * 12) % 2 === 0; S.shield = Math.min(100, S.shield + dt * 3); sfx.wind(clamp(spd, 0, 2) / 2);
  if (spd > .45 && !ground) for (const s of [-1, 1]) { tmp.set(s * .3, -.4 - Math.random() * .3, 2.4).applyMatrix4(hero.root.matrixWorld); fx.spark(tmp.x, tmp.y, tmp.z, -vel.x * .1, -vel.y * .1, -vel.z * .1, spd > 1.4 ? '#ffd27a' : '#3dffb0', .5, .5 + spd * .3); }
  if (P.y < 5 && !ground && Math.abs(P.z) < 138 && spd > .3) for (let i = 0; i < 3; i++) fx.spark(P.x + (Math.random() - .5) * 3, 0, P.z + (Math.random() - .5) * 3, (Math.random() - .5) * 12, 6 + Math.random() * 9, (Math.random() - .5) * 12, '#bfeef0', .7, .7);
  if ((on('fire') || mouseFire || touchFire) && cool <= 0 && can) fire();

  world.update(dt, P, S.t, S.lvlN, can); const was = pal; pal = S.mode === 'menu' ? null : world.closest(P); if (pal && pal !== was && pal.ask) sfx.play('talk');
  if ((S.mode === 'open' || timed()) && (S.squad -= dt) < 0) { S.squad = 26; if (bugs.length < 3 && P.y > 8) { const a = Math.random() * 6.28, at = V(P.x + Math.cos(a) * 90, Math.max(P.y, 30) + 12, P.z + Math.sin(a) * 90); for (let i = 0; i < Math.min(5, 2 + S.lvlN / 3 | 0); i++) spawnBug(at, 12); toast('Bug swarm', 'bad', 1400); } }
  if (roam() && bugs.length) { const at = bugs[0].at; T.subVectors(P, at); T.y = 0; const d = T.length(); if (d > 34) at.addScaledVector(T, Math.min(1, 24 * dt / d)); at.y += (Math.max(heightAt(at.x, at.z, 12) + 14, P.y + 7) - at.y) * dt * .8; if (d > 330) { if (S.mode === 'survive') for (const g of bugs) g.at.set(P.x + 60, P.y + 20, P.z); else while (bugs.length) drop(bugs, 0); } }

  // bolts
  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i]; b.t -= dt; if (b.aim) { tmp.subVectors(b.aim, b.m.position).normalize(); b.d.lerp(tmp, Math.min(1, dt * 9)).normalize(); b.m.lookAt(tmp.copy(b.m.position).add(b.d)); }
    const p = b.m.position, n = Math.ceil(210 * dt / 3); let gone = b.t < 0;
    for (let q = 0; q < n && !gone; q++) {
      p.addScaledVector(b.d, 210 * dt / n); const so = solidAt(p.x, p.y, p.z); let hit = !!so || (p.y < 0 && Math.abs(p.z) > 140) || p.y < -1.2;
      if (!hit) for (let k = bugs.length - 1; k >= 0; k--) if (bugs[k].m.position.distanceTo(p) < 3.6) { hit = true; if (!b.big) { const g = bugs[k]; g.hp -= g.ice > 0 ? 2 : 1; g.kick = 1; fx.burst(p, '#ff8a5c', 10, 14, .7); sfx.play('hit'); if (g.hp <= 0) killBug(k); } break; }
      if (!hit) for (const t of world.bots) if (t.mid.distanceTo(p) < 3.1 * t.s) { hit = true; if (!b.big) world.hitBot(t, 1, p); break; }
      if (!hit && phase === 'boss' && !(bugs.length && b.aim && b.aim !== boss.g.position) && boss.g.position.distanceTo(p) < 14) { hit = true; if (!b.big) hitBoss(1, p); }
      if (hit) { gone = true; if (b.big) explode(p, 17, 12); else if (so) { fx.burst(p, '#ffd9a0', 7, 10, .6); if (so.k) world.hurt(so.k, 1, p); } }
    }
    if (gone) drop(bolts, i);
  }
  // bugs
  for (const g of bugs) {
    if (g.ice > 0) { g.ice -= dt; if (g.ice <= 0 && g.cube) { g.m.remove(g.cube); g.cube = null; } g.m.scale.setScalar(1.35); continue; }
    g.in = Math.min(1, g.in + dt); g.a += g.v * dt * (phase === 'travel' ? .7 : 1); g.kick = Math.max(0, (g.kick || 0) - dt * 4); T.set(g.at.x + Math.cos(g.a) * g.r, g.at.y + g.y + Math.sin(S.t * 1.7 + g.a * 2) * 3, g.at.z + Math.sin(g.a) * g.r); const near = P.distanceTo(g.at) < 90; if (phase === 'travel') g.m.position.copy(T); else g.m.position.lerp(T, Math.min(1, dt * 4)); if (g.m.position.lengthSq() < 1) g.m.position.copy(T);
    if (near) g.m.lookAt(tmp.copy(g.m.position).multiplyScalar(2).sub(P)); else g.m.rotation.y = -g.a - (g.v > 0 ? Math.PI : 0); g.m.rotation.z += Math.sin(S.t * 22 + g.a) * .12; g.m.scale.setScalar(1.35 * g.in * (1 + g.kick * .3)); g.t -= dt;
    if (near && g.t < 0 && phase !== 'travel') { g.t = 2.8 + Math.random() * 3; makeOrb(g.m.position, tmp.subVectors(P, g.m.position).normalize().clone()); }
  }
  for (let i = orbs.length - 1; i >= 0; i--) { const o = orbs[i], p = o.m.position; o.t -= dt; p.addScaledVector(o.d, o.v * dt); if (wallT > 0 && !o.mine && p.distanceTo(P) < 6.5) { o.mine = true; const f = foesAt(p, 130)[0]; f ? o.d.subVectors(f.p, p).normalize() : o.d.negate(); o.v = 85; o.t = 3; o.m.material = backM; sfx.play('hit'); fx.burst(p, '#6fe3ff', 10, 10, .6); } if (o.mine) { const f = foesAt(p, 4.5)[0]; if (f) { strike(f, 5, p.clone()); o.t = -1; } } else if (p.distanceTo(P) < 2.4 && down <= 0) { harm(14); o.t = -1; } if (o.t < 0 || inside(p.x, p.y, p.z)) { fx.burst(p, '#ff3552', 6, 8, .6); drop(orbs, i); } }
  for (let i = coins.length - 1; i >= 0; i--) { const c = coins[i].m; c.rotation.z += dt; if (c.position.distanceTo(P) < 6) { fx.burst(c.position, '#ffc53d', 26, 16, .8); fx.ring(c.position, '#ffc53d', 9); sfx.play('ring'); tally('ring'); S.score += Math.round(25 * mult()); if (timed()) S.time += 3; S.shield = Math.min(100, S.shield + 15); drop(coins, i); if (roam()) freeCoins(); } }

  // phases
  core.update(dt, phase === 'open'); const A = U.uAtk.value, Hh = U.uHeal.value; if (Hh.y > 0) { Hh.w += dt * 95; Hh.y = Math.max(0, 1 - Hh.w / 330); }
  if (['travel', 'fight', 'open'].includes(phase)) { A.w = Math.min(120, A.w + dt * (A.w < 45 ? 14 : .8)); S.city -= dt * .07; }
  if (phase === 'travel' && P.distanceTo(anchor) < 85) { phase = 'fight'; phaseT = 0; auto = false; toast('Blast the bugs', '', 1600); hudMission(); }
  if (phase === 'fight' && !bugs.length) { phase = 'open'; phaseT = 0; toast('Shield down', 'good', 900); sfx.play('open'); hudMission(); }
  if (phase === 'open' && phaseT > .9) return ask();
  if (phase === 'healed' && phaseT > 3.4) nextSite();
  if (phase === 'boss' && S.bossHp <= 0) { fx.ring(boss.g.position, '#ffc53d', 40); sfx.play('boom'); return ask(); }
  if (phase === 'boss') { const g = boss.g.position; g.y += (88 + Math.sin(S.t * .7) * 5 - g.y) * Math.min(1, dt * .9); anchor.copy(g); S.shot = (S.shot ?? 3) - dt; if (S.shot < 0 && phaseT > 3 && P.distanceTo(g) < 170) { S.shot = 2.4; for (const k of [-.16, 0, .16]) { const m = new THREE.Mesh(orbGeo, orbMat); m.scale.setScalar(1.35); tmp.subVectors(P, g).normalize().applyAxisAngle(V(0, 1, 0), k); m.position.copy(g).addScaledVector(tmp, 13); scene.add(m); orbs.push({ m, d: tmp.clone(), v: 40, t: 5 }); } } }
  if (phase === 'bossdead') { const g = boss.g; g.rotation.z += dt * 1.5; g.position.y -= dt * 12 * phaseT; if (Math.random() < dt * 14) { tmp.copy(g.position).add(V((Math.random() - .5) * 22, (Math.random() - .5) * 22, (Math.random() - .5) * 22)); fx.burst(tmp, Math.random() < .5 ? '#ffc53d' : '#ff3552', 40, 26, 1.6); sfx.play('boom'); shake = .5; } if (phaseT > 2.8 && g.visible) { fx.burst(g.position, '#ffc53d', 200, 70, 2.4); fx.burst(g.position, '#19c37d', 160, 60, 2.2); fx.ring(g.position, '#19c37d', 130, true); g.visible = false; S.stopped++; A.w = 0; U.uHeal.value.set(-190, 1, 0, 0); sfx.play('win'); toast('City saved', 'good', 3000); while (bugs.length) drop(bugs, 0); } if (phaseT > 5.4) finish(true); }
  if (S.city <= 0 && S.mode === 'patrol' && phase !== 'done') finish(false);
}

let camK = 1;
function camera(dt) {
  if (S.mode === 'menu') { if (cam.view?.enabled !== true) camP.copy(P); const t = U.uTime.value * .05 + 2.45, wide = cam.aspect > 1; P.set(-96, 62, 26); hero.root.position.copy(P); hero.root.visible = true; const a = Math.sin(t * 2) * .16 + 3.42; hero.root.rotation.y = a - Math.PI + Math.PI + .32; hero.update(dt, .04, 0, 0, calm);
    cam.position.set(P.x + Math.sin(a + Math.PI) * 6.6, P.y + .1, P.z + Math.cos(a + Math.PI) * 6.6); cam.lookAt(P.x, P.y + .45, P.z); if (cam.fov !== 48) { cam.fov = 48; cam.updateProjectionMatrix(); } cam.setViewOffset(innerWidth, innerHeight, wide ? -innerWidth * .2 : 0, wide ? 0 : innerHeight * .2, innerWidth, innerHeight); return; }
  if (cam.view?.enabled) cam.clearViewOffset();
  const quiz = !$('quiz').hidden || phase === 'done'; let d = yaw - camYaw; camYaw += d * (1 - Math.exp(-dt * (body.classList.contains('touch') || auto ? 9 : 40))); const sp = vel.length() / 50;
  if (quiz) { camYaw = yaw += dt * .06; }
  const cp = Math.cos(pitch); D.set(-Math.sin(camYaw) * cp, Math.sin(pitch), -Math.cos(camYaw) * cp); const dist = quiz ? 15 : ground ? 8 : 8.8 + Math.min(sp, 2) * 1.2, up = ground ? 2.6 : 2.9;
  camP.lerp(tmp.set(P.x, P.y + up, P.z), 1 - Math.exp(-dt * 16)); let k = 1; for (let i = 1; i <= 10; i++) { const u = i / 10 * dist; if (inside(camP.x - D.x * u, camP.y - D.y * u, camP.z - D.z * u) || camP.y - D.y * u < .7) { k = Math.max(.12, (i - 1) / 10); break; } } camK = k < camK ? k : camK + (k - camK) * Math.min(1, dt * 5);
  cam.position.copy(camP).addScaledVector(D, -dist * camK); if (camK < .5) cam.position.y += (.5 - camK) * 2; cam.lookAt(T.copy(cam.position).addScaledVector(D, 50)); shake = Math.max(0, shake - dt * 2); if (!calm) cam.position.add(tmp.set(Math.random() - .5, Math.random() - .5, 0).multiplyScalar(shake * .7));
  const wf = 62 + clamp(sp - .7, 0, 1.3) * 14; fov += (wf - fov) * Math.min(1, dt * 4); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); $('speed').style.opacity = calm ? 0 : clamp(sp - 1.1, 0, 1);
}

const chips = [...document.querySelectorAll('[data-m]')], rad = $('radar').getContext('2d'); let shown = {};
const put = (id, v) => { if (shown[id] !== v) { shown[id] = v; $(id).textContent = v; } };
function hud(dt) {
  put('pts', S.score.toLocaleString('en')); put('combo', S.chain > 2 ? `${S.chain} in a chain${mult() > 1 ? `, x${mult()} points` : ''}` : S.streak > 1 ? `${S.streak} right in a row` : ''); const cb = $('cityb'), sb = $('shb'); cb.firstElementChild.style.width = clamp(S.city, 0, 100) + '%'; cb.classList.toggle('low', S.city < 35); sb.firstElementChild.style.width = clamp(S.shield, 0, 100) + '%';
  $('hurt').style.opacity = Math.max(0, (+$('hurt').style.opacity || 0) - dt * 2); keysT -= dt; if (keysT < 0) $('keys').style.opacity = 0; $('guide').classList.toggle('on', auto); $('guide').style.visibility = phase === 'travel' || (phase === 'boss' && P.distanceTo(anchor) > 120) ? '' : 'hidden';
  const mk = $('mark'), act = ['travel', 'fight', 'open', 'boss'].includes(phase);
  if (act) { T.copy(anchor).project(cam); const w = innerWidth, h = innerHeight, back = T.z > 1; let x = (back ? -T.x : T.x) * w / 2 + w / 2, y = (back ? 1 : -T.y) * h / 2 + h / 2; const off = back || x < 40 || x > w - 40 || y < 110 || y > h - 120, d = P.distanceTo(anchor); mk.style.display = d > (phase === 'boss' ? 120 : 60) ? 'block' : 'none'; if (off) { const a = Math.atan2(y - h / 2, x - w / 2); const m = Math.min((w / 2 - 50) / Math.abs(Math.cos(a) || .001), (h / 2 - 130) / Math.abs(Math.sin(a) || .001)); x = w / 2 + Math.cos(a) * m; y = h / 2 + Math.sin(a) * m; mk.style.setProperty('--a', a + 'rad'); } mk.classList.toggle('edge', off); mk.style.transform = `translate(${x | 0}px,${y | 0}px)`; mk.lastElementChild.textContent = Math.round(d) + ' m'; } else mk.style.display = 'none';
  const quizUp = !$('quiz').hidden, tag = (el, x, y, z, on) => { T.set(x, y, z).project(cam); if (!on || T.z > 1) { el.hidden = true; return; } el.hidden = false; el.style.transform = `translate(${(T.x + 1) * innerWidth / 2 | 0}px,${(1 - T.y) * innerHeight / 2 | 0}px) translate(-50%,-100%)`; };
  if (pal) put('talkt', pal.ask ? `${pal.adv ? 'Advise' : 'Help'} ${pal.name}` : `Talk to ${pal.name}`); tag($('talk'), pal?.x, 5, pal?.z, pal && !quizUp && !(sayT > 0 && sayer === pal)); sayT -= dt; tag($('say'), sayer?.x, 4.4, sayer?.z, sayer && sayT > 0 && !quizUp);
  for (const b of chips) { const v = clamp(1 - cd[b.dataset.m] / CD[b.dataset.m], 0, 1).toFixed(2); if (shown[b.dataset.m] !== v) { shown[b.dataset.m] = v; b.style.setProperty('--v', v); b.classList.toggle('rdy', v === '1.00'); document.querySelector(`#touch [data-k=${b.dataset.m}]`).classList.toggle('wait', v !== '1.00'); } }
  const t = target(), am = $('aim'); if (t) { T.copy(t).project(cam); am.style.opacity = 1; am.style.transform = `translate(${(T.x + 1) * innerWidth / 2}px,${(1 - T.y) * innerHeight / 2}px) rotate(${S.t * 90 % 360}deg)`; } else am.style.opacity = 0;
  if ((rt -= dt) > 0) return; rt = .05; const g = rad, c = 132, sc = 128 / 420; g.clearRect(0, 0, 264, 264); g.save(); g.beginPath(); g.arc(c, c, 128, 0, 7); g.clip(); g.fillStyle = '#06130fe0'; g.fillRect(0, 0, 264, 264); g.translate(c, c); g.rotate(yaw); g.fillStyle = '#1f5a63'; const X = v => (v - P.x) * sc, Z = v => (v - P.z) * sc; g.fillRect(X(-900), Z(-900), 1800 * sc, 1800 * sc); g.fillStyle = '#17352b'; for (const s of [-1, 1]) g.fillRect(X(-600), Z(s > 0 ? 140 : -590), 1200 * sc, 450 * sc); g.fillStyle = '#b9d2c7'; g.fillRect(X(33), Z(-140), 16 * sc, 280 * sc);
  const dot = (x, z, r, col) => { let a = X(x), b = Z(z); const l = Math.hypot(a, b); if (l > 116) { a *= 116 / l; b *= 116 / l; } g.fillStyle = col; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); }; for (const k of coins) if (k.m.position.distanceTo(P) < 400) dot(k.m.position.x, k.m.position.z, 4, '#ffc53d'); if (act) dot(anchor.x, anchor.z, 11 + Math.sin(S.t * 6) * 2, '#ff6474'); for (const k of bugs) dot(k.m.position.x, k.m.position.z, 4, '#ff9aa5'); for (const k of world.bots) dot(k.mid.x, k.mid.z, k.heavy ? 9 : 6, '#ff3552'); for (const k of world.ppl) if (k.ask) dot(k.x, k.z, 6, '#ffffff'); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(c, c - 13); g.lineTo(c + 9, c + 10); g.lineTo(c, c + 5); g.lineTo(c - 9, c + 10); g.fill(); g.strokeStyle = '#ffffff66'; g.lineWidth = 3; g.beginPath(); g.arc(c, c, 129, 0, 7); g.stroke();
}
function frame(dt, draw = true) {
  if (paused) return; const quiz = !$('quiz').hidden; city.update(quiz ? dt * .35 : dt, cam); if (quiz) { if (!cur.done) { cur.t += dt; $('qtime').firstElementChild.style.width = Math.max(0, 100 - cur.t * 5) + '%'; } hero.update(dt, .05, 0, 0, calm); core.update(dt, true); world.update(dt * .5, P, U.uTime.value, 0, false); }
  else if (S.mode === 'menu') world.update(dt, P, U.uTime.value, 0, false);
  else if (S.mode !== 'menu' && phase !== 'done') sim(dt); if (boss.g.visible && phase !== 'bossdead') boss.update(dt, P); fx.update(quiz ? dt * .35 : dt, cam); camera(dt); if (body.classList.contains('fly')) hud(dt); if (draw) comp ? comp.render(dt) : ren.render(scene, cam);
}
function loop(now) {
  requestAnimationFrame(loop); const raw = (now - last) / 1000; last = now; frame(clamp(raw, .001, .05));
  if (autoQ && !document.hidden && raw < .5 && S.mode !== 'menu') { acc += raw; if (++frames === 90) { const f = 90 / acc; frames = acc = 0; slowF = f < 36 ? slowF + 1 : 0; if (slowF >= 2 && q > 0) { q--; slowF = 0; quality(); } } }
}

// ---------- start ----------
(async () => {
  try { await Promise.race([document.fonts.load('800 60px Gabarito'), new Promise(r => setTimeout(r, 2500))]); } catch { /* fallback font */ } await new Promise(r => setTimeout(r, 30));
  city = buildCity(scene, coarse); foeMat = city.pm; hero = makeHero(scene); fx = makeFx(scene); core = makeCore(scene); boss = makeBoss(scene, foeMat); world = makeWorld({ scene, city, fx, sfx, small: coarse, shoot: (at, d, v, s) => makeOrb(at, d, v, s), onKill: b => { points(b.heavy ? 300 : 80); S.beaten++; tally('bot'); if (b.heavy) tally('heavy'); }, onSmash: () => { points(20); S.smashed++; tally('smash'); } }); makePowers(); quality(); const pm = new THREE.PMREMGenerator(ren), es = new THREE.Scene(); es.add(city.dome.clone()); scene.environment = pm.fromScene(es, 0, .1, 5000).texture; scene.environmentIntensity = .55;
  const l = store.get('lvl'); if (l) { const r = document.querySelector(`[name=lvl][value=${l === 'pro' ? 'pro' : 'rookie'}]`); r.checked = true; } best(); boards(); frame(.016); document.querySelectorAll('[data-go]').forEach(b => b.disabled = false);
  topThree().then(showTop);
  if (LINK.duel) { const d = LINK.duel; document.querySelector(`[name=lvl][value=${d.l}]`).checked = true; best(); $('duel').hidden = false; $('duelt').textContent = `${d.by || 'A friend'} scored ${d.s.toLocaleString('en')} in ${MODES[d.m]}. Can you beat that?`; $('duelb').onclick = () => go(d.m); }
  const qx = LINK.ask && byId(LINK.ask); if (qx) setTimeout(() => ask({ solo: true, q: qx, title: 'What would you do?' }), 500); $('load').classList.add('off');
  if (TEST) window.pp = { showTop, pick, get seen() { return seen; }, get run() { return run; }, set run(v) { run = v; }, draw() { comp ? comp.render(.016) : ren.render(scene, cam); }, hero, startDesk, get desk() { return desk; }, over, snap, shareScore, ADVICE, BANK, idOf, begin, hud, fx, get hole() { return hole; }, get wallT() { return wallT; }, set cy(v) { camYaw = v; }, S, P, vel, world, city, bolts, orbs, coins, cd, mvq, turn, talk, cam, get ground() { return ground; }, get pal() { return pal; }, set mf(v) { mouseFire = v; }, frame, begin, answer, proceed, keys, bugs, boss, anchor, SITES, get phase() { return phase; }, set phase(v) { phase = v; }, get cur() { return cur; }, set auto(v) { auto = v; }, get auto() { return auto; }, look(y, p = 0) { yaw = camYaw = y; pitch = p; }, bossTime, ren, cam, camP, solved, finish, set q(v) { q = v; quality(); } }; else requestAnimationFrame(t => { last = t; loop(t); });
})();
