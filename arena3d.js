/* QuizPadi lobby battle in 3D, for the teacher's big screen.
   Same functions as QZ.play.create(), so the referee (QZ.play.hostGame) and the phones work unchanged. */
import * as THREE from 'three';
import { makeFx } from '/play/js/fx.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), pick = a => a[Math.floor(Math.random() * a.length)], ease = t => t * t * (3 - 2 * t), rr = (a, b) => a + Math.random() * (b - a);
const M = (x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(sx, sy, sz));
const paint = (geo, color, m) => { const g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m); const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
const S = (r, w = 18, h = 14) => new THREE.SphereGeometry(r, w, h), C = (r, l) => new THREE.CapsuleGeometry(r, l, 5, 12);

export function supported() { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; g.getExtension('WEBGL_lose_context')?.loseContext(); return true; } catch { return false; } }

// a student as a toy robot with their own cartoon face; shared by the lobby battle and the sky race
export function robots(scene, ui, toy, alive) {
  const QZ = window.QZ;
  const armG = mergeGeometries([paint(C(.13, .34), '#0f2a21', M(0, -.26, 0)), paint(S(.21), '#ffffff', M(0, -.6, 0))]), legG = mergeGeometries([paint(C(.15, .24), '#0f2a21', M(0, -.2, 0)), paint(S(.24), '#ffffff', M(0, -.5, .07, 1, .72, 1.35))]);
  function face(svg, mat) { const im = new Image(); im.onload = () => { if (!alive()) return; const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(im, 0, 0, 256, 256); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; mat.map = x; mat.opacity = 1; mat.needsUpdate = true; }; const s = svg.replace(/<svg([^>]*)>/, (m, a) => '<svg xmlns="http://www.w3.org/2000/svg"' + a.replace(/ (xmlns|width|height)="[^"]*"/g, '') + ' width="256" height="256">'); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }
  function bot(name) {
    const svg = QZ.avatar(name, 256), col = (svg.match(/<(?:ellipse|rect|path)[^>]*fill="(#[0-9a-f]{6})" stroke="#10201a" stroke-width="3"[^>]*\/>(?!.*stroke-width="3"[^>]*rx="33)/i) || [])[1] || '#4dabf7';
    const main = (svg.match(/rx="33" ry="31" fill="(#[0-9a-f]{6})"/i) || svg.match(/<rect x="18"[^>]*fill="(#[0-9a-f]{6})"/i) || svg.match(/M18 56[^>]*fill="(#[0-9a-f]{6})"/i) || [0, col])[1];
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body); scene.add(g);
    const torso = new THREE.Mesh(mergeGeometries([paint(C(.42, .36), main, M(0, 1.02, 0, 1.08, 1, .85)), paint(S(.4), '#0f2a21', M(0, .68, 0, 1, .55, .85)), paint(new THREE.TorusGeometry(.4, .06, 8, 26), '#ffc53d', M(0, 1.42, 0, 1, .9, 1, Math.PI / 2)), paint(S(.13), '#dffff1', M(0, 1.12, .35, 1, 1, .5)), paint(S(.72, 26, 20), main, M(0, 2.02, -.06, 1, .94, .8))]), toy); torso.castShadow = true;
    const fm = new THREE.MeshStandardMaterial({ transparent: true, opacity: 0, roughness: .5, alphaTest: .02 }), fc = new THREE.Mesh(new THREE.PlaneGeometry(2.26, 2.26), fm); fc.position.set(0, 2.17, .54); face(svg, fm);
    const limb = (geo, x, y) => { const m = new THREE.Mesh(geo, toy); m.position.set(x, y, 0); m.castShadow = true; body.add(m); return m; };
    const p = { g, body, aL: limb(armG, -.56, 1.32), aR: limb(armG, .56, 1.32), lL: limb(legG, -.22, .62), lR: limb(legG, .22, .62), fm, name, pos: V(), home: V(), to: null, yaw: 0, wantYaw: 0, act: '', at: 0, ph: Math.random() * 6, y: 0, vy: 0, spin: 0, sc: 1, kb: V() };
    body.add(torso, fc); p.tag = document.createElement('span'); p.tag.className = 'pet-name a3-n'; p.tag.textContent = name; ui.append(p.tag); return p;
  }
  return { bot, armG, legG };
}

export function create(stage, opts = {}) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, QZ = window.QZ;
  stage.classList.add('arena3d'); const cv = document.createElement('canvas'), ui = document.createElement('div'); ui.className = 'a3-ui'; stage.append(cv, ui);
  const ren = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.1; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 2, .5, 300);
  const sun = new THREE.DirectionalLight('#ffd2a0', 3); sun.position.set(-16, 24, 14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 1024); Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 18, bottom: -18, near: 1, far: 80 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
  const rim = new THREE.DirectionalLight('#6fd3ea', 2); rim.position.set(18, 10, -18); scene.add(sun, rim, new THREE.HemisphereLight('#cfe9ee', '#8a5140', 1.5));
  const fx = makeFx(scene), toy = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .38, metalness: .05 });

  // ---- the ring: a rooftop pitch with lamps and palms ----
  const W = 46, D = 15, props = [], add = (g, c, m) => props.push(paint(g, c, m)), B = new THREE.BoxGeometry(1, 1, 1);
  add(B, '#0f5a3f', M(0, -.6, 0, W + 3, 1.2, D + 3)); add(B, '#ffc53d', M(0, -.12, 0, W + 2.2, .3, D + 2.2)); for (let i = 0; i < 12; i++) add(B, i % 2 ? '#25b878' : '#1da568', M(-W / 2 + (i + .5) * W / 12, 0, 0, W / 12, .24, D));
  add(new THREE.TorusGeometry(3.4, .12, 6, 48), '#f4fff9', M(0, .14, 0, 1, 1, .4, Math.PI / 2)); add(B, '#f4fff9', M(0, .13, 0, .22, .04, D));
  for (const x of [-1, -.34, .34, 1]) for (const z of [-1]) { const X = x * (W / 2 + .3), Z = z * (D / 2 + .3); add(new THREE.CylinderGeometry(.2, .28, 5, 8), '#0d2a20', M(X, 2.4, Z)); add(S(.62), '#ffe2a0', M(X, 5.1, Z)); }
  for (const x of [-18, -9, 9, 18]) { add(new THREE.CylinderGeometry(.18, .32, 6, 7), '#6b4d38', M(x, 2.6, -D / 2 - 2.2, 1, 1, 1, 0, 0, .06)); for (let k = 0; k < 8; k++) { const a = k * .785; add(new THREE.ConeGeometry(.36, 3.2, 4), k % 2 ? '#2f8f52' : '#46ad63', M(x + Math.cos(a) * 1.25 - .15, 5.55, -D / 2 - 2.2 + Math.sin(a) * 1.25, 1, 1, .3, Math.sin(a) * 1.9, 0, -Math.cos(a) * 1.9)); } }
  const base = new THREE.Mesh(mergeGeometries(props), toy); base.receiveShadow = true; scene.add(base);

  // ---- students ----
  const pets = new Map(), jobs = []; let wide = 14, t = 0, alive = true, timer = null, lastReal = 0, starM = null, focus = null, shake = 0, size = 1;
  const { bot, armG, legG } = robots(scene, ui, toy, () => alive);
  function kill(p) { scene.remove(p.g); p.g.traverse(o => o.isMesh && o.geometry !== armG && o.geometry !== legG && o.geometry.dispose()); p.fm.map?.dispose(); p.fm.dispose(); p.tag.remove(); p.bub?.remove(); }
  const say = (p, s) => { p.bub?.remove(); const b = p.bub = document.createElement('div'); b.className = 'pet-say a3-s'; b.textContent = s; ui.append(b); put(p.g.position, b, 3.25 * size); clearTimeout(p.bt); p.bt = setTimeout(() => { b.remove(); if (p.bub === b) p.bub = null; }, 1900); };
  const act = (p, a) => { p.act = a; p.at = 0; if (a === 'jump' || a === 'flip') p.vy = 9; };
  const later = (ms, f) => { const i = setTimeout(() => { if (alive) f(); }, ms); jobs.push(i); };
  const go = (p, x, z, fast) => { p.to = V(Math.max(-W / 2 + 1, Math.min(W / 2 - 1, x)), 0, Math.max(-D / 2 + .8, Math.min(D / 2 - .6, z))); p.fast = fast; };
  const home = (p, ms) => { clearTimeout(p.ht); p.ht = setTimeout(() => alive && go(p, p.home.x + rr(-1, 1), p.home.z + rr(-.5, .5)), ms); };
  function layout() { const l = [...pets.values()], n = l.length; if (!n) return; size = n <= 6 ? 1.6 : n <= 14 ? 1.45 : n <= 28 ? 1.12 : .86; ui.classList.toggle('many', n > 22); const cols = Math.max(1, Math.min(n, Math.ceil(Math.sqrt(n * 3.4)))), rows = Math.ceil(n / cols); l.forEach((p, i) => { const r = Math.floor(i / cols), inRow = r === rows - 1 ? n - cols * (rows - 1) : cols, span = wide = Math.min(W - 4, Math.max(cols * 4.4 * size, 12)); p.home.set((((i % cols) + .5) / inRow - .5) * span + (r % 2) * .8, 0, rows === 1 ? 1 : -D / 2 + 2 + (r + .5) * (D - 3.4) / rows); home(p, (i % 12) * 70); }); }
  function sync(list) { const ids = new Set(list.map(p => p.id)); let ch = 0; for (const [id, p] of pets) if (!ids.has(id)) { fx.burst(p.g.position.clone().setY(1.5), '#cfe6db', 20, 7, .4); kill(p); pets.delete(id); ch++; } list.slice(0, 60).forEach(x => { if (pets.has(x.id)) return; ch++; const p = bot(x.name); p.y = 14 + Math.random() * 4; p.pos.set(rr(-W / 3, W / 3), 0, rr(-3, 4)); p.drop = 1; pets.set(x.id, p); if (list.length < 9 || Math.random() < .16) later(1100, () => say(p, pick(['Hi! 👋', "I'm here! 🙌", "Let's gooo 🚀", 'Hello class 😄']))); }); if (ch) layout(); }

  // ---- moves ----
  const things = new Set(), thing = (list, life, f) => { const m = new THREE.Group(); list.forEach(([g, c, x, e]) => { const k = new THREE.Mesh(paint(g, c, x), toy); k.castShadow = true; k.userData.part = e; m.add(k); }); scene.add(m); const o = { m, t: 0, life, f }; things.add(o); return o; };
  const mid = p => p.g.position.clone().setY(p.g.position.y + 1.7 * size);
  function fight(a, b, kind) { a = pets.get(a); b = pets.get(b); if (!a || !b) return; lastReal = t; focus = { a, b, t: 3.6 }; const s = b.pos.x >= a.pos.x ? 1 : -1; go(a, b.pos.x - 2.3 * size * s, b.pos.z + .1, true); say(a, { bonk: '🥊 Here I come!', chomp: '😋 Yum yum…', pillow: '🪶 Pillow fight!', tickle: '🤣 Tickle time!' }[kind] || '👊'); later(500, () => { say(b, '😱'); act(b, 'scared'); }); home(a, 5200); }
  function launch(b, s, up = 9, k = 9) { b.vy = up; b.kb.set(s * k, 0, rr(-2, 2)); b.spin = s * -9; b.act = 'ko'; b.at = 0; }
  function resolve(ai, bi, kind, hit) {
    const a = pets.get(ai), b = pets.get(bi); if (!a || !b) return; lastReal = t; focus = { a, b, t: 2.6 }; const s = b.pos.x >= a.pos.x ? 1 : -1; a.to = null; a.wantYaw = s * .75; home(a, 2300); home(b, 3300);
    if (!hit) { act(b, 'flip'); b.kb.set(s * 6, 0, rr(-3, 3)); say(b, '😎 Dodged!'); act(a, 'spin'); fx.ring(mid(b), '#6fe3ff', 3 * size); later(350, () => say(a, '😤 Missed!')); return; }
    if (kind === 'chomp') {
      const T = []; for (let i = 0; i < 9; i++) { const w = i / 8 * Math.PI; T.push([new THREE.ConeGeometry(.24, .62, 5), '#ffffff', M(Math.cos(w) * 1.55, -.2, Math.sin(w) * 1.55, 1, 1, 1, Math.PI)]); }
      const half = new THREE.SphereGeometry(1.95, 26, 12, 0, 6.283, 0, 1.571), top = new THREE.Group(), J = thing([], 2.3, (o, u) => { const op = u < .2 ? 1 : u < .72 ? Math.abs(Math.sin(u * 26)) * .55 : u < .86 ? 0 : (u - .86) * 7; top.rotation.x = -op; bot2.rotation.x = op * .8; o.m.position.set(b.pos.x, 1.7 * size, b.pos.z); o.m.scale.setScalar(size * (u < .12 ? u / .12 : u > .92 ? Math.max(.01, (1 - u) / .08) : 1)); });
      const bot2 = new THREE.Group(), mk = (g, c) => { const k = new THREE.Mesh(paint(g, c), toy); k.castShadow = true; return k; }; top.add(mk(half, '#ff5468')); bot2.add(mk(half.clone().rotateX(Math.PI), '#d93a52')); T.forEach(x => { const k = new THREE.Mesh(paint(...x), toy); top.add(k); const l = new THREE.Mesh(paint(new THREE.ConeGeometry(.24, .62, 5), '#ffffff', M(x[2].elements[12], .2, x[2].elements[14])), toy); bot2.add(l); }); for (const e of [-.6, .6]) top.add(mk(S(.36).applyMatrix4(M(e, 1.6, .85)), '#ffffff'), mk(S(.17).applyMatrix4(M(e, 1.66, 1.15)), '#10201a'));
      top.position.z = bot2.position.z = -1.5; T.length && [top, bot2].forEach(q => q.children.forEach(k => k.position.z = 1.5)); J.m.add(top, bot2); act(a, 'cheer'); say(a, '😋 CHOMP!'); later(300, () => b.hide = true); later(1500, () => { say(a, '😮‍💨 *burp*'); }); later(2100, () => { b.hide = false; launch(b, s, 10, 5); say(b, '😱 Let me out!'); fx.burst(mid(b), '#ff8fa0', 40, 10, .5); });
    } else if (kind === 'tickle') {
      const f = [[new THREE.ConeGeometry(.42, 2.2, 6), '#ffc53d', M(0, 1.2, 0, 1, 1, .22)], [new THREE.CylinderGeometry(.05, .05, 1.4, 6), '#ffffff', M(0, -.2, 0)]]; for (const k of [-1, 1]) thing(f, 1.8, (o, u) => { o.m.position.set(b.pos.x + k * 1.05 * size, .9 * size, b.pos.z + .5); o.m.rotation.z = k * .9 + Math.sin(u * 60) * .45; o.m.scale.setScalar(size); }); act(b, 'laugh'); act(a, 'dance'); say(b, '🤣🤣 Stop it!');
    } else if (kind === 'pillow') {
      act(a, 'swing'); thing([[S(1, 20, 14), '#fbf7ff', M(0, 0, 0, 1.15, .78, .42)], ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => [S(.17), '#c9b8f0', M(x * .92, y * .6, 0)])], .8, (o, u) => { const w = -2.3 + ease(Math.min(1, u * 2.2)) * 2.5; o.m.position.set(a.pos.x + s * Math.sin(w + 1.6) * 2.1 * size, (1.7 + Math.cos(w + 1.6) * 1.5) * size, a.pos.z + .35); o.m.rotation.z = -s * w; o.m.scale.setScalar(size); });
      later(330, () => { say(a, '🪶 FLUMP!'); launch(b, s, 8, 9); shake = .5; const q = mid(b); for (let i = 0; i < 46; i++) fx.spark(q.x, q.y, q.z, rr(-7, 7), rr(1, 9), rr(-5, 5), '#efeaff', rr(.9, 1.9), .42, 2.6); });
    } else {
      act(a, 'punch'); const f = mid(a), e = mid(b); thing([[S(.72, 20, 16), '#e8343f', M(.1, 0, 0, 1.1, 1, .95)], [S(.32), '#e8343f', M(.05, .42, .42)], [new THREE.CylinderGeometry(.42, .46, .5, 16), '#ffffff', M(-.75, 0, 0, 1, 1, 1, 0, 0, 1.571)]], .55, (o, u) => { o.m.position.lerpVectors(f, e, Math.min(1, u * 1.7)); o.m.scale.set(s * size * (1 + u * .5), size * (1 + u * .5), size * (1 + u * .5)); });
      later(300, () => { say(a, '💥 POW!'); launch(b, s, 10, 12); shake = .9; fx.burst(e, '#ffc53d', 46, 15, .55); fx.ring(e, '#fff0c0', 4 * size); }); later(1000, () => { say(b, '😵‍💫'); const o = thing([0, 1, 2, 3].map(i => [new THREE.OctahedronGeometry(.2), '#ffd43b', M(Math.cos(i * 1.57) * .95, 0, Math.sin(i * 1.57) * .95)]), 1.6, x => { x.m.position.copy(b.g.position).setY(b.g.position.y + 3 * size); x.m.rotation.y = t * 6; x.m.scale.setScalar(size); }); return o; });
    }
  }
  // ---- falling star ----
  const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .55 : 1.25, w = i * .6283 + 1.5708; sh[i ? 'lineTo' : 'moveTo'](Math.cos(w) * r, Math.sin(w) * r); } const starG = new THREE.ExtrudeGeometry(sh, { depth: .35, bevelSize: .12, bevelThickness: .12, bevelSegments: 2 }).translate(0, 0, -.17);
  function star() { starGone(); const m = new THREE.Mesh(starG, new THREE.MeshStandardMaterial({ color: '#ffcf33', emissive: '#ff9d00', emissiveIntensity: .55, roughness: .25, metalness: .3 })); m.position.set(rr(-W / 3, W / 3), 13, rr(-2, 3)); m.castShadow = true; scene.add(m); const l = document.createElement('span'); l.className = 'a3-star'; l.textContent = 'Grab it on your phone!'; ui.append(l); starM = { m, l, y: 3.4 * size }; }
  function starTo(id) { const p = pets.get(id), s = starM; starM = null; if (!s) return; s.l.remove(); if (!p) return drop(s); const f = s.m.position.clone(); things.add({ m: s.m, t: 0, life: .7, f: (o, u) => { o.m.position.lerpVectors(f, mid(p).setY(p.g.position.y + 3.2 * size), ease(u)); o.m.rotation.y += .3; o.m.scale.setScalar(1 - u * .5); } }); later(700, () => { act(p, 'jump'); say(p, '⭐ +3!'); fx.burst(mid(p), '#ffc53d', 60, 12, .55); fx.ring(mid(p), '#ffc53d', 4); }); }
  const drop = s => { scene.remove(s.m); s.l.remove(); s.m.material.dispose(); };
  function starGone() { if (starM) { drop(starM); starM = null; } }
  function board(list) { let b = stage.querySelector('.pg-board'); if (!list.length) return b?.remove(); if (!b) { b = document.createElement('div'); b.className = 'pg-board'; stage.append(b); } b.innerHTML = '<b>🏆 Lobby champs</b>' + list.map((x, i) => `<div>${['🥇', '🥈', '🥉'][i]} ${QZ.avatar(x.name, 22)} <span></span> <em>${+x.pts}</em></div>`).join(''); b.querySelectorAll('div>span').forEach((e, i) => e.textContent = list[i].name); }
  function idle() { const l = [...pets.values()]; if (!l.length || t - lastReal < 6) return; l.forEach(p => { if (Math.random() < .3) go(p, p.home.x + rr(-3.5, 3.5), p.home.z + rr(-1.6, 1.6)); }); const a = pick(l); if (l.length > 1 && Math.random() < .4) { let b = a; while (b === a) b = pick(l); const s = b.pos.x >= a.pos.x ? 1 : -1; go(a, b.pos.x - 2 * size * s, b.pos.z); home(a, 3400); later(1500, () => { act(a, 'jump'); act(b, 'jump'); say(a, pick(['🙌 High five!', '🤗', '👋'])); fx.burst(mid(b), '#ffc53d', 16, 7, .4); }); } else { const [k, e] = pick([['dance', '💃'], ['laugh', '😂'], ['jump', '🎉'], ['spin', '🌀'], ['dance', '🕺']]); act(a, k); say(a, e); } }

  // ---- drawing ----
  const Q = V(), look = V(0, 1.4, 0), eye = V(); let cw = 0, chh = 0, last = 0, raf = 0, slow = 0, pr = Math.min(devicePixelRatio || 1, 1.75);
  function put(p, el, up) { Q.copy(p); Q.y += up; Q.project(cam); el.style.transform = `translate(-50%,-100%) translate(${(Q.x + 1) / 2 * cw}px,${(1 - Q.y) / 2 * chh}px)`; }
  function move(p, dt) {
    p.at += dt; let run = 0; const air = p.y > .02 || p.vy > 0; if (air) { p.vy -= 26 * dt; p.y += p.vy * dt; if (p.y <= 0) { if (p.drop) { p.drop = 0; fx.burst(p.pos.clone().setY(.4), '#e8fff5', 14, 6, .35); } p.y = 0; p.vy = p.vy < -8 && p.act === 'ko' ? 3.4 : 0; if (!p.vy) p.kb.set(0, 0, 0); } }
    p.pos.addScaledVector(p.kb, dt); p.pos.x = Math.max(-W / 2 + .8, Math.min(W / 2 - .8, p.pos.x)); p.pos.z = Math.max(-D / 2 + .6, Math.min(D / 2 - .4, p.pos.z));
    if (p.to && !air && p.act !== 'ko') { Q.subVectors(p.to, p.pos); const d = Q.length(), v = (p.fast ? 11 : 3.6) * dt; if (d < v + .05) { p.to = null; p.fast = false; } else { p.pos.addScaledVector(Q, v / d); p.wantYaw = Math.max(-.8, Math.min(.8, Math.atan2(Q.x, Math.max(Q.z, .01)))); run = p.fast ? 1 : .6; } } else if (!p.act) p.wantYaw = 0;
    p.yaw += (p.wantYaw - p.yaw) * Math.min(1, dt * 9); const w = Math.sin(t * (p.fast ? 19 : 12) + p.ph) * run, br = Math.sin(t * 2.6 + p.ph); let aL = [w * .9, -.28 - br * .04], aR = [-w * .9, .28 + br * .04], lean = run * .14, tilt = br * .03, hop = Math.abs(w) * .14, ry = 0, len = 1.4;
    switch (p.act) { case 'punch': case 'swing': { const u = Math.min(1, p.at * 4); aR = [-1.6 * u, .2]; aL = [.5, -.4]; lean = .22 * u; len = .8; break; } case 'cheer': case 'jump': aL = [0, -2.7]; aR = [0, 2.7]; len = p.act === 'cheer' ? 2 : .8; break; case 'flip': lean = -Math.min(1, p.at / .68) * 6.283; aL = [0, -1.2]; aR = [0, 1.2]; len = .7; break;
      case 'spin': ry = Math.min(1, p.at / .8) * 6.283 * 2; len = .85; aL = [0, -1.4]; aR = [0, 1.4]; break; case 'dance': tilt = Math.sin(p.at * 9) * .2; hop = Math.abs(Math.sin(p.at * 9)) * .35; aL = [0, -1.6 - Math.sin(p.at * 9)]; aR = [0, 1.6 - Math.sin(p.at * 9)]; len = 1.9; break; case 'laugh': lean = Math.sin(p.at * 30) * .09 - .12; hop = Math.abs(Math.sin(p.at * 20)) * .12; aL = [-.9, .3]; aR = [-.9, -.3]; len = 1.8; break;
      case 'scared': tilt = Math.sin(p.at * 45) * .05; aL = [0, -2.5]; aR = [0, 2.5]; len = 1.5; break; case 'ko': { const u = p.at; tilt = air ? -p.spin * u * .55 : u < 1.7 ? Math.sign(p.spin) * -1.5 : 0; aL = [0, -1.5]; aR = [0, 1.5]; len = 2; break; } }
    if (p.act && p.at > len) p.act = '';
    p.g.position.set(p.pos.x, p.y + .12 + hop * size, p.pos.z); p.g.scale.setScalar(size); p.g.rotation.y = p.yaw + ry; const b = p.body; b.visible = !p.hide; const k = Math.min(1, dt * 16), full = p.act === 'flip' || p.act === 'ko' && air; b.rotation.x = full ? lean : b.rotation.x + (lean - b.rotation.x) * k; b.rotation.z = full ? tilt : b.rotation.z + (tilt - b.rotation.z) * k; b.position.y = p.act === 'ko' && !air ? .35 * Math.min(1, Math.max(0, 1.7 - p.at) * 5) : p.act === 'flip' ? Math.sin(Math.min(1, p.at / .68) * 3.14) * .8 : 0;
    for (const [m, r] of [[p.aL, aL], [p.aR, aR]]) { m.rotation.x += (r[0] - m.rotation.x) * k; m.rotation.z += (r[1] - m.rotation.z) * k; } p.lL.rotation.x = air ? .5 : -w * .95; p.lR.rotation.x = air ? -.4 : w * .95;
  }
  function frame(dt, draw = true) {
    t += dt; const w = stage.clientWidth, h = stage.clientHeight; if (w !== cw || h !== chh) { cw = w; chh = h; ren.setPixelRatio(pr); ren.setSize(w, h, false); cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); }
    for (const p of pets.values()) move(p, dt); const l = [...pets.values()]; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j], dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz) || .01, m = 1.7 * size; if (d < m && !a.fast && !b.fast) { const q = (m - d) * dt * 2.4; a.pos.x -= dx / d * q; b.pos.x += dx / d * q; a.pos.z -= dz / d * q; b.pos.z += dz / d * q; } }
    for (const o of things) { o.t += dt; const u = o.t / o.life; if (u >= 1) { scene.remove(o.m); o.m.traverse(k => k.isMesh && k.geometry !== starG && k.geometry.dispose()); things.delete(o); } else o.f(o, u); }
    if (starM) { const s = starM; s.m.position.y += (s.y + Math.sin(t * 3) * .3 - s.m.position.y) * Math.min(1, dt * 3); s.m.rotation.y = t * 2.4; if (Math.random() < dt * 22) fx.spark(s.m.position.x + rr(-1, 1), s.m.position.y + rr(-1, 1), s.m.position.z, 0, -1.5, 0, '#ffd76a', .7, .35); }
    const n = pets.size, span = Math.max(16, wide), asp = cam.aspect, base = Math.max(19, Math.min(58, span / (2 * Math.tan(.2618) * asp) * 1.12 + 6)); let fx0 = Math.sin(t * .12) * 1.5, z = base; if (focus) { focus.t -= dt; fx0 = (focus.a.pos.x + focus.b.pos.x) / 2 * .75; z = base * .8; if (focus.t < 0) focus = null; }
    eye.set(fx0 * .9 + Math.sin(t * .1) * 2, 4.6 + z * (pets.size > 22 ? .38 : .2), z); cam.position.lerp(eye, cam.position.lengthSq() < 1.1 ? 1 : Math.min(1, dt * 1.8)); look.lerp(Q.set(fx0, 2.1 * size, -.5), Math.min(1, dt * 1.8)); shake = Math.max(0, shake - dt * 2); cam.lookAt(look.x + (calm ? 0 : Math.sin(t * 60) * shake * .16), look.y + (calm ? 0 : Math.cos(t * 53) * shake * .16), look.z); cam.updateMatrixWorld();
    fx.update(dt, cam); if (draw) ren.render(scene, cam); for (const p of l) { p.tag.style.visibility = p.hide ? 'hidden' : ''; Q.copy(p.g.position); put(Q.setY(p.g.position.y), p.tag, -.55 * size); if (p.bub) put(p.g.position, p.bub, 3.25 * size); } if (starM) put(starM.m.position, starM.l, 1.7);
  }
  function loop(now) { if (!alive) return; raf = requestAnimationFrame(loop); const d = Math.min(.05, Math.max(.001, (now - last) / 1000)), raw = now - last; last = now; if (document.hidden) return; frame(d); if (raw < 400) { slow = slow * .97 + raw * .03; if (slow > 34 && pr > .8 && t > 4) { pr = Math.max(.75, pr * .8); slow = 18; cw = 0; } } }
  cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = 1 - (e.clientY - r.top) / r.height * 2; let b = null, bd = .12; for (const p of pets.values()) { Q.copy(p.g.position); Q.y += 1.5 * size; Q.project(cam); const d = Math.hypot(Q.x - x, (Q.y - y) / cam.aspect); if (d < bd) { bd = d; b = p; } } if (b) { act(b, pick(['jump', 'dance', 'spin', 'laugh'])); say(b, pick(['Hehe 😄', 'Hey! 👋', 'Wheee 🎉', 'Boop!'])); } });
  if (opts.banner !== false) { const n = document.createElement('div'); n.className = 'pg-banner'; n.innerHTML = '📱 <b>Students, look at your phone!</b> Pick a move and tap a classmate to attack 👊 · Hit <b>DODGE</b> 🛡️ · Grab the falling ⭐'; stage.append(n); }
  if (!calm) timer = setInterval(() => { if (!document.hidden) idle(); }, opts.every || 1900);
  const api = { sync, stop() { if (!alive) return; alive = false; cancelAnimationFrame(raf); clearInterval(timer); jobs.forEach(clearTimeout); starGone(); for (const p of pets.values()) { clearTimeout(p.ht); clearTimeout(p.bt); kill(p); } pets.clear(); base.geometry.dispose(); ren.dispose(); ren.forceContextLoss(); cv.remove(); ui.remove(); stage.classList.remove('arena3d'); }, count: () => pets.size, has: id => pets.has(id), fight, resolve, star, starTo, starGone, board, _frame: frame };
  if (opts.manual) return api; raf = requestAnimationFrame(n => { last = n; loop(n); }); return api;
}
window.QZArena = { create, supported, race: (...x) => import('./race3d.js?v=1').then(m => m.createRace(...x)) };
window.dispatchEvent(new Event('qzarena'));
