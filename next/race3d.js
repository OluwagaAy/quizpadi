/* QuizPadi sky race: every student flies towards the finish. Each answer moves them forward, right or wrong.
   Right answers also fire at the class boss. Used on the teacher's big screen. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeFx } from './play/js/fx.js';
import { makeBoss } from './play/js/foes.js';
import { robots } from './arena3d.js?v=2';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rr = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const M = (x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(sx, sy, sz));
const paint = (geo, color, m, k = 1) => { const g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m); const c = new THREE.Color(color).multiplyScalar(k), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
const X0 = -14.5, X1 = 14, D = 13, COL = ['#25b878', '#1da568'];

export function createRace(stage, nq) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; stage.classList.add('sky3d'); const cv = document.createElement('canvas'), ui = document.createElement('div'); ui.className = 'a3-ui'; stage.append(cv, ui);
  const ren = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.1; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 2, .5, 300), sun = new THREE.DirectionalLight('#ffd2a0', 3); sun.position.set(-10, 26, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 1024); Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 16, bottom: -16, near: 1, far: 80 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
  const rim = new THREE.DirectionalLight('#6fd3ea', 2); rim.position.set(18, 10, -18); scene.add(sun, rim, new THREE.HemisphereLight('#cfe9ee', '#8a5140', 1.5));
  const fx = makeFx(scene), toy = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .4, metalness: .05 }), glow = new THREE.MeshBasicMaterial({ vertexColors: true });
  // the sky road: one stripe for each question, a start line and a finish arch
  const B = new THREE.BoxGeometry(1, 1, 1), g = [], lit = [], n = clamp(nq || 10, 1, 40), st = (X1 - X0) / n, add = (...a) => g.push(paint(...a));
  add(B, '#0c4531', M(1, -.7, 0, 40, 1.1, D + 2.4)); add(B, '#ffc53d', M(1, -.16, 0, 39.4, .26, D + 1.8)); add(B, '#0f5a3f', M(X0 - 2.3, .02, 0, 4.4, .24, D)); for (let i = 0; i < n; i++) add(B, COL[i % 2], M(X0 + (i + .5) * st, .02, 0, st, .24, D)); add(B, '#7a5cff', M(X1 + 3.2, .06, 0, 6.2, .32, D));
  for (let i = 0; i < 2; i++) for (let k = 0; k < 16; k++) add(B, (i + k) % 2 ? '#ffffff' : '#12211b', M(X1 + .2 + i * .5, .17, (k - 7.5) * D / 16, .5, .06, D / 16));
  for (const z of [-1, 1]) add(new THREE.CylinderGeometry(.28, .36, 7.4, 12), '#f4fff9', M(X1 + .4, 3.6, z * (D / 2 + .3))); for (let k = 0; k < 14; k++) for (let i = 0; i < 2; i++) add(B, (i + k) % 2 ? '#ffffff' : '#12211b', M(X1 + .4, 6.7 + i * .7, (k - 6.5) * (D + .8) / 14, .3, .7, (D + .8) / 14));
  for (const q of [.25, .5, .75]) { const x = X0 + (X1 - X0) * q; for (const z of [-1, 1]) { add(new THREE.CylinderGeometry(.12, .16, 2.4, 8), '#0d2a20', M(x, 1.2, z * (D / 2 + .5))); lit.push(paint(new THREE.SphereGeometry(.34, 12, 9), '#ffd27a', M(x, 2.6, z * (D / 2 + .5)), 1.8)); } }
  const road = new THREE.Mesh(mergeGeometries(g), toy); road.receiveShadow = road.castShadow = true; const lamps = new THREE.Mesh(mergeGeometries(lit), glow); scene.add(road, lamps);
  // clouds drifting past below
  const cl = [], puffG = new THREE.IcosahedronGeometry(1, 2), cm = new THREE.MeshStandardMaterial({ color: '#ffd9c4', roughness: 1, transparent: true, opacity: .85 }); for (let i = 0; i < 9; i++) { const c = new THREE.Group(); for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(puffG, cm); m.position.set(k * 1.3 - 2, rr(-.2, .3), rr(-.5, .5)); m.scale.set(rr(1, 1.7), rr(.6, .9), 1); c.add(m); } c.position.set(rr(-26, 26), rr(-5, -2.4), i % 2 ? D / 2 + rr(3, 5) : -D / 2 - rr(3, 9)); c.v = rr(.4, 1.1); scene.add(c); cl.push(c); }
  const boss = makeBoss(scene, toy); boss.g.visible = true; const holder = new THREE.Group(); scene.add(holder); holder.add(boss.g); holder.scale.setScalar(.34); boss.g.position.set(0, 0, 0); holder.position.set(X1 - 6, 8, -7);
  const crown = new THREE.Mesh(mergeGeometries([paint(new THREE.CylinderGeometry(.5, .44, .3, 16, 1, true), '#ffc53d'), ...[0, 1, 2, 3, 4].map(i => paint(new THREE.ConeGeometry(.16, .5, 6), '#ffc53d', M(Math.cos(i * 1.257) * .44, .34, Math.sin(i * 1.257) * .44))), ...[0, 1, 2, 3, 4].map(i => paint(new THREE.SphereGeometry(.09, 8, 6), '#ff5468', M(Math.cos(i * 1.257) * .44, .62, Math.sin(i * 1.257) * .44)))]), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .45, roughness: .3, side: THREE.DoubleSide, emissive: '#6b4300' })); crown.visible = false; scene.add(crown);
  const jetG = new THREE.ConeGeometry(.2, 1.2, 10, 1, true).translate(0, -.6, 0), jetM = new THREE.MeshBasicMaterial({ color: '#8effd6', transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false }), hotM = jetM.clone(); hotM.color.set('#ffb347');
  const boltG = new THREE.SphereGeometry(.3, 12, 9), boltM = new THREE.MeshBasicMaterial({ color: '#7dffc4' });

  let alive = true, t = 0, size = 1, lead = null, bossOn = false, bossGone = 0, bossPct = 1; const pets = new Map(), shots = new Set(), jobs = [], { bot, armG, legG } = robots(scene, ui, toy, () => alive);
  const later = (ms, f) => jobs.push(setTimeout(() => alive && f(), ms)), mid = p => p.g.position.clone().add(Q.set(0, 1.4 * size, 0)).clone();
  function kill(p) { scene.remove(p.g); p.g.traverse(o => o.isMesh && o.geometry !== armG && o.geometry !== legG && o.geometry !== jetG && o.geometry.dispose()); p.fm.map?.dispose(); p.fm.dispose(); p.tag.remove(); }
  function pose() { const l = [...pets.values()], c = l.length, rows = Math.min(c, c > 14 ? Math.ceil(c / 2) : c); size = rows <= 3 ? 1.5 : rows <= 5 ? 1.25 : rows <= 8 ? 1.02 : rows <= 14 ? .82 : .66; ui.classList.toggle('many', c > 10); l.forEach((p, i) => { p.lane = ((i % rows) + .5 - rows / 2) * Math.min(D / rows, 3.4) * .96; p.stag = c > rows ? (i >= rows ? -1 : .4) * 1.1 * size : 0; }); }
  /* list: [{ id, name, prog 0..1, score, right, streak, done }] ordered by rank */
  function sync(list, b) {
    let ch = 0; const ids = new Set(list.map(x => x.id)); for (const [id, p] of pets) if (!ids.has(id)) { kill(p); pets.delete(id); ch++; }
    list.slice(0, 40).forEach((x, i) => {
      let p = pets.get(x.id); if (!p) { p = bot(x.name); p.x = p.prog = x.prog; p.right = x.right; p.tag.className = 'sky-n'; p.tag.innerHTML = '<b></b><i></i>'; p.tag.firstChild.textContent = x.name; p.jets = [p.lL, p.lR].map(m => { const j = new THREE.Mesh(jetG, jetM); j.position.y = -.66; m.add(j); return j; }); p.spin = 9; p.wob = 0; pets.set(x.id, p); ch++; }
      p.tag.lastChild.textContent = x.score; if (x.prog > p.prog + 1e-6) { const ok = x.right > p.right; p.prog = x.prog; if (ok) { p.spin = 0; fx.ring(mid(p), '#7dffc4', 2.6 * size); for (let k = 0; k < Math.min(3, x.right - p.right); k++) later(500 + k * 220, () => shoot(p)); } else p.wob = 1; }
      p.right = x.right; p.hot = x.streak >= 3; if (x.done && !p.done) later(1500, () => { fx.burst(mid(p), '#ffc53d', 70, 11, .5); fx.burst(mid(p), '#7dffc4', 40, 9, .45); p.spin = 0; }); p.done = x.done;
    }); const best = list.reduce((a, x) => !a || x.score > a.score ? x : a, null); lead = best && best.score > 0 ? pets.get(best.id) : null; if (ch) pose();
    bossOn = !!b; if (b) { bossPct = clamp(b.left / b.hp, 0, 1); if (b.left <= 0 && !bossGone) later(1100, () => { bossGone = .01; for (const [c, k] of [['#ffc53d', 120], ['#ff3552', 90], ['#7dffc4', 70]]) fx.burst(holder.position, c, k, 15, .75); fx.ring(holder.position, '#ffc53d', 9); }); }
  }
  function shoot(p) { if (!bossOn || bossGone) { fx.burst(mid(p), '#ffc53d', 16, 6, .35); return; } const m = new THREE.Mesh(boltG, boltM); m.position.copy(mid(p)); scene.add(m); shots.add({ m, a: mid(p), t: 0 }); }

  const Q = V(), L = V(); let cw = 0, chh = 0, last = 0, raf = 0, slow = 0, pr = Math.min(devicePixelRatio || 1, 1.75);
  function frame(dt, draw = true) {
    t += dt; const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; if (w !== cw || h !== chh) { cw = w; chh = h; ren.setPixelRatio(pr); ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    for (const p of pets.values()) {
      const gap = p.prog - p.x, v = clamp(gap * 1.9, 0, .34); p.x += Math.min(gap, v * dt + (gap > 0 ? .004 * dt : 0)); const go = clamp(v * 9, 0, 1), fin = p.x > .995; p.spd = (p.spd || 0) + (go - (p.spd || 0)) * Math.min(1, dt * 6); p.spin += dt * 1.7; p.wob = Math.max(0, p.wob - dt * .8);
      const ph = p.ph, land = p.land = clamp((p.land || 0) + (fin ? dt : -dt) * 1.6, 0, 1), up = (.95 + Math.sin(t * 2.2 + ph) * .16) * (1 - land), hop = fin ? Math.abs(Math.sin(t * 6 + ph)) * .35 : 0;
      p.g.position.set(X0 + (X1 - X0) * p.x + p.stag * (1 - land) + land * (2.6 + (ph % 1) * 1.6), .16 + up * size + hop * size, p.lane); p.g.scale.setScalar(size); const s = Math.min(1, p.spin), roll = s < 1 ? s * s * (3 - 2 * s) * 6.283 : 0; p.g.rotation.y = .78 * (1 - land); p.body.rotation.set(p.spd * .62 * (1 - land), fin ? roll : 0, Math.sin(p.wob * 22) * p.wob * .35 + (fin ? Math.sin(t * 6 + ph) * .1 : 0) - (fin ? 0 : roll));
      const k = Math.min(1, dt * 10), to = (m, x, z) => { m.rotation.x += (x - m.rotation.x) * k; m.rotation.z += (z - m.rotation.z) * k; }, br = Math.sin(t * 2.6 + ph) * .08; if (fin) { to(p.aL, 0, -2.6 + br * 3); to(p.aR, 0, 2.6 - br * 3); } else if (p.wob > .1) { to(p.aL, 0, -1.5); to(p.aR, 0, 1.5); } else { to(p.aR, -2.6 * p.spd, .3 + br); to(p.aL, .5 * p.spd, -.32 - br); } to(p.lL, .25 + p.spd * .5 + br, -.05); to(p.lR, .1 + p.spd * .5 - br, .05);
      p.jets.forEach(j => { j.visible = land < .5; j.material = p.hot ? hotM : jetM; j.scale.set(1, .55 + p.spd * 1.5 + Math.random() * .3, 1); }); if (p.spd > .25 && Math.random() < dt * 50) fx.spark(p.g.position.x - size, p.g.position.y + .5 * size, p.lane + rr(-.2, .2), -3, rr(-.6, .6), 0, p.hot ? '#ffa94d' : '#7dffc4', .7, .5 * size); if (p.wob > .4 && Math.random() < dt * 30) fx.spark(p.g.position.x, p.g.position.y + 1.6 * size, p.lane, rr(-1, 1), 2, rr(-1, 1), '#c9b8b0', .8, .7 * size);
      Q.copy(p.g.position); Q.y += 1.35 * size; if (land < .5) Q.x -= 1.15 * size; else Q.y += (p === lead ? 3.1 : 2.2) * size; Q.project(cam); p.tag.style.transform = `translate(${land < .5 ? -100 : -50}%,-50%) translate(${(Q.x + 1) / 2 * cw | 0}px,${(1 - Q.y) / 2 * chh | 0}px)`; p.tag.classList.toggle('hot', !!p.hot);
    }
    crown.visible = !!lead && lead.spd < .35; if (lead) { crown.position.copy(lead.g.position).add(Q.set(0, 3.35 * size + Math.sin(t * 3) * .06, 0)); crown.scale.setScalar(size); crown.rotation.y = t; }
    holder.visible = bossOn && bossGone < 1; if (holder.visible) { if (bossGone) bossGone += dt * 1.2; holder.position.y = 6.9 + Math.sin(t * 1.1) * .35; holder.scale.setScalar(.27 * (.72 + .28 * bossPct) * Math.max(.01, 1 - bossGone)); holder.rotation.z = bossGone * 4; boss.update(dt, null); boss.g.rotation.y = Math.PI * .86 + Math.sin(t * .5) * .2; }
    for (const s of shots) { s.t += dt * 1.5; if (s.t >= 1) { scene.remove(s.m); shots.delete(s); boss.hit(); fx.burst(holder.position, '#ffb08a', 26, 9, .5); continue; } s.m.position.lerpVectors(s.a, holder.position, s.t); s.m.position.y += Math.sin(s.t * 3.14) * 2.2; fx.spark(s.m.position.x, s.m.position.y, s.m.position.z, 0, 0, 0, '#7dffc4', .4, .5); }
    for (const c of cl) { c.position.x -= c.v * dt; if (c.position.x < -30) c.position.x = 30; }
    // keep the whole course in view, whatever the screen shape
    const dist = Math.max(46 / (2 * Math.tan(.2269) * cam.aspect), 25), sway = calm ? 0 : Math.sin(t * .22) * .7; cam.position.set(.4 + sway, 3 + dist * .42, dist * .95); cam.lookAt(L.set(.4, 2.6, -.4)); cam.updateMatrixWorld(); fx.update(dt, cam); if (draw) ren.render(scene, cam);
  }
  function loop(now) { if (!alive) return; raf = requestAnimationFrame(loop); const raw = now - last; last = now; if (document.hidden) return; frame(clamp(raw / 1000, .001, .05)); if (raw < 400) { slow = slow * .97 + raw * .03; if (slow > 34 && pr > .8 && t > 4) { pr = Math.max(.75, pr * .8); slow = 18; cw = 0; } } }
  raf = requestAnimationFrame(x => { last = x; loop(x); });
  return { sync, stop() { if (!alive) return; alive = false; cancelAnimationFrame(raf); jobs.forEach(clearTimeout); for (const p of pets.values()) kill(p); ren.dispose(); ren.forceContextLoss(); stage.replaceChildren(); stage.classList.remove('sky3d'); }, where: () => [...pets.values()].map(p => [p.name, +p.x.toFixed(2)]) };
}
