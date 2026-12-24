import * as THREE from 'three';
import { part, box, merge, collide, inside, LAND } from './city.js';
// The living city: buildings that break and grow back, people on the pavements, and bad bots.
const R = (a, b) => a + Math.random() * (b - a), one = a => a[Math.floor(Math.random() * a.length)], clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const M4 = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
const NAMES = ['Tunde', 'Amaka', 'Musa', 'Bisi', 'Chidi', 'Zainab', 'Emeka', 'Halima', 'Kemi', 'Ibrahim', 'Ngozi', 'Sade', 'Femi', 'Ada', 'Yusuf', 'Bola', 'Efe', 'Simi', 'Uche', 'Ronke'];
const CHAT = ['Padi! My children love you.', 'I turned on two-step sign-in today.', 'Those red bots are everywhere. Be careful!', 'I updated my phone this morning.', 'Someone called for my code. I said no!', 'Did you see that building fall? Wow.', 'My password is long now. I will not tell you.', 'I back up my photos every week.', 'Can you teach me to fly?', 'I lock my laptop when I stand up.', 'Free Wi-Fi with no name I know? No, thank you.', 'You walk too? I thought you only fly.'];
const SKIN = ['#6b4128', '#7d4e30', '#8f5c3a', '#54321f', '#a26d47'], CLOTH = ['#ff6b57', '#ffc53d', '#19c37d', '#f4f1ea', '#1f8fa6', '#e5518d', '#5b6ee0', '#f08a2e', '#2d4fb0', '#9a4fd0'], LEGS = ['#1f2a44', '#3a2f2a', '#26343a', '#4a3a6a', '#ece4d4'];

export function makeWorld({ scene, city, fx, sfx, small, shoot, onKill, onSmash }) {
  const o = new THREE.Object3D(), C = new THREE.Color(), T = new THREE.Vector3();
  // ---------- flying rubble ----------
  const N = small ? 180 : 420, ch = Array.from({ length: N }, () => ({ l: 0 })), cm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .9 }), N); let ci = 0; cm.frustumCulled = false; scene.add(cm);
  o.scale.setScalar(0); o.updateMatrix(); for (let i = 0; i < N; i++) { cm.setMatrixAt(i, o.matrix); cm.setColorAt(i, C.set('#8a6a52')); }
  function chunk(x, y, z, vx, vy, vz, s, c, l = 14) { const i = ci; ci = (ci + 1) % N; Object.assign(ch[i], { x, y, z, vx, vy, vz, s, sy: s * R(.4, .9), sz: s * R(.6, 1.2), a: R(0, 6), b: R(0, 6), w: R(-7, 7), l, rest: false }); cm.setColorAt(i, C.set(c)); cm.instanceColor.needsUpdate = true; }
  // ---------- dust ----------
  const D = small ? 90 : 190, dp = new Float32Array(D * 3), dd = new Float32Array(D * 2), ds = Array.from({ length: D }, () => ({ l: 0 })), dg = new THREE.BufferGeometry(); let di = 0; dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('d', new THREE.BufferAttribute(dd, 2));
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'attribute vec2 d;varying float a;void main(){a=d.x;vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=a<=0.?0.:min(420.,d.y*620./-p.z);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.30,.19,.15),vec3(.72,.47,.34),1.-gl_PointCoord.y),smoothstep(.5,.08,r)*a*.5);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); dust.frustumCulled = false; scene.add(dust);
  const puff = (x, y, z, s, vx = 0, vy = 3, vz = 0, l = 2.6) => { const k = ds[di]; dp.set([x, y, z], di * 3); Object.assign(k, { l, m: l, s, vx, vy, vz }); di = (di + 1) % D; };

  // ---------- buildings ----------
  const busy = new Set(), PAL = ['#8c7a68', '#5f6f74', '#a89a88', '#7a4433', '#4f6a66'];
  function hurt(k, n, p) {
    if (!k || k.state !== 'up') return false; k.max ||= clamp(3 + k.h * k.w / 230, 4, 14); k.dmg = (k.dmg || 0) + n; k.hurt = Math.min(1, k.dmg / k.max); city.setB(k, 0);
    if (p) { for (let i = 0; i < 3; i++) chunk(p.x, p.y, p.z, R(-14, 14), R(2, 16), R(-14, 14), R(.4, 1.1), one(PAL), 5); puff(p.x, p.y, p.z, 5, 0, 2, 0, 1); }
    if (k.dmg < k.max) return false; k.state = 'fall'; k.t = 0; k.ax = R(-.2, .2); k.az = R(-.2, .2); k.c = one(PAL); k.sol.forEach(b => b.off = true); busy.add(k); sfx.play('crash'); scare(k.x, k.z, 75); onSmash(k); return true;
  }
  const near = (p, r) => city.blds.filter(k => k.state === 'up' && p.y < k.h + r && Math.abs(p.x - k.x) < k.w / 2 + r && Math.abs(p.z - k.z) < k.d / 2 + r);
  function buildings(dt, P) {
    for (const k of busy) {
      k.t += dt; if (k.state === 'fall') {
        const T0 = .9 + k.h / 75, f = Math.min(1, (k.t / T0) ** 1.7); city.setB(k, f, k.ax, k.az); const top = Math.max(2, k.h * (1 - f)), e = () => Math.random() < .5 ? [R(-.5, .5) * k.w, one([-.5, .5]) * k.d] : [one([-.5, .5]) * k.w, R(-.5, .5) * k.d];
        const n = Math.min(5, dt * (30 + k.w * k.h * .035)); for (let i = 0; i < n; i++) if (Math.random() < n - i) { const [x, z] = e(); chunk(k.x + x, R(1, top), k.z + z, x * R(.3, 1), R(0, 15), z * R(.3, 1), R(1, 3.4), Math.random() < .2 ? '#c9d6d8' : k.c, R(9, 24)); }
        for (let i = 0; i < 2; i++) { const [x, z] = e(); puff(k.x + x * 1.1, R(1, Math.min(14, top)), k.z + z * 1.1, R(13, 24), x * .9, R(2, 7), z * .9, R(2, 3.6)); } if (f >= 1) { k.state = 'gone'; k.t = 0; }
      } else if (k.state === 'gone') { if (k.t > 40 && (Math.abs(P.x - k.x) > k.w / 2 + 12 || Math.abs(P.z - k.z) > k.d / 2 + 12)) { k.state = 'rise'; k.t = 0; k.hurt = k.dmg = 0; fx.ring(T.set(k.x, 1, k.z), '#19c37d', Math.max(k.w, k.d), true); } }
      else { const f = Math.max(0, 1 - k.t / 2.4); city.setB(k, f * f); if (Math.random() < .5) fx.spark(k.x + R(-.5, .5) * k.w, R(0, 4), k.z + one([-.52, .52]) * k.d, 0, R(6, 16), 0, '#3dffb0', .8, 1); const over = Math.abs(P.x - k.x) < k.w / 2 + 3 && Math.abs(P.z - k.z) < k.d / 2 + 3; if (over && P.y < k.h) { k.state = 'gone'; k.t = 20; k.hurt = k.dmg = 0; city.setB(k, 1); } else if (!f) { k.state = 'up'; k.sol.forEach(b => b.off = false); busy.delete(k); } }
    }
  }
  function mend() { for (const k of busy) { k.state = 'up'; k.hurt = k.dmg = 0; k.sol.forEach(b => b.off = false); city.setB(k, 0); } busy.clear(); for (const k of city.blds) if (k.dmg) { k.hurt = k.dmg = 0; city.setB(k, 0); } }

  // ---------- people ----------
  const NP = small ? 34 : 64, sph = (r, w = 12, h = 9) => new THREE.SphereGeometry(r, w, h), cap = (r, l) => new THREE.CapsuleGeometry(r, l, 3, 9), lam = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 });
  const inst = g => { const m = new THREE.InstancedMesh(g, lam, NP); m.frustumCulled = false; scene.add(m); for (let i = 0; i < NP; i++) m.setColorAt(i, C.set('#fff')); return m; };
  const head = inst(merge([part(sph(.37), '#ffffff', M4(0, 2.5, 0)), part(sph(.385), '#1a1210', M4(0, 2.6, .07, 0, 0, 0, 1, .86, .98)), ...[-1, 1].map(s => part(sph(.052, 6, 5), '#0b0806', M4(s * .14, 2.52, -.355))), part(new THREE.CylinderGeometry(.12, .14, .3, 8), '#e8e8e8', M4(0, 2.12, 0))]));
  const torso = inst(merge([part(cap(.36, .62), '#ffffff', M4(0, 1.48, 0, 0, 0, 0, 1.12, 1, .78)), part(new THREE.CylinderGeometry(.36, .47, .55, 10), '#e2e2e2', M4(0, 1.02, 0, 0, 0, 0, 1, 1, .8))]));
  const leg = () => inst(merge([part(cap(.15, .62), '#ffffff', M4(0, -.42, 0)), box(.26, .16, .46, 0, -.9, -.07, '#15110f')])), arm = () => inst(merge([part(cap(.115, .5), '#ffffff', M4(0, -.32, 0))])), lL = leg(), lR = leg(), aL = arm(), aR = arm();
  const gele = inst(merge([part(new THREE.TorusGeometry(.3, .16, 8, 14), '#ffffff', M4(0, 2.78, .04, 1.3)), part(sph(.27, 9, 7), '#d8d8d8', M4(.12, 2.95, .1))]));
  const qm = new THREE.MeshBasicMaterial({ color: '#ffc53d', fog: false }); qm.color.multiplyScalar(1.5); const mk = new THREE.InstancedMesh(merge([part(new THREE.TorusGeometry(.42, .13, 8, 16, 4.1), '#fff', M4(0, 1.05, 0, 0, 0, -1.05)), part(new THREE.CylinderGeometry(.13, .13, .5, 8), '#fff', M4(.02, .42, 0)), part(sph(.17), '#fff', M4(0, -.1, 0))]), qm, NP); mk.frustumCulled = false; scene.add(mk);
  const ppl = Array.from({ length: NP }, (_, i) => ({ i, x: 1e4, z: 0, name: NAMES[i % 20], v: R(2.2, 3.4), ph: R(0, 6), gele: Math.random() < .38, ask: false, flee: 0, say: 0 }));
  ppl.forEach(p => { head.setColorAt(p.i, C.set(one(SKIN))); torso.setColorAt(p.i, C.set(p.c = one(CLOTH))); for (const a of [aL, aR]) a.setColorAt(p.i, C.set(p.c).multiplyScalar(.86)); const l = one(LEGS); lL.setColorAt(p.i, C.set(l)); lR.setColorAt(p.i, C.set(l)); gele.setColorAt(p.i, C.set(one(CLOTH))); });
  const S0 = 23.7, side = 2 * S0;
  function place(p, P) { const s = P.z >= 0 ? 1 : -1, c = small ? 1.4 : 2; const i = clamp(Math.round((P.x + 558) / 62 + R(-c, c)), 0, 18), j = clamp(Math.round((Math.abs(P.z) - 183) / 62 + R(-c, c)), 0, 6); p.cx = -558 + 62 * i; p.cz = s * (183 + 62 * j); p.p = R(0, 4 * side); p.d = one([-1, 1]); p.flee = 0; p.say = 0; p.done = false; p.topic = p.q = null; p.adv = Math.random() < .55; p.ask = open && ppl.filter(q => q !== p && q.ask).length < 9; }
  function scare(x, z, r) { for (const p of ppl) if (Math.hypot(p.x - x, p.z - z) < r) { p.flee = R(3, 6); if (Math.random() < .5) p.d *= -1; } }
  let open = false, auto = false, hold = false, fear = 0;
  function people(dt, P, time) {
    fear -= dt; const put = (m, i, x, y, z, rx, ry, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }; o.scale.setScalar(1);
    for (const p of ppl) {
      if (p.x > 9e3 || Math.hypot(p.x - P.x, p.z - P.z) > (small ? 150 : 200)) place(p, P); const d = Math.hypot(p.x - P.x, p.z - P.z), hey = d < 11 && P.y < 9 && p.flee <= 0; p.flee -= dt; p.say -= dt;
      if (fear <= 0 && bots.some(b => Math.abs(b.g.position.x - p.x) + Math.abs(b.g.position.z - p.z) < 20)) p.flee = Math.max(p.flee, 2);
      const v = hey || (p.ask && p.flee <= 0) ? 0 : p.v * (p.flee > 0 ? 3.1 : 1); p.p = (p.p + v * p.d * dt + 4 * side) % (4 * side); const k = Math.floor(p.p / side), u = p.p - k * side - S0; const [x, z, a] = [[u, -S0, -Math.PI / 2], [S0, u, Math.PI], [-u, S0, Math.PI / 2], [-S0, -u, 0]][k]; p.x = p.cx + x; p.z = p.cz + z;
      let ry = p.d > 0 ? a : a + Math.PI; if (v === 0) ry = d < 40 ? Math.atan2(p.x - P.x, p.z - P.z) : a; p.r = p.r === undefined ? ry : p.r + Math.atan2(Math.sin(ry - p.r), Math.cos(ry - p.r)) * Math.min(1, dt * 8);
      p.ph += dt * v * 2.6; const sw = v ? Math.sin(p.ph) * .75 : 0, y = Math.abs(sw) * .1 + (p.say > 0 ? Math.abs(Math.sin(time * 9)) * .12 : 0), cs = Math.cos(p.r), sn = Math.sin(p.r), i = p.i, off = (m, ox, oy, rx, rz = 0) => put(m, i, p.x + ox * cs, y + oy, p.z - ox * sn, rx, p.r, rz);
      off(head, 0, 0, 0); off(torso, 0, 0, 0); off(lL, -.19, .98, sw); off(lR, .19, .98, -sw); const wave = hey || (p.ask && d < 60);
      off(aL, -.46, 1.86, p.flee > 0 ? 2.8 + sw * .3 : -sw, -.12); off(aR, .46, 1.86, p.flee > 0 ? 2.8 - sw * .3 : wave ? 0 : sw, wave && p.flee <= 0 ? 2.6 + Math.sin(time * 9 + i) * .35 : .12);
      if (p.gele) off(gele, 0, 0, 0); else put(gele, i, 0, -99, 0, 0, 0); if (p.ask) { o.scale.setScalar(clamp(d / 45, 1, 3)); put(mk, i, p.x, 3.8 + Math.sin(time * 3 + i) * .2, p.z, 0, Math.atan2(P.x - p.x, P.z - p.z)); o.scale.setScalar(1); } else put(mk, i, 0, -99, 0, 0, 0);
    }
    for (const m of [head, torso, lL, lR, aL, aR, gele, mk]) m.instanceMatrix.needsUpdate = true;
  }
  function closest(P) { let b = null, m = 11; if (P.y > 12) return null; for (const p of ppl) { if (p.flee > 0) continue; const d = Math.hypot(p.x - P.x, p.z - P.z) - (p.ask ? 3 : 0); if (d < m) { m = d; b = p; } } return b; }

  // ---------- bad bots ----------
  const bodyG = heavy => { const m = heavy ? '#4a2a08' : '#3b0d1c', a = heavy ? '#ffb02e' : '#ff2f4f', g = [box(2.6, 2.2, 1.9, 0, 3.7, 0, m), box(2.9, .5, 2.1, 0, 4.7, 0, '#180a10'), box(1.7, 1.25, 1.5, 0, 5.6, 0, '#240811'), box(1.35, .3, .12, 0, 5.7, -.8, a, 3.2), box(.1, 1.1, .1, .5, 6.7, .2, '#888888'), part(new THREE.SphereGeometry(.17, 8, 6), a, M4(.5, 7.3, .2), 3), box(1, .16, .1, 0, 4.1, -1, a, 2.4), box(1, .16, .1, 0, 3.7, -1, a, 2.4), box(1.5, .5, 1.1, 0, 2.45, 0, '#180a10')]; for (const s of [-1, 1]) g.push(box(.75, 1, 1, s * 1.75, 4.2, 0, m), part(new THREE.CylinderGeometry(.34, .42, 2.3, 10), '#5a5358', M4(s * 1.75, 3.5, -.9, Math.PI / 2)), part(new THREE.CylinderGeometry(.24, .24, .1, 10), a, M4(s * 1.75, 3.5, -2.08, Math.PI / 2), 3)); if (heavy) for (const s of [-1, 1]) g.push(part(new THREE.ConeGeometry(.35, 1.5, 8), a, M4(s * .9, 6.6, 0, 0, 0, -s * .4), 1.4)); return merge(g); };
  const legG = merge([box(.7, 1.3, .8, 0, -.6, 0, '#5a5358'), box(.85, 1.2, .95, 0, -1.65, 0, '#240811'), box(1, .35, 1.5, 0, -2.25, -.15, '#180a10')]), G = {}, bots = []; let botT = 2;
  function spawnBot(P, heavy) {
    const s = P.z >= 0 ? 1 : -1; let x, z, n = 0; do { x = clamp(Math.round((P.x + 527) / 62 + R(-2.4, 2.4)), 0, 17) * 62 - 527; z = s * (214 + 62 * clamp(Math.round((Math.abs(P.z) - 214) / 62 + R(-2.4, 2.4)), 0, 5)); } while (Math.hypot(x - P.x, z - P.z) < 55 && ++n < 12);
    const g = new THREE.Group(), b = new THREE.Mesh(G[+heavy] ||= bodyG(heavy), city.pm), l = [-1, 1].map(q => { const m = new THREE.Mesh(legG, city.pm); m.position.set(q * .7, 2.4, 0); return m; }); g.add(b, ...l); g.position.set(x, 0, z); g.scale.setScalar(.01); scene.add(g);
    bots.push({ g, b, l, heavy, hp: heavy ? 18 : 5, max: heavy ? 18 : 5, s: heavy ? 1.75 : 1, t: R(1.5, 3), ph: 0, in: 0, orb: one([-1, 1]), kick: 0, mid: new THREE.Vector3(x, 4, z), vx: 0, vz: 0, r: 0 }); fx.ring(T.set(x, .5, z), '#ff3552', heavy ? 16 : 9, true);
  }
  function hitBot(b, n, p) { if (!bots.includes(b)) return false; b.hp -= b.ice > 0 ? n * 2 : n; b.kick = 1; if (p) fx.burst(p, '#ffb08a', 9, 13, .7); sfx.play('hit'); if (b.hp > 0) return false; const q = b.mid; fx.burst(q, '#ff3552', 50, 26, 1.2); fx.burst(q, '#ffc53d', 26, 18, 1); fx.ring(q, '#ff6b57', b.heavy ? 26 : 12); for (let i = 0; i < (b.heavy ? 16 : 8); i++) chunk(q.x, q.y, q.z, R(-16, 16), R(6, 22), R(-16, 16), R(.4, 1.1) * b.s, one(['#3b0d1c', '#5a5358', '#ff2f4f']), 7); sfx.play('boom'); scene.remove(b.g); bots.splice(bots.indexOf(b), 1); onKill(b); return true; }
  function botsStep(dt, P, lvl, alive) {
    if (auto && (botT -= dt) < 0) { botT = Math.max(1.6, 5 - lvl * .4); if (Math.abs(P.z) > 95 && bots.length < Math.min(small ? 6 : 9, 2 + lvl)) spawnBot(P, lvl > 1 && !bots.some(b => b.heavy) && Math.random() < .3); }
    for (let i = bots.length - 1; i >= 0; i--) {
      const b = bots[i], p = b.g.position, dx = P.x - p.x, dz = P.z - p.z, d = Math.hypot(dx, dz) || 1; if (b.held) continue; if (b.ice > 0) { b.ice -= dt; if (b.ice <= 0 && b.cube) { b.g.remove(b.cube); b.cube = null; } b.t = 1.2; continue; }
      if (d > 260) { if (hold) { const h = b.heavy; scene.remove(b.g); bots.splice(i, 1); spawnBot(P, h); } else { scene.remove(b.g); bots.splice(i, 1); } continue; }
      b.in = Math.min(1, b.in + dt * 2); b.kick = Math.max(0, b.kick - dt * 5); const keep = b.heavy ? 30 : 20, sp = b.heavy ? 6.5 : 11, go = d > keep + 6 ? 1 : d < keep - 6 ? -.7 : 0, sd = d < 70 ? b.orb * .6 : 0; b.vx += ((dx / d * go - dz / d * sd) * sp - b.vx) * Math.min(1, dt * 3); b.vz += ((dz / d * go + dx / d * sd) * sp - b.vz) * Math.min(1, dt * 3);
      p.x = clamp(p.x + b.vx * dt, -LAND.x + 6, LAND.x - 6); p.z += b.vz * dt; if (Math.abs(p.z) < 146) p.z = 146 * Math.sign(p.z || 1); if (Math.abs(p.z) > LAND.z1 - 5) p.z = (LAND.z1 - 5) * Math.sign(p.z); T.set(p.x, 2, p.z); if (collide(T, 2 * b.s, 1)) { b.stuck = (b.stuck || 0) + dt; if (b.stuck > .8) { b.orb *= -1; b.stuck = 0; } b.vx += -dz / d * b.orb * 40 * dt; b.vz += dx / d * b.orb * 40 * dt; } p.x = T.x; p.z = T.z;
      const want = Math.atan2(-dx, -dz); b.r += Math.atan2(Math.sin(want - b.r), Math.cos(want - b.r)) * Math.min(1, dt * 5); b.g.rotation.y = b.r; const v = Math.hypot(b.vx, b.vz); b.ph += dt * v * .8 / b.s; const sw = Math.sin(b.ph) * Math.min(1, v / 5) * .6; b.l[0].rotation.x = sw; b.l[1].rotation.x = -sw; b.b.position.y = Math.abs(sw) * .25; b.b.rotation.x = b.kick * .22; b.g.scale.setScalar(b.s * b.in * (1 + b.kick * .06)); b.mid.set(p.x, 4.2 * b.s, p.z);
      b.t -= dt; if (b.t < 0 && d < 95 && alive) { let see = true; for (let k = 1; k < 8 && see; k++) { const u = k / 8; see = !inside(p.x + dx * u, b.mid.y + (P.y - b.mid.y) * u, p.z + dz * u); } b.t = see ? R(1.7, 3.2) : .5; if (see) for (const a of b.heavy ? [-.14, 0, .14] : [0]) { const q = new THREE.Vector3(p.x - Math.sin(b.r) * 2.4 * b.s, 3.6 * b.s, p.z - Math.cos(b.r) * 2.4 * b.s); shoot(q, T.subVectors(P, q).normalize().applyAxisAngle(o.up, a).clone(), b.heavy ? 38 : 32, b.heavy ? 1.3 : 1); } }
    }
  }
  return {
    ppl, bots, hurt, near, scare, hitBot, spawnBot, closest, chunk, puff, chat: () => one(CHAT), clearBots() { while (bots.length) scene.remove(bots.pop().g); botT = 3; }, pull(p, dt) { for (const c of ch) { if (c.l <= 0) continue; const x = p.x - c.x, y = p.y - c.y, z = p.z - c.z, d = Math.hypot(x, y, z); if (d > 60 || d < 1) continue; c.rest = false; const k = 260 * dt / d; c.vx += x * k; c.vy += y * k + 42 * dt; c.vz += z * k; if (d < 5) c.l = Math.min(c.l, .15); } }, reset(v, au = v, ho = false) { open = v; auto = au; hold = ho; this.clearBots(); mend(); for (const p of ppl) { p.x = 1e4; p.ask = false; } for (const c of ch) c.l = Math.min(c.l, .1); },
    update(dt, P, time, lvl, alive) {
      buildings(dt, P); people(dt, P, time); botsStep(dt, P, lvl, alive);
      let any = false; for (let i = 0; i < N; i++) { const c = ch[i]; if (c.l <= 0) continue; any = true; c.l -= dt; if (!c.rest) { c.vy -= 42 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.a += c.w * dt; c.b += c.w * .7 * dt; const fl = Math.abs(c.z) > LAND.z0 ? c.sy * .4 : -4; if (c.y < fl) { c.y = fl; if (c.vy > -7) { c.rest = true; c.a = 0; } c.vy *= -.32; c.vx *= .55; c.vz *= .55; c.w *= .5; } } const e = clamp(c.l * 1.5, 0, 1); o.position.set(c.x, c.y, c.z); o.rotation.set(c.a, c.b, 0); o.scale.set(c.s * e, c.sy * e, c.sz * e); o.updateMatrix(); cm.setMatrixAt(i, o.matrix); } if (any) cm.instanceMatrix.needsUpdate = true; o.scale.setScalar(1);
      for (let i = 0; i < D; i++) { const k = ds[i]; if (k.l <= 0) { dd[i * 2] = 0; continue; } k.l -= dt; const u = 1 - k.l / k.m, e = Math.exp(-dt * 1.3); k.vx *= e; k.vz *= e; dp[i * 3] += k.vx * dt; dp[i * 3 + 1] += k.vy * dt; dp[i * 3 + 2] += k.vz * dt; dd[i * 2] = Math.min(1, u * 8) * (1 - u); dd[i * 2 + 1] = k.s * (.6 + u); } dg.attributes.position.needsUpdate = dg.attributes.d.needsUpdate = true;
    },
  };
}
